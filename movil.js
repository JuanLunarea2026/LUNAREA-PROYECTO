(function() {
  function blindarBucleAudio() {
    const bgAudio = document.getElementById("bgMusicPlayer");
    if (!bgAudio || bgAudio.dataset.loopOk) return;
    bgAudio.dataset.loopOk = "true";
    bgAudio.loop = true;
    bgAudio.addEventListener("timeupdate", () => { if (!bgAudio.paused && bgAudio.duration && bgAudio.currentTime >= bgAudio.duration - 0.18) { bgAudio.currentTime = 0.05; bgAudio.play().catch(() => {}); } });
    bgAudio.addEventListener("ended", () => { bgAudio.currentTime = 0.05; bgAudio.play().catch(() => {}); });
  }
  blindarBucleAudio();
  document.addEventListener("DOMContentLoaded", blindarBucleAudio);
  if (window.innerWidth > 900) return;

  let audioIniciado = false;
  function activarAudioMovil() {
    blindarBucleAudio();
    const a = document.getElementById("bgMusicPlayer");
    if (!a || audioIniciado) return;
    a.muted = false;
    a.play().then(() => { audioIniciado = true; }).catch(() => {});
  }
  ["touchstart", "click", "scroll"].forEach(evt => document.addEventListener(evt, activarAudioMovil, { once: true, passive: true }));

  setTimeout(() => { document.body.classList.add("intro-terminada"); }, 5200);

  const topSensor = document.createElement("div");
  topSensor.id = "mobileTopTouchSensor";
  document.body.appendChild(topSensor);

  const exitBtn = document.createElement("button");
  exitBtn.id = "mobileExitFullscreenBtn";
  exitBtn.innerText = "✕ Salir";
  document.body.appendChild(exitBtn);

  let hideTimer = null;
  function mostrarBotonSalir() {
    if (!document.body.classList.contains("cinema-active")) { exitBtn.classList.remove("visible"); return; }
    exitBtn.classList.add("visible");
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => { exitBtn.classList.remove("visible"); }, 3500);
  }

  exitBtn.addEventListener("click", (e) => {
    e.preventDefault(); e.stopPropagation();
    exitBtn.classList.remove("visible");
    if (typeof window.toggleCinemaMode === "function") window.toggleCinemaMode(true);
    else document.body.classList.remove("cinema-active");
  });

  topSensor.addEventListener("touchstart", mostrarBotonSalir, { passive: true });
  topSensor.addEventListener("click", mostrarBotonSalir);

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn || btn === exitBtn) return;
    const txt = (btn.innerText || "").toUpperCase();
    if (txt.includes("PANTALLA COMPLETA") || txt.includes("MODO CINE") || btn.id === "btnCinema") {
      e.preventDefault(); e.stopPropagation();
      if (typeof window.toggleCinemaMode === "function") window.toggleCinemaMode();
      else document.body.classList.toggle("cinema-active");
      setTimeout(mostrarBotonSalir, 100);
    }
  }, true);

  function ordenarPieMovil() {
    blindarBucleAudio();
    const shell = document.getElementById("dossierShell") || document.body;
    let footerBox = document.getElementById("mobileBottomFooter");
    if (!footerBox) { footerBox = document.createElement("div"); footerBox.id = "mobileBottomFooter"; shell.appendChild(footerBox); }
    document.querySelectorAll(".video-frame div, .video-slot-fixed div").forEach(el => { if (el.id !== "player" && !el.classList.contains("video-frame") && el.offsetWidth <= 24 && el.offsetHeight <= 24) el.remove(); });
    document.querySelectorAll("button").forEach(el => { if ((el.innerText || "").trim().toUpperCase() === "CONTACTO" && el.parentElement !== footerBox) footerBox.prepend(el); });
    document.querySelectorAll("p, footer, span, div").forEach(el => {
      const txt = (el.innerText || "").trim(); const up = txt.toUpperCase();
      if (txt.length > 10 && txt.length < 250 && (up.includes("SGAE") || up.includes("CONFIDENCIAL") || up.includes("2026 LUNAREA")) && el.children.length <= 2 && el.parentElement !== footerBox && !el.closest("#zoomModal")) {
        el.classList.add("legal-compact");
        footerBox.appendChild(el);
      }
    });
  }
  ordenarPieMovil();
  document.addEventListener("DOMContentLoaded", ordenarPieMovil);
  let n = 0;
  const t = setInterval(() => { ordenarPieMovil(); if (++n > 20) clearInterval(t); }, 150);
})();