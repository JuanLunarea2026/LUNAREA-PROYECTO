(function() {
  const isMobile = window.innerWidth <= 900;

  function aplicarAjustesMovil() {
    // 1. BLINDAJE DE BUCLE INFINITO DE MÚSICA DE FONDO
    const bgAudio = document.getElementById('bgMusicPlayer');
    let userPausedBg = false;

    if (bgAudio && !bgAudio.dataset.loopBlindado) {
      bgAudio.dataset.loopBlindado = 'true';
      bgAudio.loop = true;

      bgAudio.addEventListener('ended', () => {
        bgAudio.currentTime = 0;
        bgAudio.play().catch(() => {});
      });

      bgAudio.addEventListener('timeupdate', () => {
        if (bgAudio.duration && bgAudio.currentTime >= bgAudio.duration - 0.15) {
          bgAudio.currentTime = 0;
          bgAudio.play().catch(() => {});
        }
      });

      const toggleBtn = document.getElementById('btnMainAudioToggle');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          setTimeout(() => { userPausedBg = bgAudio.paused; }, 100);
        });
      }

      setInterval(() => {
        const gv = document.getElementById('galleryViewer');
        const galleryOpen = gv && gv.classList.contains('open');
        if (bgAudio.paused && !userPausedBg && !galleryOpen && bgAudio.src) {
          bgAudio.play().catch(() => {});
        }
      }, 2000);
    }

    // 2. REORDENACIÓN INSTANTÁNEA EN MÓVIL (DESDE EL SEGUNDO 0)
    if (isMobile) {
      const shell = document.getElementById('dossierShell') || document.body;
      let footerBox = document.getElementById('mobileBottomFooter');
      if (!footerBox) {
        footerBox = document.createElement('div');
        footerBox.id = 'mobileBottomFooter';
        shell.appendChild(footerBox);
      }

      document.querySelectorAll('button, a, div').forEach(el => {
        const txt = (el.innerText || '').trim().toUpperCase();
        if (txt === 'CONTACTO' && el.children.length === 0 && el.parentElement !== footerBox) {
          el.style.cssText = 'position: relative !important; top: auto !important; left: auto !important; right: auto !important; bottom: auto !important; transform: none !important; margin: 4px auto !important; display: inline-block !important; font-size: 11px !important; padding: 8px 18px !important;';
          footerBox.prepend(el);
        }
      });

      document.querySelectorAll('div, p, footer, span').forEach(el => {
        const txt = (el.innerText || '').toUpperCase();
        if ((txt.includes('SGAE') || txt.includes('CONFIDENCIAL') || txt.includes('2026 LUNAREA')) && el.children.length <= 2 && el.parentElement !== footerBox) {
          el.style.cssText = 'position: relative !important; top: auto !important; left: auto !important; right: auto !important; bottom: auto !important; transform: none !important; width: 100% !important; max-width: 100% !important; margin: 0 !important;';
          el.classList.add('legal-compact');
          footerBox.appendChild(el);
        }
      });
    }
  }

  aplicarAjustesMovil();
  document.addEventListener('DOMContentLoaded', aplicarAjustesMovil);
  let intentos = 0;
  const timer = setInterval(() => {
    aplicarAjustesMovil();
    intentos++;
    if (intentos > 15) clearInterval(timer);
  }, 150);
})();
