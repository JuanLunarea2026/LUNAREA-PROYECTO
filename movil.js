(function() {
  if (window.innerWidth > 900) return;

  // Ocultar el bloque principal mientras dura la intro de LUNAREA para que no se vea deformado detrás
  const aplicarVeloIntro = () => {
    const shell = document.getElementById('dossierShell');
    if (shell && !shell.dataset.introLista) {
      shell.classList.add('esperando-intro');
    }
  };
  aplicarVeloIntro();

  setTimeout(() => {
    const shell = document.getElementById('dossierShell');
    if (shell) {
      shell.dataset.introLista = 'true';
      shell.classList.remove('esperando-intro');
    }
  }, 5200);

  // 1. ARRANCAR MÚSICA AL PRIMER TOQUE RESPETANDO SU VOLUMEN ORIGINAL
  let audioIniciado = false;
  function activarAudioMovil() {
    const bgAudio = document.getElementById('bgMusicPlayer');
    if (!bgAudio || audioIniciado) return;
    bgAudio.muted = false;
    bgAudio.play().then(() => {
      audioIniciado = true;
    }).catch(() => {});
  }

  activarAudioMovil();
  ['touchstart', 'click', 'scroll'].forEach(evt => {
    document.addEventListener(evt, activarAudioMovil, { once: true, passive: true });
  });

  // 2. BOTÓN "✕ Salir" QUE SOLO APARECE AL TOCAR LA PANTALLA EN MODO CINE / PANTALLA COMPLETA
  function crearBotonSalida() {
    if (document.getElementById('mobileExitFullscreenBtn')) return;
    const exitBtn = document.createElement('button');
    exitBtn.id = 'mobileExitFullscreenBtn';
    exitBtn.innerText = '✕ Salir';
    document.body.appendChild(exitBtn);

    let enModoExpandido = false;
    let hideTimer = null;

    function mostrarTemporalmente() {
      if (!enModoExpandido) {
        exitBtn.style.display = 'none';
        return;
      }
      exitBtn.style.display = 'block';
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        exitBtn.style.display = 'none';
      }, 3000);
    }

    function salirDeTodo() {
      enModoExpandido = false;
      exitBtn.style.display = 'none';
      clearTimeout(hideTimer);
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
      if (document.webkitFullscreenElement) {
        document.webkitExitFullscreen();
      }
      document.body.classList.remove('cinema-mode', 'modo-cine', 'fullscreen-active');
      document.querySelectorAll('[class*="cinema"], [class*="fullscreen"]').forEach(el => {
        el.classList.remove('cinema-mode', 'modo-cine', 'fullscreen-active', 'active');
      });
    }

    exitBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      salirDeTodo();
    });

    // Detectar entrada/salida en Pantalla Completa nativa
    const checkNativeFS = () => {
      enModoExpandido = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      if (enModoExpandido) mostrarTemporalmente();
      else exitBtn.style.display = 'none';
    };
    document.addEventListener('fullscreenchange', checkNativeFS);
    document.addEventListener('webkitfullscreenchange', checkNativeFS);

    // Detectar clic en los botones Pantalla Completa o Modo Cine
    document.addEventListener('click', (e) => {
      const txt = (e.target.innerText || '').toUpperCase();
      if (txt.includes('PANTALLA COMPLETA') || txt.includes('MODO CINE')) {
        enModoExpandido = true;
        mostrarTemporalmente();
      } else if (enModoExpandido && e.target !== exitBtn) {
        mostrarTemporalmente();
      }
    });

    // Al tocar la pantalla mientras estás en Modo Cine / Pantalla Completa, mostrar 3 segundos
    document.addEventListener('touchstart', () => {
      if (enModoExpandido) mostrarTemporalmente();
    }, { passive: true });
  }

  // 3. ORDENAR PIE DE PÁGINA Y ELIMINAR PUNTOS AZULES
  function ordenarPieMovil() {
    aplicarVeloIntro();
    crearBotonSalida();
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

