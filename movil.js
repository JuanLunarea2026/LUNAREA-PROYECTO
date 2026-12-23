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
