(function() {
  let userStoppedAudio = false;
  let videoPlaying = false;

  // 1. BUCLE INFINITO DE MÚSICA Y REANUDACIÓN TRAS PAUSAR/TERMINAR VIDEO
  function blindarBucleAudio() {
    const bgAudio = document.getElementById('bgMusicPlayer');
    if (!bgAudio || bgAudio.dataset.loopOk) return;
    bgAudio.dataset.loopOk = 'true';
    bgAudio.loop = true;

    bgAudio.addEventListener('timeupdate', () => {
      if (!bgAudio.paused && bgAudio.duration && bgAudio.currentTime >= bgAudio.duration - 0.18) {
        bgAudio.currentTime = 0.05;
        bgAudio.play().catch(() => {});
      }
    });

    bgAudio.addEventListener('ended', () => {
      if (!userStoppedAudio && !videoPlaying) {
        bgAudio.currentTime = 0.05;
        bgAudio.play().catch(() => {});
      }
    });

    const toggleBtn = document.getElementById('btnMainAudioToggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        setTimeout(() => { userStoppedAudio = bgAudio.paused; }, 120);
      });
    }
  }
  blindarBucleAudio();
  document.addEventListener('DOMContentLoaded', blindarBucleAudio);

  window.addEventListener('message', (e) => {
    if (!e.data) return;
    try {
      const data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data;
      const state = data && data.info && typeof data.info.playerState === 'number' ? data.info.playerState : null;
      const bgAudio = document.getElementById('bgMusicPlayer');
      if (state === 1) {
        videoPlaying = true;
      } else if ((state === 2 || state === 0) && bgAudio) {
        videoPlaying = false;
        if (!userStoppedAudio) {
          bgAudio.play().catch(() => {});
        }
      }
    } catch(err) {}
  });

  if (window.innerWidth > 900) return;

  // 2. MOSTRAR TODO YA ORDENADO CUANDO TERMINE LA INTRO DE LUNAREA (5.2s)
  setTimeout(() => {
    document.body.classList.add('intro-terminada');
  }, 5200);

  // 3. ARRANCAR MÚSICA AL PRIMER TOQUE RESPETANDO SU VOLUMEN ORIGINAL
  let audioIniciado = false;
  function activarAudioMovil() {
    blindarBucleAudio();
    const bgAudio = document.getElementById('bgMusicPlayer');
    if (!bgAudio || audioIniciado || userStoppedAudio || videoPlaying) return;
    bgAudio.muted = false;
    bgAudio.play().then(() => {
      audioIniciado = true;
    }).catch(() => {});
  }

  activarAudioMovil();
  ['touchstart', 'click', 'scroll'].forEach(evt => {
    document.addEventListener(evt, activarAudioMovil, { once: true, passive: true });
  });

  // 4. MODO CINE Y PANTALLA COMPLETA CON BOTÓN "✕ Salir" SOLO DENTRO DE ESOS MODOS
  function configurarModosVideo() {
    if (document.getElementById('mobileExitFullscreenBtn')) return;

    const topSensor = document.createElement('div');
    topSensor.id = 'mobileTopTouchSensor';
    document.body.appendChild(topSensor);

    const exitBtn = document.createElement('button');
    exitBtn.id = 'mobileExitFullscreenBtn';
    exitBtn.innerText = '✕ Salir';
    document.body.appendChild(exitBtn);

    let modoActivo = false;
    let hideTimer = null;

    function mostrarBotonSalir() {
      if (!modoActivo) {
        exitBtn.classList.remove('visible');
        return;
      }
      exitBtn.classList.add('visible');
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        exitBtn.classList.remove('visible');
      }, 3500);
    }

    function entrarModoExpandidoMovil() {
      modoActivo = true;
      topSensor.classList.add('activo');
      const vf = document.querySelector('.video-frame');
      if (vf) vf.classList.add('movil-cine-activo');
      mostrarBotonSalir();
    }

    function salirDeTodo() {
      modoActivo = false;
      topSensor.classList.remove('activo');
      exitBtn.classList.remove('visible');
      clearTimeout(hideTimer);

      const vf = document.querySelector('.video-frame');
      if (vf) vf.classList.remove('movil-cine-activo');

      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      if (document.webkitFullscreenElement) document.webkitExitFullscreen();
    }

    exitBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      salirDeTodo();
    });

    topSensor.addEventListener('touchstart', mostrarBotonSalir, { passive: true });
    topSensor.addEventListener('click', mostrarBotonSalir);

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn || btn === exitBtn) return;
      const txt = (btn.innerText || '').toUpperCase();
      if (txt.includes('PANTALLA COMPLETA') || txt.includes('MODO CINE')) {
        e.preventDefault();
        e.stopPropagation();
        entrarModoExpandidoMovil();
      }
    }, true);
  }

  // 5. ORDENAR PIE DE PÁGINA (SOLO EL BOTÓN DE CONTACTO Y LOS TEXTOS LEGALES)
  function ordenarPieMovil() {
    blindarBucleAudio();
    configurarModosVideo();
    const shell = document.getElementById('dossierShell') || document.body;
    let footerBox = document.getElementById('mobileBottomFooter');
    if (!footerBox) {
      footerBox = document.createElement('div');
      footerBox.id = 'mobileBottomFooter';
      shell.appendChild(footerBox);
    }

    document.querySelectorAll('.video-frame div, .video-slot-fixed div').forEach(el => {
      if (el.id !== 'player' && !el.classList.contains('video-frame') && el.offsetWidth <= 24 && el.offsetHeight <= 24) {
        el.remove();
      }
    });

    // SOLO el botón exacto de CONTACTO (nunca un div ni modal)
    document.querySelectorAll('button').forEach(el => {
      const txt = (el.innerText || '').trim().toUpperCase();
      if (txt === 'CONTACTO' && el.parentElement !== footerBox) {
        el.style.setProperty('position', 'relative', 'important');
        el.style.setProperty('top', 'auto', 'important');
        el.style.setProperty('left', 'auto', 'important');
        el.style.setProperty('right', 'auto', 'important');
        el.style.setProperty('bottom', 'auto', 'important');
        el.style.setProperty('transform', 'none', 'important');
        el.style.setProperty('margin', '8px auto', 'important');
        footerBox.prepend(el);
      }
    });

    // SOLO los textos cortos del pie legal (menos de 250 caracteres)
    document.querySelectorAll('p, footer, span, div').forEach(el => {
      const txt = (el.innerText || '').trim();
      const up = txt.toUpperCase();
      if (txt.length > 10 && txt.length < 250 && (up.includes('SGAE') || up.includes('CONFIDENCIAL') || up.includes('2026 LUNAREA')) && el.children.length <= 2 && el.parentElement !== footerBox && !el.closest('#zoomModal')) {
        el.style.setProperty('position', 'relative', 'important');
        el.style.setProperty('top', 'auto', 'important');
        el.style.setProperty('left', 'auto', 'important');
        el.style.setProperty('right', 'auto', 'important');
        el.style.setProperty('bottom', 'auto', 'important');
        el.style.setProperty('transform', 'none', 'important');
        el.style.setProperty('width', '100%', 'important');
        el.style.setProperty('max-width', '100%', 'important');
        el.style.setProperty('margin', '0', 'important');
        el.classList.add('legal-compact');
        footerBox.appendChild(el);
      }
    });
  }

  ordenarPieMovil();
  document.addEventListener('DOMContentLoaded', ordenarPieMovil);
  let n = 0;
  const t = setInterval(() => {
    ordenarPieMovil();
    if (++n > 20) clearInterval(t);
  }, 150);
})();
