"use strict";

/* ==========================================
   CONFIGURACIÓN GENERAL
   ========================================== */

const CONFIG = {
  defaultName: "personita especial",
  defaultRole: "novia",
  defaultFinalMsg:
    "Acabas de hacerme la persona más feliz del mundo. Prepárate para nuestra próxima cita.",
  heartsToCatch: 5,

  noPhrases: [
    "¿Segura/o? 🥺",
    "Piénsalo bien... ✨",
    "Error 404: opción no válida 🚫",
    "¡Ese botón está roto! 😂",
    "Mira el botón rosa 👉",
    "¡No te vas a arrepentir! 💖",
    "Última oportunidad... 🙈"
  ]
};

const ALLOWED_ROLES = ["novia", "novio", "pareja", "cita"];

/* ==========================================
   CODIFICACIÓN DEL ENLACE (Base64 URL-safe)
   ========================================== */

const PayloadCodec = {
  encode(data) {
    const bytes = new TextEncoder().encode(JSON.stringify(data));
    let binary = "";
    for (const byte of bytes) {
      binary += String.fromCharCode(byte);
    }
    return btoa(binary)
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/g, "");
  },

  decode(value) {
    try {
      if (!value || value.length > 5000) return null;
      let base64 = value.replace(/-/g, "+").replace(/_/g, "/");
      while (base64.length % 4) base64 += "=";
      const binary = atob(base64);
      const bytes = Uint8Array.from(binary, char => char.charCodeAt(0));
      const data = JSON.parse(new TextDecoder().decode(bytes));
      if (!data || typeof data !== "object") return null;
      if (typeof data.id !== "string" || data.id.length > 80) return null;
      if (typeof data.n !== "string" || data.n.length > 35) return null;
      if (!ALLOWED_ROLES.includes(data.r)) return null;
      return {
        id: data.id,
        n: data.n,
        r: data.r,
        m: typeof data.m === "string" ? data.m.slice(0, 180) : "",
        f: typeof data.f === "string" ? data.f : ""
      };
    } catch {
      return null;
    }
  }
};

/* ==========================================
   UTILIDADES
   ========================================== */

function cleanText(value, fallback, maxLength = 180) {
  if (typeof value !== "string") return fallback;
  const cleaned = value.replace(/[<>]/g, "").trim().slice(0, maxLength);
  return cleaned || fallback;
}

function createUniqueId() {
  if (window.crypto && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return true;
  }
  const input = document.createElement("textarea");
  input.value = text;
  input.style.position = "fixed";
  input.style.opacity = "0";
  document.body.appendChild(input);
  input.select();
  const success = document.execCommand("copy");
  input.remove();
  if (!success) throw new Error("No se pudo copiar el enlace.");
  return true;
}

/* ==========================================
   JUEGO DE CORAZONES (5 corazones)
   ========================================== */

class HeartCatcherGame {
  constructor(onComplete) {
    this.arena = document.getElementById("minigame-arena");
    this.remainingElement = document.getElementById("hearts-left");
    this.progressElement = document.getElementById("game-progress-fill");
    this.statusElement = document.getElementById("game-status");

    this.total = CONFIG.heartsToCatch;
    this.caught = 0;
    this.active = false;
    this.moveTimer = null;
    this.onComplete = onComplete;
  }

  start() {
    this.stop();
    this.caught = 0;
    this.active = true;
    this.arena.innerHTML = `
      <div class="game-progress-bar">
        <div class="game-progress-fill" id="game-progress-fill"></div>
      </div>
    `;
    this.progressElement = document.getElementById("game-progress-fill");
    this.updateUI();
    this.statusElement.textContent = "¡Atrapa los corazones! ❤️";
    this.spawnHeart();
  }

  updateUI() {
    const remaining = Math.max(0, this.total - this.caught);
    this.remainingElement.textContent = remaining;
    this.progressElement.style.width = `${(this.caught / this.total) * 100}%`;
  }

  spawnHeart() {
    if (!this.active) return;
    if (this.caught >= this.total) {
      this.finish();
      return;
    }

    const heart = document.createElement("button");
    heart.type = "button";
    heart.className = "target-heart";
    heart.textContent = ["💖", "💘", "💝", "💓"][Math.floor(Math.random() * 4)];
    heart.setAttribute("aria-label", "Atrapar corazón");
    this.arena.appendChild(heart);

    const moveRandomly = () => {
      if (!this.active || !heart.isConnected) return;
      const maxX = Math.max(0, this.arena.clientWidth - 48);
      const maxY = Math.max(0, this.arena.clientHeight - 48);
      heart.style.left = `${Math.random() * maxX}px`;
      heart.style.top = `${Math.random() * maxY}px`;
    };

    moveRandomly();
    clearInterval(this.moveTimer);
    this.moveTimer = setInterval(moveRandomly, 1000);

    heart.addEventListener("click", () => {
      if (!this.active) return;
      clearInterval(this.moveTimer);
      heart.remove();
      this.caught++;
      this.updateUI();
      if (this.caught >= this.total) {
        this.finish();
      } else {
        this.statusElement.textContent = "¡Muy bien! Sigue así 💕";
        this.spawnHeart();
      }
    }, { once: true });
  }

  finish() {
    this.stop();
    this.arena.innerHTML = `<div style="padding:75px 10px;font-size:42px">💖💖💖</div>`;
    this.statusElement.textContent = "¡Lo conseguiste! Preparando tu sorpresa...";
    setTimeout(() => this.onComplete(), 1000);
  }

  stop() {
    this.active = false;
    clearInterval(this.moveTimer);
    this.moveTimer = null;
  }
}

/* ==========================================
   EFECTOS DE CELEBRACIÓN (Confeti)
   ========================================== */

class ParticleEngine {
  constructor() {
    this.canvas = document.getElementById("fx-canvas");
    this.ctx = this.canvas.getContext("2d");
    this.particles = [];
    this.running = false;
    this.resize();
    window.addEventListener("resize", () => this.resize());
  }

  resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = window.innerWidth * ratio;
    this.canvas.height = window.innerHeight * ratio;
    this.ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  launchCelebration() {
    const symbols = ["💖", "✨", "🌸", "🎉", "💘", "💕"];
    for (let i = 0; i < 100; i++) {
      this.particles.push({
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
        vx: (Math.random() - .5) * 15,
        vy: (Math.random() - .7) * 15,
        size: Math.random() * 17 + 14,
        symbol: symbols[Math.floor(Math.random() * symbols.length)],
        alpha: 1,
        gravity: .22
      });
    }
    if (!this.running) {
      this.running = true;
      requestAnimationFrame(() => this.loop());
    }
  }

  loop() {
    this.ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    this.particles = this.particles.filter(p => p.alpha > 0);
    for (const p of this.particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.alpha -= .009;
      this.ctx.save();
      this.ctx.globalAlpha = Math.max(0, p.alpha);
      this.ctx.font = `${p.size}px serif`;
      this.ctx.fillText(p.symbol, p.x, p.y);
      this.ctx.restore();
    }
    if (this.particles.length) {
      requestAnimationFrame(() => this.loop());
    } else {
      this.running = false;
      this.ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }
}

/* ==========================================
   APLICACIÓN PRINCIPAL
   ========================================== */

class ProposalApp {
  constructor() {
    this.currentStep = 1;
    this.noAttempts = 0;
    this.yesScale = 1;
    this.notified = false;
    this.noMoveCooldown = false;

    this.steps = [...document.querySelectorAll(".step")];
    this.dots = [...document.querySelectorAll(".dot")];

    this.btnYes = document.getElementById("btn-yes");
    this.btnNo = document.getElementById("btn-no");
    this.openCreatorBtn = document.getElementById("open-creator-btn");

    this.fx = new ParticleEngine();

    this.miniGame = new HeartCatcherGame(() => {
      this.goToStep(4);
    });

    this.loadPersonalization();
    this.bindEvents();
    this.initCreatorMode();

    if (new URLSearchParams(location.search).get("crear") === "1") {
      this.openCreatorMode();
    }
  }

  loadPersonalization() {
    const params = new URLSearchParams(location.search);
    const encoded = params.get("d");
    const data = encoded ? PayloadCodec.decode(encoded) : null;

    this.instanceId = data?.id || "default";
    this.targetName = cleanText(
      data?.n || params.get("nombre"),
      CONFIG.defaultName,
      35
    );
    const requestedRole = data?.r || params.get("rol");
    this.targetRole = ALLOWED_ROLES.includes(requestedRole)
      ? requestedRole
      : CONFIG.defaultRole;
    this.finalMessage = cleanText(data?.m, CONFIG.defaultFinalMsg, 180);
    this.formspreeId = data?.f || "";

    document.getElementById("target-name").textContent = this.targetName;
    document.getElementById("role-title").textContent = this.targetRole;
    document.getElementById("final-message").textContent = this.finalMessage;

    if (this.targetRole === "cita") {
      document.getElementById("question-text").textContent = "¿Quieres salir conmigo?";
      document.getElementById("role-title").textContent = "";
    }

    document.getElementById("current-date").textContent =
      "Fecha especial: " +
      new Date().toLocaleDateString("es-PE", {
        day: "numeric",
        month: "long",
        year: "numeric"
      });

    if (this.instanceId !== "default") {
      try {
        const accepted = localStorage.getItem(`accepted_${this.instanceId}`);
        if (accepted === "true") {
          this.goToStep(5);
          document.getElementById("progress-dots").classList.add("hidden");
          this.openCreatorBtn.classList.add("hidden");
        }
      } catch (error) {
        console.warn("Almacenamiento local no disponible.", error);
      }
    }
  }

  bindEvents() {
    document.querySelectorAll("[data-next]").forEach(button => {
      button.addEventListener("click", () => {
        const next = Number(button.dataset.next);
        this.goToStep(next);
        if (next === 3) {
          this.miniGame.start();
        }
      });
    });

    this.btnYes.addEventListener("click", () => {
      this.acceptProposal();
    });

    this.btnNo.addEventListener("pointerenter", event => {
      if (event.pointerType === "mouse") {
        this.evadeNoButton();
      }
    });

    this.btnNo.addEventListener("pointerdown", event => {
      event.preventDefault();
      this.evadeNoButton();
    });

    this.openCreatorBtn.addEventListener("click", () => {
      this.openCreatorMode();
    });

    document.getElementById("restart-btn").addEventListener("click", () => {
      this.restart();
    });
  }

  goToStep(stepNumber) {
    this.currentStep = stepNumber;
    this.steps.forEach(step => {
      step.classList.toggle(
        "active",
        step.dataset.step === String(stepNumber)
      );
    });
    this.dots.forEach((dot, index) => {
      dot.classList.toggle("active", index < stepNumber);
    });
    this.miniGame.stop();
  }

  openCreatorMode() {
    this.miniGame.stop();
    document.getElementById("progress-dots").classList.add("hidden");
    this.openCreatorBtn.classList.add("hidden");
    this.steps.forEach(step => {
      step.classList.toggle(
        "active",
        step.dataset.step === "creator"
      );
    });
    this.currentStep = "creator";
  }

  evadeNoButton() {
    if (this.currentStep !== 4 || this.noMoveCooldown) return;
    this.noMoveCooldown = true;
    setTimeout(() => { this.noMoveCooldown = false; }, 350);

    const phrase = CONFIG.noPhrases[this.noAttempts % CONFIG.noPhrases.length];
    this.btnNo.textContent = phrase;
    this.noAttempts++;
    this.yesScale = Math.min(this.yesScale + .1, 1.7);
    this.btnYes.style.transform = `scale(${this.yesScale})`;

    const rect = this.btnNo.getBoundingClientRect();
    const padding = 12;
    const maxX = Math.max(padding, window.innerWidth - rect.width - padding);
    const maxY = Math.max(padding, window.innerHeight - rect.height - padding);
    const x = padding + Math.random() * (maxX - padding);
    const y = padding + Math.random() * (maxY - padding);

    this.btnNo.style.position = "fixed";
    this.btnNo.style.left = `${x}px`;
    this.btnNo.style.top = `${y}px`;
    this.btnNo.style.zIndex = "60";
  }

  async acceptProposal() {
    if (this.currentStep !== 4) return;
    this.btnYes.disabled = true;
    this.btnNo.classList.add("hidden");

    try {
      if (this.instanceId !== "default") {
        localStorage.setItem(`accepted_${this.instanceId}`, "true");
      }
    } catch (error) {
      console.warn("No se pudo guardar la aceptación.", error);
    }

    this.goToStep(5);
    document.getElementById("progress-dots").classList.add("hidden");
    this.openCreatorBtn.classList.add("hidden");
    this.fx.launchCelebration();

    const status = document.getElementById("notification-status");
    if (this.formspreeId) {
      status.textContent = "Enviando notificación...";
      const result = await this.sendFormspreeNotification();
      status.textContent = result
        ? "Notificación enviada correctamente ❤️"
        : "La propuesta fue aceptada, pero no se pudo enviar el aviso.";
    }
    this.btnYes.disabled = false;
  }

  async sendFormspreeNotification() {
    if (this.notified) return true;
    if (!/^[a-zA-Z0-9]+$/.test(this.formspreeId)) {
      console.warn("El ID de Formspree no tiene un formato válido.");
      return false;
    }
    this.notified = true;
    const endpoint = `https://formspree.io/f/${this.formspreeId}`;
    const payload = {
      _subject: `❤️ ¡Dijo que sí! - ${this.targetName}`,
      respuesta: "¡SÍ, ACEPTO!",
      persona: this.targetName,
      propuesta: this.targetRole,
      intentosBotonNo: this.noAttempts,
      fechaHora: new Date().toLocaleString("es-PE")
    };
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error(`Formspree respondió ${response.status}`);
      return true;
    } catch (error) {
      console.error("Error de Formspree:", error);
      this.notified = false;
      return false;
    }
  }

  initCreatorMode() {
    const form = document.getElementById("creator-form");
    const generatedBox = document.getElementById("generated-box");
    const urlInput = document.getElementById("generated-url");
    const status = document.getElementById("creator-status");

    form.addEventListener("submit", async event => {
      event.preventDefault();
      const name = cleanText(document.getElementById("cfg-name").value, "", 35);
      const role = document.getElementById("cfg-role").value;
      const message = cleanText(document.getElementById("cfg-msg").value, "", 180);
      const formspree = document.getElementById("cfg-formspree").value.trim();

      if (!name) {
        status.textContent = "Escribe el nombre de la persona.";
        return;
      }
      if (!ALLOWED_ROLES.includes(role)) {
        status.textContent = "Selecciona una propuesta válida.";
        return;
      }
      if (formspree && !/^[a-zA-Z0-9]+$/.test(formspree)) {
        status.textContent = "Revisa el ID de Formspree.";
        return;
      }

      const payload = { id: createUniqueId(), n: name, r: role };
      if (message) payload.m = message;
      if (formspree) payload.f = formspree;

      const encoded = PayloadCodec.encode(payload);
      const baseUrl = `${window.location.origin}${window.location.pathname}`;
      const finalUrl = `${baseUrl}?d=${encoded}`;

      urlInput.value = finalUrl;
      generatedBox.hidden = false;

      try {
        await copyText(finalUrl);
        status.textContent = "¡Enlace generado y copiado! ❤️";
        document.getElementById("btn-copy").textContent = "¡Copiado! ✅";
      } catch {
        status.textContent = "Enlace generado. Usa el botón Copiar para compartirlo.";
      }
    });

    document.getElementById("btn-copy").addEventListener("click", async () => {
      try {
        await copyText(urlInput.value);
        status.textContent = "¡Enlace copiado correctamente! ✅";
        document.getElementById("btn-copy").textContent = "¡Copiado! ✅";
      } catch {
        status.textContent = "No se pudo copiar automáticamente. Selecciona el enlace y cópialo.";
        urlInput.focus();
        urlInput.select();
      }
    });

    document.getElementById("btn-preview").addEventListener("click", () => {
      if (urlInput.value) {
        window.location.href = urlInput.value;
      }
    });
  }

  restart() {
    this.miniGame.stop();
    this.noAttempts = 0;
    this.yesScale = 1;
    this.notified = false;
    this.btnYes.style.transform = "";
    this.btnNo.textContent = "No 😅";
    this.btnNo.classList.remove("hidden");
    this.btnNo.style.position = "";
    this.btnNo.style.left = "";
    this.btnNo.style.top = "";
    this.btnNo.style.zIndex = "";
    document.getElementById("notification-status").textContent = "";
    this.openCreatorBtn.classList.remove("hidden");
    document.getElementById("progress-dots").classList.remove("hidden");
    this.goToStep(1);
  }
}

/* ==========================================
   INICIALIZACIÓN
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {
  window.proposalApp = new ProposalApp();
});
