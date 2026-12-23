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

  const wakeLayer = document.createElement("div");
  wakeLayer.id = "mobileTouchWakeLayer";
  document.body.appendChild(wakeLayer);

  const exitBtn = document.createElement("button");
  exitBtn.id = "mobileExitFullscreenBtn";
  exitBtn.innerText = "✕ Salir";
  document.body.appendChild(wakeLayer); document.body.appendChild(exitBtn);

  let hideTimer = null;
  function mostrarBotonSalir() {
    if (!document.body.classList.contains("cinema-active") && !document.fullscreenElement && !document.webkitFullscreenElement) {
      exitBtn.classList.remove("visible");
      wakeLayer.classList.remove("active");
      return;
    }
    exitBtn.classList.add("visible");
    wakeLayer.classList.remove("active");
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      exitBtn.classList.remove("visible");
      wakeLayer.classList.add("active");
    }, 3000);
  }
  wakeLayer.addEventListener("touchstart", (e) => { e.preventDefault(); mostrarBotonSalir(); }, { passive: false });
  wakeLayer.addEventListener("click", (e) => { e.preventDefault(); mostrarBotonSalir(); });

  function salirDeTodo() {
    exitBtn.classList.remove("visible");
    document.body.classList.remove("cinema-active");
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else if (document.webkitFullscreenElement) document.webkitExitFullscreen();
    if (screen.orientation && screen.orientation.unlock) try { screen.orientation.unlock(); } catch(err) {}
    document.body.appendChild(wakeLayer); document.body.appendChild(exitBtn);
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", code: "Escape", keyCode: 27, bubbles: true }));
  }

  exitBtn.addEventListener("click", (e) => {
    e.preventDefault(); e.stopPropagation();
    salirDeTodo();
  });

  ["touchstart", "click"].forEach(ev => document.addEventListener(ev, mostrarBotonSalir, { passive: true }));
  window.addEventListener("blur", mostrarBotonSalir);

  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement) salirDeTodo();
    else setTimeout(mostrarBotonSalir, 150);
  });
  document.addEventListener("webkitfullscreenchange", () => {
    if (!document.webkitFullscreenElement) salirDeTodo();
    else setTimeout(mostrarBotonSalir, 150);
  });

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn || btn === exitBtn) return;
    const txt = (btn.innerText || "").toUpperCase();
    if (txt.includes("PANTALLA COMPLETA")) {
      e.preventDefault(); e.stopPropagation();
      document.body.classList.remove("cinema-active");
      const vf = document.querySelector(".video-frame");
      if (vf) {
        vf.appendChild(wakeLayer); vf.appendChild(exitBtn);
        const req = vf.requestFullscreen || vf.webkitRequestFullscreen;
        if (req) req.call(vf).then(() => {
          if (screen.orientation && screen.orientation.lock) screen.orientation.lock("landscape").catch(() => {});
          setTimeout(mostrarBotonSalir, 150);
        }).catch(() => {});
      }
    } else if (txt.includes("MODO CINE") || btn.id === "btnCinema") {
      e.preventDefault(); e.stopPropagation();
      document.body.appendChild(wakeLayer); document.body.appendChild(exitBtn);
      document.body.classList.add("cinema-active");
      const vf = document.querySelector(".video-frame");
      if (vf) vf.scrollIntoView({ behavior: "smooth", block: "center" });
      mostrarBotonSalir();
    }
  }, true);

  function limpiarYOrdenar() {
    blindarBucleAudio();
    const shell = document.getElementById("dossierShell");
    const cBtn = document.getElementById("btnContactFloat");
    const lBar = document.getElementById("legalFooterBar");
    if (shell && cBtn && cBtn.parentElement !== shell) shell.appendChild(cBtn);
    if (shell && lBar && lBar.parentElement !== shell) shell.appendChild(lBar);
    const vf = document.querySelector(".video-frame");
    if (vf) {
      Array.from(vf.children).forEach(el => {
        if (el.tagName !== "IFRAME" && el.id !== "player" && el.id !== "mobileExitFullscreenBtn" && el.id !== "mobileTouchWakeLayer") el.remove();
      });
    }
    document.querySelectorAll("button, div, span").forEach(el => {
      if (el.id !== "mobileExitFullscreenBtn" && !el.closest("#zoomModal") && !el.closest(".gallery-viewer") && el.children.length === 0) {
        const t = (el.innerText || "").trim().toUpperCase();
        if (t === "✕ CERRAR" || t === "X CERRAR" || t === "CERRAR") el.style.setProperty("display", "none", "important");
      }
    });
  }
  limpiarYOrdenar();
  document.addEventListener("DOMContentLoaded", limpiarYOrdenar);
  setInterval(limpiarYOrdenar, 300);
})();
(function() {
  if (window.innerWidth > 900) return;
  window.addEventListener("message", (e) => {
    if (typeof e.data === "string" && e.data.includes("youtube")) {
      const btn = document.getElementById("mobileExitFullscreenBtn");
      if (btn) {
        btn.classList.add("visible");
        setTimeout(() => btn.classList.remove("visible"), 3500);
      }
    }
  });
})();
(function() {
  if (window.innerWidth > 900) return;
  setInterval(() => {
    const btn = document.getElementById("mobileExitFullscreenBtn");
    if (btn) {
      btn.style.setProperty("left", "16px", "important");
      btn.style.setProperty("right", "auto", "important");
      btn.style.setProperty("top", "16px", "important");
    }
  }, 200);
})();
(function() {
  if (window.innerWidth > 900) return;
  setInterval(() => {
    const wl = document.getElementById("mobileTouchWakeLayer");
    if (wl) wl.remove();
  }, 200);
})();