import { audio } from "./audio.js";

const W = 1000;
const H = 540;
const G = 1280;
const STORAGE_KEY = "orbital_slingshot_v2";

// 8 handcrafted gravitational puzzle sectors in normalized 1000x540 space
const SECTORS = [
  {
    name: "Erster Orbit",
    tip: "Ziehe die Sonde nach hinten und schicke sie in einem Bogen um den Planeten.",
    launch: { x: 130, y: 270 },
    goal: { x: 870, y: 270, r: 28 },
    bodies: [
      { x: 500, y: 270, r: 42, mass: 110, color: "#4ea8ff", kind: "planet" },
    ],
    stars: [
      { x: 350, y: 170 },
      { x: 500, y: 135 },
      { x: 675, y: 185 },
    ],
    obstacles: [],
  },
  {
    name: "Zwillingsmond",
    tip: "Zwei Schwerkraftfelder formen eine elegante S-Kurve.",
    launch: { x: 115, y: 390 },
    goal: { x: 885, y: 150, r: 28 },
    bodies: [
      { x: 365, y: 235, r: 36, mass: 98, color: "#70e6ff", kind: "planet" },
      { x: 645, y: 325, r: 44, mass: 128, color: "#e3a670", kind: "planet" },
    ],
    stars: [
      { x: 265, y: 185 },
      { x: 505, y: 280 },
      { x: 745, y: 205 },
    ],
    obstacles: [],
  },
  {
    name: "Ereignishorizont",
    tip: "Schwarze Löcher ziehen extrem stark — nutze sie als Katapult, aber bleib draußen!",
    launch: { x: 110, y: 270 },
    goal: { x: 890, y: 270, r: 28 },
    bodies: [
      { x: 500, y: 270, r: 30, mass: 165, color: "#ffb255", kind: "blackhole" },
    ],
    stars: [
      { x: 395, y: 140 },
      { x: 500, y: 405 },
      { x: 635, y: 150 },
    ],
    obstacles: [],
  },
  {
    name: "Asteroiden-Tor",
    tip: "Fädle deine Bahn präzise zwischen den Felsen hindurch.",
    launch: { x: 110, y: 270 },
    goal: { x: 885, y: 270, r: 28 },
    bodies: [
      { x: 515, y: 120, r: 30, mass: 92, color: "#ff8c66", kind: "planet" },
      { x: 515, y: 420, r: 30, mass: 92, color: "#9f85ff", kind: "planet" },
    ],
    stars: [
      { x: 340, y: 270 },
      { x: 515, y: 270 },
      { x: 715, y: 270 },
    ],
    obstacles: [
      { x: 430, y: 180, r: 16 },
      { x: 430, y: 360, r: 16 },
      { x: 610, y: 190, r: 16 },
      { x: 610, y: 350, r: 16 },
    ],
  },
  {
    name: "Doppelstern",
    tip: "Im Zentrum tanzen zwei leuchtende Sterne. Finde das ruhige Fenster!",
    launch: { x: 105, y: 135 },
    goal: { x: 895, y: 405, r: 27 },
    bodies: [
      { x: 430, y: 300, r: 34, mass: 122, color: "#ffb255", kind: "star" },
      { x: 600, y: 215, r: 28, mass: 95, color: "#6ee7ff", kind: "star" },
    ],
    stars: [
      { x: 295, y: 235 },
      { x: 520, y: 255 },
      { x: 760, y: 295 },
    ],
    obstacles: [],
  },
  {
    name: "Pulsar-Schleuse",
    tip: "Ein beweglicher Asteroid kreist um die Mitte. Timing ist alles!",
    launch: { x: 105, y: 270 },
    goal: { x: 895, y: 270, r: 26 },
    bodies: [
      { x: 500, y: 270, r: 34, mass: 120, color: "#b694ff", kind: "pulsar" },
    ],
    stars: [
      { x: 325, y: 175 },
      { x: 500, y: 120 },
      { x: 695, y: 365 },
    ],
    obstacles: [
      { orbit: { cx: 500, cy: 270, dist: 145, speed: 1.05, phase: 0 }, r: 14 },
      { orbit: { cx: 500, cy: 270, dist: 145, speed: 1.05, phase: Math.PI }, r: 14 },
    ],
  },
  {
    name: "Titan-Korridor",
    tip: "Nutze die Leertaste während des Flugs für deinen einmaligen Kurs-Impuls!",
    launch: { x: 100, y: 420 },
    goal: { x: 900, y: 120, r: 26 },
    bodies: [
      { x: 300, y: 300, r: 32, mass: 96, color: "#e3a670", kind: "planet" },
      { x: 530, y: 235, r: 38, mass: 135, color: "#6ee7ff", kind: "planet" },
      { x: 745, y: 335, r: 34, mass: 112, color: "#ff7d8d", kind: "planet" },
    ],
    stars: [
      { x: 245, y: 195 },
      { x: 525, y: 115 },
      { x: 760, y: 195 },
    ],
    obstacles: [{ x: 430, y: 380, r: 18 }],
  },
  {
    name: "Galaktischer Kern",
    tip: "Das Finale: ein supermassives Loch mit kreisenden Trümmern. Viel Glück, Pilot!",
    launch: { x: 105, y: 270 },
    goal: { x: 900, y: 270, r: 25 },
    bodies: [
      { x: 360, y: 165, r: 24, mass: 78, color: "#6ee7ff", kind: "planet" },
      { x: 540, y: 270, r: 34, mass: 188, color: "#ffb255", kind: "blackhole" },
      { x: 360, y: 375, r: 24, mass: 78, color: "#c29dff", kind: "planet" },
    ],
    stars: [
      { x: 265, y: 270 },
      { x: 540, y: 125 },
      { x: 745, y: 270 },
    ],
    obstacles: [
      { orbit: { cx: 540, cy: 270, dist: 118, speed: 1.25, phase: 0.4 }, r: 12 },
      { orbit: { cx: 540, cy: 270, dist: 118, speed: 1.25, phase: Math.PI + 0.4 }, r: 12 },
    ],
  },
];

function loadSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { bestScore: 0, cleared: {} };
    return JSON.parse(raw);
  } catch {
    return { bestScore: 0, cleared: {} };
  }
}

function saveProgress(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

export function initSlingshotGame() {
  const canvas = document.getElementById("game-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const sectorNumEl = document.getElementById("game-sector-num");
  const sectorNameEl = document.getElementById("game-sector-name");
  const starsEl = document.getElementById("game-stars");
  const shotsEl = document.getElementById("game-shots");
  const scoreEl = document.getElementById("game-score");
  const bestEl = document.getElementById("game-best");
  const dotsEl = document.getElementById("game-sector-dots");
  const tipEl = document.getElementById("game-tip");
  const banner = document.getElementById("game-banner");
  const bannerTag = document.getElementById("banner-tag");
  const bannerTitle = document.getElementById("banner-title");
  const bannerDesc = document.getElementById("banner-desc");
  const bannerStars = document.getElementById("banner-stars");
  const toastEl = document.getElementById("game-toast");
  const boostHint = document.getElementById("game-boost-hint");
  const fieldToggle = document.getElementById("game-field-toggle");

  let progress = loadSave();
  let sectorIdx = 0;
  let showField = true;
  let score = 0;
  let shots = 0;
  let state = "aim"; // aim | flying | won
  let dragging = false;
  let dragPos = { x: 0, y: 0 };
  let simTime = 0;
  let boostAvailable = true;
  let shake = 0;
  let toastTimer = null;

  let probe = { x: 0, y: 0, vx: 0, vy: 0, r: 7 };
  let trail = [];
  let ghostTrail = [];
  let particles = [];
  let collected = [];
  let slingshotUsed = new Set();

  // Ambient background stars for the game canvas
  const bgStars = Array.from({ length: 110 }, (_, i) => ({
    x: ((i * 97.3) % W),
    y: ((i * 53.7) % H),
    r: 0.5 + (i % 3) * 0.55,
    a: 0.25 + (i % 5) * 0.14,
  }));

  function currentSector() {
    return SECTORS[sectorIdx];
  }

  function showToast(text) {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 1500);
  }

  function updateHUD() {
    const sec = currentSector();
    if (sectorNumEl) sectorNumEl.textContent = `${String(sectorIdx + 1).padStart(2, "0")} / ${String(SECTORS.length).padStart(2, "0")}`;
    if (sectorNameEl) sectorNameEl.textContent = sec.name;
    if (tipEl) tipEl.textContent = sec.tip;
    if (shotsEl) shotsEl.textContent = String(shots);
    if (scoreEl) scoreEl.textContent = String(score);
    if (bestEl) bestEl.textContent = String(progress.bestScore || 0);
    if (starsEl) {
      const c = collected.filter(Boolean).length;
      starsEl.textContent = "★ ".repeat(c).trim() + (c < 3 ? " " : "") + "☆ ".repeat(3 - c).trim();
    }
    if (boostHint) boostHint.hidden = !(state === "flying" && boostAvailable);
    renderDots();
  }

  function renderDots() {
    if (!dotsEl) return;
    dotsEl.innerHTML = "";
    SECTORS.forEach((_, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const cleared = progress.cleared[idx] || 0;
      btn.className = `sector-dot${idx === sectorIdx ? " is-current" : ""}${cleared > 0 ? " is-cleared" : ""}`;
      btn.textContent = `${idx + 1}${cleared > 0 ? " " + "★".repeat(cleared) : ""}`;
      btn.addEventListener("click", () => {
        audio.select();
        loadSector(idx);
      });
      dotsEl.appendChild(btn);
    });
  }

  function resetProbe(keepGhost = true) {
    const sec = currentSector();
    if (keepGhost && trail.length > 8) ghostTrail = [...trail];
    probe = { x: sec.launch.x, y: sec.launch.y, vx: 0, vy: 0, r: 7 };
    trail = [];
    collected = sec.stars.map(() => false);
    slingshotUsed = new Set();
    boostAvailable = true;
    state = "aim";
    if (banner) banner.hidden = true;
    updateHUD();
  }

  function loadSector(idx) {
    sectorIdx = (idx + SECTORS.length) % SECTORS.length;
    shots = 0;
    ghostTrail = [];
    particles = [];
    resetProbe(false);
  }

  function spawnBurst(x, y, color, count = 18, speed = 150) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const v = (0.3 + Math.random() * 0.7) * speed;
      particles.push({
        x,
        y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        life: 1,
        color,
        r: 1.5 + Math.random() * 2.5,
      });
    }
  }

  function getObstaclePos(obs, t) {
    if (obs.orbit) {
      const a = obs.orbit.phase + t * obs.orbit.speed;
      return {
        x: obs.orbit.cx + Math.cos(a) * obs.orbit.dist,
        y: obs.orbit.cy + Math.sin(a) * obs.orbit.dist,
        r: obs.r,
      };
    }
    return { x: obs.x, y: obs.y, r: obs.r };
  }

  function computeAccel(x, y, sec) {
    let ax = 0;
    let ay = 0;
    for (const b of sec.bodies) {
      const dx = b.x - x;
      const dy = b.y - y;
      const d2 = dx * dx + dy * dy + 220;
      const d = Math.sqrt(d2);
      const f = (G * b.mass) / d2;
      ax += (dx / d) * f;
      ay += (dy / d) * f;
    }
    return { ax, ay };
  }

  function getLaunchVelocity() {
    const sec = currentSector();
    const dx = sec.launch.x - dragPos.x;
    const dy = sec.launch.y - dragPos.y;
    const maxPull = 145;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(maxPull, dist);
    if (dist < 4) return { vx: 0, vy: 0, power: 0 };
    const scale = (clamped / dist) * 3.15;
    return { vx: dx * scale, vy: dy * scale, power: clamped / maxPull };
  }

  function toGameCoords(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * W,
      y: ((clientY - rect.top) / rect.height) * H,
    };
  }

  function triggerBoost() {
    if (state !== "flying" || !boostAvailable) return;
    const speed = Math.hypot(probe.vx, probe.vy) || 1;
    probe.vx += (probe.vx / speed) * 145;
    probe.vy += (probe.vy / speed) * 145;
    boostAvailable = false;
    audio.boost();
    spawnBurst(probe.x, probe.y, "#6ee7ff", 22, 130);
    showToast("IONEN-IMPULS AKTIVIERT!");
    updateHUD();
  }

  // Pointer controls (mouse + touch)
  canvas.addEventListener("pointerdown", (e) => {
    if (state === "flying") {
      triggerBoost();
      return;
    }
    if (state !== "aim") return;
    const p = toGameCoords(e.clientX, e.clientY);
    const sec = currentSector();
    if (Math.hypot(p.x - sec.launch.x, p.y - sec.launch.y) < 120) {
      dragging = true;
      dragPos = p;
      canvas.setPointerCapture(e.pointerId);
    }
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    dragPos = toGameCoords(e.clientX, e.clientY);
  });

  canvas.addEventListener("pointerup", () => {
    if (!dragging) return;
    dragging = false;
    const { vx, vy, power } = getLaunchVelocity();
    if (power < 0.08) return;
    probe.vx = vx;
    probe.vy = vy;
    shots += 1;
    state = "flying";
    audio.launch();
    spawnBurst(probe.x, probe.y, "#c8ff6b", 14, 95);
    updateHUD();
  });

  window.addEventListener("keydown", (e) => {
    if (e.target.matches("input, textarea")) return;
    if (e.code === "Space" && state === "flying") {
      e.preventDefault();
      triggerBoost();
    } else if (e.key.toLowerCase() === "r") {
      const rect = canvas.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        resetProbe(true);
      }
    }
  });

  document.getElementById("game-prev")?.addEventListener("click", () => {
    audio.select();
    loadSector(sectorIdx - 1);
  });
  document.getElementById("game-next")?.addEventListener("click", () => {
    audio.select();
    loadSector(sectorIdx + 1);
  });
  document.getElementById("game-restart")?.addEventListener("click", () => {
    audio.tick();
    resetProbe(true);
  });
  fieldToggle?.addEventListener("click", () => {
    showField = !showField;
    fieldToggle.setAttribute("aria-pressed", String(showField));
    audio.tick();
  });
  document.getElementById("banner-retry")?.addEventListener("click", () => {
    audio.tick();
    resetProbe(true);
  });
  document.getElementById("banner-next")?.addEventListener("click", () => {
    audio.select();
    loadSector(sectorIdx + 1);
  });

  function handleWin() {
    state = "won";
    const starCount = collected.filter(Boolean).length;
    const shotBonus = Math.max(100, 600 - (shots - 1) * 120);
    const earned = 500 + starCount * 300 + shotBonus;
    score += earned;
    progress.cleared[sectorIdx] = Math.max(progress.cleared[sectorIdx] || 0, starCount);
    if (score > (progress.bestScore || 0)) progress.bestScore = score;
    saveProgress(progress);

    audio.win();
    const sec = currentSector();
    spawnBurst(sec.goal.x, sec.goal.y, "#c8ff6b", 38, 220);
    updateHUD();

    if (banner) {
      banner.hidden = false;
      bannerTag.textContent = sectorIdx === SECTORS.length - 1 ? "ALLE SEKTOREN GEMEISTERT" : "MISSION ERFÜLLT";
      bannerTitle.textContent = `${sec.name} erreicht!`;
      bannerDesc.textContent = `+${earned} Punkte (${starCount}/3 Sterne, ${shots} ${shots === 1 ? "Versuch" : "Versuche"}).`;
      bannerStars.textContent = "★".repeat(starCount) + "☆".repeat(3 - starCount);
      const nextBtn = document.getElementById("banner-next");
      if (nextBtn) nextBtn.textContent = sectorIdx === SECTORS.length - 1 ? "Von vorn spielen ↻" : "Nächster Sektor →";
    }
  }

  function stepPhysics(dt) {
    const sec = currentSector();
    simTime += dt;

    if (state === "flying") {
      const steps = 6;
      const h = dt / steps;
      for (let s = 0; s < steps; s++) {
        const a = computeAccel(probe.x, probe.y, sec);
        probe.vx += a.ax * h;
        probe.vy += a.ay * h;
        probe.x += probe.vx * h;
        probe.y += probe.vy * h;

        // Check gravity body collision & slingshot assist bonus
        for (let bi = 0; bi < sec.bodies.length; bi++) {
          const b = sec.bodies[bi];
          const d = Math.hypot(probe.x - b.x, probe.y - b.y);
          if (d < b.r + probe.r) {
            shake = 10;
            audio.crash();
            spawnBurst(probe.x, probe.y, "#ff6b81", 28, 175);
            showToast(b.kind === "blackhole" ? "VOM EREIGNISHORIZONT VERSCHLUCKT!" : "AUFPRALL! VERSUCHE ES NOCHMAL.");
            resetProbe(true);
            return;
          }
          if (!slingshotUsed.has(bi) && d < b.r * 2.15 && d > b.r * 1.15) {
            slingshotUsed.add(bi);
            score += 150;
            audio.slingshot();
            spawnBurst(probe.x, probe.y, "#ffb255", 10, 90);
            showToast("SLINGSHOT-BONUS +150!");
            updateHUD();
          }
        }

        // Check asteroid obstacles
        for (const obs of sec.obstacles) {
          const p = getObstaclePos(obs, simTime);
          if (Math.hypot(probe.x - p.x, probe.y - p.y) < p.r + probe.r) {
            shake = 8;
            audio.crash();
            spawnBurst(probe.x, probe.y, "#ffb255", 24, 150);
            showToast("ASTEROID GETROFFEN!");
            resetProbe(true);
            return;
          }
        }

        // Check star pickups
        sec.stars.forEach((st, i) => {
          if (!collected[i] && Math.hypot(probe.x - st.x, probe.y - st.y) < 22) {
            collected[i] = true;
            const c = collected.filter(Boolean).length;
            audio.star(c);
            spawnBurst(st.x, st.y, "#ffd36e", 20, 130);
            updateHUD();
          }
        });

        // Check wormhole goal
        if (Math.hypot(probe.x - sec.goal.x, probe.y - sec.goal.y) < sec.goal.r + probe.r * 0.4) {
          handleWin();
          return;
        }
      }

      trail.push({ x: probe.x, y: probe.y });
      if (trail.length > 260) trail.shift();

      // Out of bounds reset
      if (probe.x < -120 || probe.x > W + 120 || probe.y < -120 || probe.y > H + 120) {
        showToast("SONDE VERLOREN IM ALL — NEUSTART");
        resetProbe(true);
      }
    }

    // Update particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.96;
      p.vy *= 0.96;
      p.life -= dt * 1.45;
      if (p.life <= 0) particles.splice(i, 1);
    }

    shake *= 0.88;
  }

  function render() {
    const sec = currentSector();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rw = canvas.clientWidth;
    const rh = canvas.clientHeight;
    if (canvas.width !== Math.floor(rw * dpr) || canvas.height !== Math.floor(rh * dpr)) {
      canvas.width = Math.floor(rw * dpr);
      canvas.height = Math.floor(rh * dpr);
    }

    ctx.setTransform((rw * dpr) / W, 0, 0, (rh * dpr) / H, 0, 0);
    ctx.save();
    if (shake > 0.2) {
      ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
    }

    // Deep space background
    const bg = ctx.createRadialGradient(W * 0.5, H * 0.5, 40, W * 0.5, H * 0.5, W * 0.65);
    bg.addColorStop(0, "#0d1428");
    bg.addColorStop(1, "#03050c");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle stars
    for (const s of bgStars) {
      ctx.fillStyle = `rgba(225, 234, 255, ${s.a})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle tactical grid
    ctx.strokeStyle = "rgba(110, 231, 255, 0.045)";
    ctx.lineWidth = 1;
    for (let x = 100; x < W; x += 100) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 90; y < H; y += 90) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Gravity contour rings
    if (showField) {
      for (const b of sec.bodies) {
        for (let ring = 1; ring <= 3; ring++) {
          ctx.strokeStyle = b.kind === "blackhole" ? `rgba(255, 178, 85, ${0.18 - ring * 0.04})` : `rgba(110, 231, 255, ${0.15 - ring * 0.035})`;
          ctx.lineWidth = 1;
          ctx.setLineDash([4, 8]);
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r * (1.2 + ring * 0.65), 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.setLineDash([]);
    }

    // Ghost trail from previous attempt
    if (ghostTrail.length > 2) {
      ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ghostTrail.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Predictive trajectory while aiming
    if (state === "aim" && dragging) {
      const { vx, vy, power } = getLaunchVelocity();
      if (power > 0.06) {
        let px = sec.launch.x;
        let py = sec.launch.y;
        let pvx = vx;
        let pvy = vy;
        ctx.strokeStyle = "rgba(200, 255, 107, 0.68)";
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 7]);
        ctx.beginPath();
        ctx.moveTo(px, py);
        for (let i = 0; i < 95; i++) {
          const dt = 0.025;
          const a = computeAccel(px, py, sec);
          pvx += a.ax * dt;
          pvy += a.ay * dt;
          px += pvx * dt;
          py += pvy * dt;
          ctx.lineTo(px, py);
          if (sec.bodies.some((b) => Math.hypot(px - b.x, py - b.y) < b.r + 4)) break;
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // Slingshot band
        ctx.strokeStyle = "rgba(200, 255, 107, 0.48)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sec.launch.x, sec.launch.y);
        ctx.lineTo(dragPos.x, dragPos.y);
        ctx.stroke();
      }
    }

    // Draw wormhole goal portal
    const pulse = 1 + Math.sin(simTime * 4.5) * 0.08;
    const goalGlow = ctx.createRadialGradient(sec.goal.x, sec.goal.y, 4, sec.goal.x, sec.goal.y, sec.goal.r * 2.1);
    goalGlow.addColorStop(0, "rgba(200, 255, 107, 0.85)");
    goalGlow.addColorStop(0.5, "rgba(110, 231, 255, 0.35)");
    goalGlow.addColorStop(1, "rgba(110, 231, 255, 0)");
    ctx.fillStyle = goalGlow;
    ctx.beginPath();
    ctx.arc(sec.goal.x, sec.goal.y, sec.goal.r * 2.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#c8ff6b";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(sec.goal.x, sec.goal.y, sec.goal.r * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "#6ee7ff";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(sec.goal.x, sec.goal.y, sec.goal.r * 0.58, simTime * 2, simTime * 2 + Math.PI * 1.4);
    ctx.stroke();

    // Draw collectible energy stars
    sec.stars.forEach((st, i) => {
      if (collected[i]) return;
      ctx.save();
      ctx.translate(st.x, st.y);
      ctx.rotate(simTime * 1.6 + i);
      const sg = ctx.createRadialGradient(0, 0, 2, 0, 0, 20);
      sg.addColorStop(0, "rgba(255, 224, 120, 0.9)");
      sg.addColorStop(1, "rgba(255, 178, 85, 0)");
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(0, 0, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffe28a";
      ctx.beginPath();
      for (let p = 0; p < 8; p++) {
        const a = (p * Math.PI) / 4;
        const rr = p % 2 === 0 ? 10 : 4.2;
        if (p === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
        else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });

    // Draw gravity bodies
    for (const b of sec.bodies) {
      const glow = ctx.createRadialGradient(b.x, b.y, b.r * 0.4, b.x, b.y, b.r * 2.2);
      glow.addColorStop(0, `${b.color}66`);
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r * 2.2, 0, Math.PI * 2);
      ctx.fill();

      if (b.kind === "blackhole") {
        ctx.strokeStyle = "#ffb255";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r + 3, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "#000000";
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const sph = ctx.createRadialGradient(b.x - b.r * 0.3, b.y - b.r * 0.3, 4, b.x, b.y, b.r);
        sph.addColorStop(0, "#ffffff");
        sph.addColorStop(0.4, b.color);
        sph.addColorStop(1, "#0a1120");
        ctx.fillStyle = sph;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Draw obstacles
    for (const obs of sec.obstacles) {
      const p = getObstaclePos(obs, simTime);
      ctx.fillStyle = "#394158";
      ctx.strokeStyle = "#ff8c66";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Active ion exhaust trail
    if (trail.length > 1) {
      for (let i = 1; i < trail.length; i++) {
        const a = i / trail.length;
        ctx.strokeStyle = `rgba(110, 231, 255, ${a * 0.85})`;
        ctx.lineWidth = 1 + a * 3;
        ctx.beginPath();
        ctx.moveTo(trail[i - 1].x, trail[i - 1].y);
        ctx.lineTo(trail[i].x, trail[i].y);
        ctx.stroke();
      }
    }

    // Launch anchor ring when aiming
    if (state === "aim") {
      const ringR = 20 + Math.sin(simTime * 3.5) * 3;
      ctx.strokeStyle = "rgba(200, 255, 107, 0.52)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(sec.launch.x, sec.launch.y, ringR, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Draw probe
    ctx.fillStyle = "#c8ff6b";
    ctx.shadowColor = "#c8ff6b";
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(probe.x, probe.y, probe.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Draw particles
    for (const p of particles) {
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.restore();
  }

  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.033, (now - last) / 1000);
    last = now;
    stepPhysics(dt);
    render();
    requestAnimationFrame(loop);
  }

  loadSector(0);
  requestAnimationFrame(loop);
}
