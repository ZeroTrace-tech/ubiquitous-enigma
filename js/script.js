"use strict";

/* =========================================
   CONFIGURACIÓN
   ========================================= */

const CONFIG = {
  heartsToCatch: 5,

  /**
   * Reemplaza este valor por tu endpoint real de Formspree.
   * Ejemplo: https://formspree.io/f/TU_ID_DE_FORMULARIO
   * Dejarlo vacío desactiva el envío de notificaciones por email.
   */
  formspreeEndpoint: "",

  noMessages: [
    "¿Segura? 🥺",
    "Piénsalo otra vez 💗",
    "¡No me hagas esto! 😭",
    "Dame una oportunidad ❤️",
    "Mi corazón dice que sí 💘",
    "¿Y si lo intentamos? 🥹"
  ]
};

/* =========================================
   PERSONALIZACIÓN POR URL (multiusuario)
   =========================================
   Cada visitante puede personalizar la página mediante parámetros en la URL,
   sin afectar a otros usuarios. Ejemplo:
   https://TU_USUARIO.github.io/TU_REPO/?nombre=Ana&rol=novia
   */

const params = new URLSearchParams(window.location.search);

function safeName(value) {
  const name = (value || "persona especial")
    .trim()
    .replace(/[<>]/g, "")
    .slice(0, 35);
  return name || "persona especial";
}

function safeRole(value) {
  const allowed = ["novia", "novio", "pareja"];
  const role = (value || "pareja").toLowerCase().trim();
  return allowed.includes(role) ? role : "pareja";
}

const personName = safeName(params.get("nombre"));
const relationship = safeRole(params.get("rol"));

document.getElementById("person-name").textContent = personName;
document.getElementById("relationship").textContent = relationship;

/* =========================================
   NAVEGACIÓN ENTRE PASOS
   ========================================= */

let currentStep = 1;

const steps = [...document.querySelectorAll(".step")];
const dots = [...document.querySelectorAll(".dot")];

function showStep(number) {
  currentStep = number;

  steps.forEach((step, index) => {
    step.classList.toggle("active", index === number - 1);
  });

  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index < number);
  });
}

document.getElementById("start-btn").addEventListener("click", () => {
  showStep(2);
});

document.getElementById("game-intro-btn").addEventListener("click", () => {
  showStep(3);
  startGame();
});

/* =========================================
   MINIJUEGO DE CORAZONES
   ========================================= */

const arena = document.getElementById("minigame-arena");
const heartsCounter = document.getElementById("hearts-left");
const progressFill = document.getElementById("game-progress-fill");
const gameMessage = document.getElementById("game-message");

let caughtHearts = 0;
let gameActive = false;
let gameTimer = null;

function updateGameProgress() {
  heartsCounter.textContent =
    `${caughtHearts}/${CONFIG.heartsToCatch}`;

  progressFill.style.width =
    `${(caughtHearts / CONFIG.heartsToCatch) * 100}%`;
}

function createHeart() {
  if (!gameActive || currentStep !== 3) return;

  arena.innerHTML = "";

  const heart = document.createElement("button");
  heart.type = "button";
  heart.className = "target-heart";
  heart.textContent = "💗";
  heart.setAttribute("aria-label", "Atrapar corazón");

  const maxX = Math.max(0, arena.clientWidth - 55);
  const maxY = Math.max(0, arena.clientHeight - 55);

  heart.style.left = `${Math.random() * maxX}px`;
  heart.style.top = `${Math.random() * maxY}px`;

  heart.addEventListener("click", () => {
    if (!gameActive) return;

    caughtHearts++;
    updateGameProgress();

    if (caughtHearts >= CONFIG.heartsToCatch) {
      finishGame();
    } else {
      gameMessage.textContent = "¡Muy bien! Sigue atrapando 💕";
      createHeart();
    }
  }, { once: true });

  arena.appendChild(heart);
}

function startGame() {
  clearTimeout(gameTimer);
  caughtHearts = 0;
  gameActive = true;
  updateGameProgress();
  gameMessage.textContent = "¡Atrapa los corazones! ❤️";
  createHeart();
}

function finishGame() {
  gameActive = false;
  clearTimeout(gameTimer);
  arena.innerHTML = '<div style="padding:80px 10px;font-size:40px">💖💖💖</div>';
  gameMessage.textContent = "¡Lo conseguiste! Preparando tu sorpresa...";
  gameTimer = setTimeout(() => showStep(4), 1300);
}

/* =========================================
   BOTÓN "NO" EVASIVO
   ========================================= */

const noBtn = document.getElementById("no-btn");
const yesBtn = document.getElementById("yes-btn");
const answerArea = document.getElementById("answer-area");
const answerNotice = document.getElementById("answer-notice");

let noAttempts = 0;
let yesScale = 1;
let lastNoMove = 0;

function moveNoButton() {
  if (currentStep !== 4) return;

  const now = Date.now();
  if (now - lastNoMove < 350) return;
  lastNoMove = now;

  noAttempts++;

  const message =
    CONFIG.noMessages[noAttempts % CONFIG.noMessages.length];

  answerNotice.textContent = message;

  yesScale = Math.min(1.45, yesScale + 0.06);
  yesBtn.style.transform = `scale(${yesScale})`;

  const rect = noBtn.getBoundingClientRect();
  const margin = 12;

  const maxX = Math.max(margin, window.innerWidth - rect.width - margin);
  const maxY = Math.max(margin, window.innerHeight - rect.height - margin);

  const x = margin + Math.random() * (maxX - margin);
  const y = margin + Math.random() * (maxY - margin);

  noBtn.style.position = "fixed";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
  noBtn.style.zIndex = "20";
}

noBtn.addEventListener("pointerenter", (event) => {
  if (event.pointerType === "mouse") moveNoButton();
});

noBtn.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  moveNoButton();
});

/* =========================================
   NOTIFICACIÓN FORMSPREE (OPCIONAL)
   ========================================= */

async function sendNotification() {
  const endpoint = CONFIG.formspreeEndpoint.trim();

  if (!/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint)) {
    return {
      sent: false,
      message: "Notificación externa no configurada."
    };
  }

  const payload = {
    nombre: personName,
    rol: relationship,
    respuesta: "Sí, aceptó la propuesta ❤️",
    intentos: noAttempts,
    fecha: new Date().toLocaleString("es-PE")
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

    if (!response.ok) throw new Error("Error de envío");

    return { sent: true, message: "Notificación enviada." };
  } catch (error) {
    console.error("No se pudo enviar la notificación:", error);
    return {
      sent: false,
      message: "No se pudo enviar la notificación."
    };
  }
}

/* =========================================
   CONFETI
   ========================================= */

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

let particles = [];
let animationId = null;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function launchConfetti() {
  cancelAnimationFrame(animationId);

  const colors = [
    "#ff4b7d", "#ff91b0", "#ffd166",
    "#b56cff", "#ffffff", "#ff77a8"
  ];

  particles = Array.from({ length: 130 }, () => ({
    x: Math.random() * window.innerWidth,
    y: -Math.random() * window.innerHeight,
    size: 4 + Math.random() * 6,
    speed: 2 + Math.random() * 5,
    drift: (Math.random() - .5) * 3,
    rotation: Math.random() * 360,
    rotationSpeed: (Math.random() - .5) * 8,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  const start = performance.now();
  const duration = 6500;

  function animate(now) {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach(p => {
      p.y += p.speed;
      p.x += p.drift;
      p.rotation += p.rotationSpeed;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation * Math.PI / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.5);
      ctx.restore();
    });

    particles = particles.filter(p => p.y < window.innerHeight + 20);

    if (now - start < duration && particles.length) {
      animationId = requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  animationId = requestAnimationFrame(animate);
}

/* =========================================
   ACEPTAR Y CELEBRAR
   ========================================= */

yesBtn.addEventListener("click", async () => {
  if (currentStep !== 4) return;

  yesBtn.disabled = true;
  noBtn.style.display = "none";

  document.getElementById("ticket-date").textContent =
    "Fecha especial: " +
    new Date().toLocaleDateString("es-PE", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });

  showStep(5);
  launchConfetti();

  const status = document.getElementById("notification-status");
  const result = await sendNotification();
  status.textContent = result.message;
  yesBtn.disabled = false;
});

/* =========================================
   REINICIAR
   ========================================= */

document.getElementById("restart-btn").addEventListener("click", () => {
  clearTimeout(gameTimer);
  cancelAnimationFrame(animationId);

  caughtHearts = 0;
  noAttempts = 0;
  yesScale = 1;
  gameActive = false;

  arena.innerHTML = "";
  updateGameProgress();

  noBtn.style.position = "";
  noBtn.style.left = "";
  noBtn.style.top = "";
  noBtn.style.zIndex = "";
  noBtn.style.display = "";

  yesBtn.style.transform = "";
  answerNotice.textContent = "";
  document.getElementById("notification-status").textContent = "";

  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  showStep(1);
});
