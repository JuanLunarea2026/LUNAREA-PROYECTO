(function() {
  const bgAudio = document.getElementById('bgMusicPlayer');
  if (bgAudio) {
    bgAudio.loop = true;
    bgAudio.addEventListener('ended', () => {
      bgAudio.currentTime = 0.05;
      bgAudio.play().catch(() => {});
    });
  }

  if (window.innerWidth > 900) return;

  let audioIniciado = false;
  function activarAudioMovil() {
    const a = document.getElementById('bgMusicPlayer');
    if (!a || audioIniciado) return;
    a.muted = false;
    a.play().then(() => { audioIniciado = true; }).catch(() => {});
  }
  ['touchstart', 'click', 'scroll'].forEach(evt => {
    document.addEventListener(evt, activarAudioMovil, { once: true, passive: true });
  });

  window.addEventListener('load', () => {
    const shell = document.getElementById('dossierShell') || document.body;
    let footerBox = document.getElementById('mobileBottomFooter');
    if (!footerBox) {
      footerBox = document.createElement('div');
      footerBox.id = 'mobileBottomFooter';
      shell.appendChild(footerBox);
    }

    document.querySelectorAll('button').forEach(el => {
      if ((el.innerText || '').trim().toUpperCase() === 'CONTACTO' && el.parentElement !== footerBox) {
        el.style.setProperty('position', 'static', 'important');
        el.style.setProperty('transform', 'none', 'important');
        el.style.setProperty('margin', '6px auto', 'important');
        footerBox.prepend(el);
      }
    });

    document.querySelectorAll('p, footer, span, div').forEach(el => {
      const txt = (el.innerText || '').trim();
      const up = txt.toUpperCase();
      if (txt.length > 10 && txt.length < 250 && (up.includes('SGAE') || up.includes('CONFIDENCIAL') || up.includes('2026 LUNAREA')) && el.children.length <= 2 && el.parentElement !== footerBox && !el.closest('#zoomModal')) {
        el.style.setProperty('position', 'static', 'important');
        el.style.setProperty('transform', 'none', 'important');
        el.style.setProperty('width', '100%', 'important');
        el.style.setProperty('margin', '0', 'important');
        el.classList.add('legal-compact');
        footerBox.appendChild(el);
      }
    });
  });
})();

(function() {
  if (window.innerWidth > 900) return;

  // 1. Mostrar contenido cuando termine la intro (5.2s)
  setTimeout(() => {
    document.body.classList.add('intro-terminada');
  }, 5200);

  // 2. Configurar salida de Modo Cine y Pantalla Completa al tocar arriba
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

  function entrarModoExpandido() {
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
      entrarModoExpandido();
    }
  }, true);
})();
