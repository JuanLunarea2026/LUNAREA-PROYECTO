(function() {
  let userStoppedAudio = false;

  // 1. BUCLE INFINITO Y REANUDACIÓN TRAS PAUSAR VIDEO (Móvil y PC)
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
      if (!userStoppedAudio) {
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

  // Detectar pausa/fin del reproductor de YouTube para reanudar la música de fondo
  let ytHooked = false;
  setInterval(() => {
    if (!ytHooked && window.player && typeof window.player.addEventListener === 'function') {
      ytHooked = true;
      window.player.addEventListener('onStateChange', (event) => {
        const bgAudio = document.getElementById('bgMusicPlayer');
        if (!bgAudio) return;
        // 2 = PAUSED, 0 = ENDED
        if ((event.data === 2 || event.data === 0) && !userStoppedAudio) {
          bgAudio.play().catch(() => {});
        }
      });
    }
  }, 1000);

  if (window.innerWidth > 900) return;

  // 2. MOSTRAR EL CONTENIDO YA ORDENADO CUANDO ACABE LA INTRO DE LUNAREA (5.2s)
  setTimeout(() => {
    const shell = document.getElementById('dossierShell');
    if (shell) shell.classList.add('intro-terminada');
  }, 5200);

  // 3. ARRANCAR MÚSICA AL PRIMER TOQUE RESPETANDO SU VOLUMEN ORIGINAL
  let audioIniciado = false;
  function activarAudioMovil() {
    blindarBucleAudio();
    const bgAudio = document.getElementById('bgMusicPlayer');
    if (!bgAudio || audioIniciado || userStoppedAudio) return;
    bgAudio.muted = false;
    bgAudio.play().then(() => {
      audioIniciado = true;
    }).catch(() => {});
  }

  activarAudioMovil();
  ['touchstart', 'click', 'scroll'].forEach(evt => {
    document.addEventListener(evt, activarAudioMovil, { once: true, passive: true });
  });

  // 4. MODO CINE Y PANTALLA COMPLETA PROPIOS EN MÓVIL (CON SALIDA GARANTIZADA AL TOCAR)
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
      if (!modoActivo) return;
      exitBtn.style.display = 'block';
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        exitBtn.style.display = 'none';
      }, 3500);
    }

    function entrarModoExpandidoMovil() {
      modoActivo = true;
      topSensor.style.display = 'block';
      const vf = document.querySelector('.video-frame');
      if (vf) vf.classList.add('movil-cine-activo');
      mostrarBotonSalir();
    }

    function salirDeTodo() {
      modoActivo = false;
      topSensor.style.display = 'none';
      exitBtn.style.display = 'none';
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

    // Interceptar en captura (true) el clic en PANTALLA COMPLETA o MODO CINE para evitar el bloqueo nativo del móvil
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      const txt = (btn.innerText || '').toUpperCase();
      if (txt.includes('PANTALLA COMPLETA') || txt.includes('MODO CINE')) {
        e.preventDefault();
        e.stopPropagation();
        entrarModoExpandidoMovil();
      }
    }, true);
  }

  // 5. ORDENAR PIE DE PÁGINA Y ELIMINAR PUNTOS AZULES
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

    document.querySelectorAll('button, a, div').forEach(el => {
      const txt = (el.innerText || '').trim().toUpperCase();
      if (txt === 'CONTACTO' && el.children.length === 0 && el.parentElement !== footerBox) {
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

    document.querySelectorAll('div, p, footer, span').forEach(el => {
      const txt = (el.innerText || '').toUpperCase();
      if ((txt.includes('SGAE') || txt.includes('CONFIDENCIAL') || txt.includes('2026 LUNAREA')) && el.children.length <= 2 && el.parentElement !== footerBox) {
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
