(function() {
  if (window.innerWidth > 900) return;

  function ordenarPieMovil() {
    const shell = document.getElementById('dossierShell') || document.body;
    let footerBox = document.getElementById('mobileBottomFooter');
    if (!footerBox) {
      footerBox = document.createElement('div');
      footerBox.id = 'mobileBottomFooter';
      shell.appendChild(footerBox);
    }

    // 1. Mover CONTACTO abajo conservando TODO su color, forma y tipografía original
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

    // 2. Mover textos legales abajo en 2 líneas máximo sin estar fijos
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
    if (++n > 15) clearInterval(t);
  }, 150);
})();
