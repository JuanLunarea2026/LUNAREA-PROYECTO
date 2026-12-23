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
    if (!document.body.classList.contains("cinema-active") && !document.body.classList.contains("fullscreen-movil")) { exitBtn.classList.remove("visible"); return; }
    exitBtn.classList.add("visible");
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => { exitBtn.classList.remove("visible"); }, 3500);
  }

  exitBtn.addEventListener("click", (e) => {
    e.preventDefault(); e.stopPropagation();
    exitBtn.classList.remove("visible");
    document.body.classList.remove("cinema-active", "fullscreen-movil");
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", code: "Escape", keyCode: 27, bubbles: true }));
  });

  topSensor.addEventListener("touchstart", mostrarBotonSalir, { passive: true });
  topSensor.addEventListener("click", mostrarBotonSalir);

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn || btn === exitBtn) return;
    const txt = (btn.innerText || "").toUpperCase();
    if (txt.includes("PANTALLA COMPLETA")) {
      e.preventDefault(); e.stopPropagation();
      document.body.classList.remove("cinema-active", "fullscreen-movil");
      document.body.classList.add("fullscreen-movil");
      mostrarBotonSalir();
    } else if (txt.includes("MODO CINE") || btn.id === "btnCinema") {
      e.preventDefault(); e.stopPropagation();
      document.body.classList.remove("fullscreen-movil");
      document.body.classList.add("cinema-active");
      const vf = document.querySelector(".video-frame");
      if (vf) vf.scrollIntoView({ behavior: "smooth", block: "center" });
      mostrarBotonSalir();
    }
  }, true);

  function ordenarPieMovil() {
    blindarBucleAudio();
    const shell = document.getElementById("dossierShell");
    const cBtn = document.getElementById("btnContactFloat");
    const lBar = document.getElementById("legalFooterBar");
    if (shell && cBtn && cBtn.parentElement !== shell) shell.appendChild(cBtn);
    if (shell && lBar && lBar.parentElement !== shell) shell.appendChild(lBar);
  }
  ordenarPieMovil();
  document.addEventListener("DOMContentLoaded", ordenarPieMovil);
  let n = 0;
  const t = setInterval(() => { ordenarPieMovil(); if (++n > 20) clearInterval(t); }, 150);
})();
(function() {
  if (window.innerWidth > 900) return;
  const fixYT = setInterval(() => {
    const ifr = document.querySelector(".video-frame iframe");
    if (ifr) {
      clearInterval(fixYT);
      ifr.setAttribute("allowfullscreen", "true");
      ifr.setAttribute("allow", "autoplay; fullscreen; encrypted-media; picture-in-picture");
      if (ifr.src) ifr.src = ifr.src;
    }
  }, 300);
})();