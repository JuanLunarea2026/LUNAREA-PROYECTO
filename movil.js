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
    if (!document.body.classList.contains("cinema-active") && !document.fullscreenElement && !document.webkitFullscreenElement) { exitBtn.classList.remove("visible"); return; }
    exitBtn.classList.add("visible");
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => { exitBtn.classList.remove("visible"); }, 3500);
  }

  exitBtn.addEventListener("click", (e) => {
    e.preventDefault(); e.stopPropagation();
    exitBtn.classList.remove("visible");
    document.body.classList.remove("cinema-active", "fullscreen-movil");
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else if (document.webkitFullscreenElement) document.webkitExitFullscreen();
    if (screen.orientation && screen.orientation.unlock) try { screen.orientation.unlock(); } catch(err) {}
    document.body.appendChild(exitBtn);
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", code: "Escape", keyCode: 27, bubbles: true }));
  });
  ["touchstart", "click"].forEach(ev => document.addEventListener(ev, mostrarBotonSalir, { passive: true }));
  window.addEventListener("blur", mostrarBotonSalir);

  topSensor.addEventListener("touchstart", mostrarBotonSalir, { passive: true });
  topSensor.addEventListener("click", mostrarBotonSalir);

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn || btn === exitBtn) return;
    const txt = (btn.innerText || "").toUpperCase();
    if (txt.includes("PANTALLA COMPLETA")) {
      e.preventDefault(); e.stopPropagation();
      document.body.classList.remove("cinema-active", "fullscreen-movil");
      const vf = document.querySelector(".video-frame");
      if (vf) {
        vf.appendChild(exitBtn);
        const req = vf.requestFullscreen || vf.webkitRequestFullscreen;
        if (req) req.call(vf).then(() => { if (screen.orientation && screen.orientation.lock) screen.orientation.lock("landscape").catch(() => {}); setTimeout(mostrarBotonSalir, 150); }).catch(() => {});
      }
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
  setInterval(() => {
    const fm = document.getElementById("btnFloatMenu");
    if (fm) fm.remove();
  }, 300);
})();
(function() {
  if (window.innerWidth > 900) return;
  setInterval(() => {
    const fm = document.getElementById("btnFloatMenu");
    if (fm) fm.remove();
    document.querySelectorAll("button").forEach(b => {
      if (b.id !== "mobileExitFullscreenBtn" && (b.innerText || "").trim().toUpperCase().includes("CERRAR") && !b.closest("#zoomModal") && !b.closest(".gallery-viewer")) {
        b.style.setProperty("display", "none", "important");
      }
    });
  }, 300);
})();
(function() {
  if (window.innerWidth > 900) return;
  setInterval(() => {
    const vf = document.querySelector(".video-frame");
    if (vf) {
      Array.from(vf.children).forEach(el => {
        if (el.tagName !== "IFRAME" && el.id !== "player" && el.id !== "mobileExitFullscreenBtn") {
          el.remove();
        }
      });
    }
  }, 250);
})();
(function() {
  if (window.innerWidth > 900) return;
  setInterval(() => {
    document.querySelectorAll("button, div, span").forEach(el => {
      if (el.id !== "mobileExitFullscreenBtn" && !el.closest("#zoomModal") && !el.closest(".gallery-viewer") && el.children.length === 0) {
        const t = (el.innerText || "").trim().toUpperCase();
        if (t === "✕ CERRAR" || t === "X CERRAR" || t === "CERRAR") {
          el.style.setProperty("display", "none", "important");
        }
      }
    });
  }, 200);
})();
(function() {
  if (window.innerWidth > 900) return;
  function limpiarAlSalirFullscreen() {
    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
      document.body.classList.remove("cinema-active", "fullscreen-movil");
      const btn = document.getElementById("mobileExitFullscreenBtn");
      if (btn) { btn.classList.remove("visible"); document.body.appendChild(btn); }
      if (screen.orientation && screen.orientation.unlock) try { screen.orientation.unlock(); } catch(e) {}
    }
  }
  document.addEventListener("fullscreenchange", limpiarAlSalirFullscreen);
  document.addEventListener("webkitfullscreenchange", limpiarAlSalirFullscreen);
})();