(function() {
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
      bgAudio.currentTime = 0.05;
      bgAudio.play().catch(() => {});
    });
  }
  blindarBucleAudio();
  document.addEventListener('DOMContentLoaded', blindarBucleAudio);

  if (window.innerWidth > 900) return;

  let audioIniciado = false;
  function activarAudioMovil() {
    blindarBucleAudio();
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

  setTimeout(() => {
    document.body.classList.add('intro-terminada');
  }, 5200);

  function ordenarPieMovil() {
    blindarBucleAudio();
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

    document.querySelectorAll('button').forEach(el => {
      const txt = (el.innerText || '').trim().toUpperCase();
      if (txt === 'CONTACTO' && el.parentElement !== footerBox) {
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
  }

  ordenarPieMovil();
  document.addEventListener('DOMContentLoaded', ordenarPieMovil);
  let n = 0;
  const t = setInterval(() => {
    ordenarPieMovil();
    if (++n > 20) clearInterval(t);
  }, 150);
})();
