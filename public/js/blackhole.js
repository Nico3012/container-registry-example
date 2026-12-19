import { audio } from "./audio.js";

const fmt = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 1 });

function formatMass(m) {
  if (m >= 1e9) return `${fmt.format(m / 1e9)} Mrd. M☉`;
  if (m >= 1e6) return `${fmt.format(m / 1e6)} Mio. M☉`;
  if (m >= 1e3) return `${fmt.format(m / 1e3)} Tsd. M☉`;
  return `${fmt.format(m)} M☉`;
}

function formatKm(km) {
  if (km >= 1e9) return `${fmt.format(km / 1e9)} Mrd. km`;
  if (km >= 1e6) return `${fmt.format(km / 1e6)} Mio. km`;
  if (km >= 1e3) return `${fmt.format(km / 1e3)} Tsd. km`;
  return `${fmt.format(km)} km`;
}

function describeComparison(rsKm) {
  if (rsKm < 15) return "So groß wie eine Kleinstadt";
  if (rsKm < 150) return "So groß wie eine Metropole";
  if (rsKm < 6371) return "Kleiner als die Erde";
  if (rsKm < 696340) return "Größer als die Erde";
  if (rsKm < 1.5e8) return `${fmt.format(rsKm / 696340)}× Sonnenradius`;
  if (rsKm < 4.5e9) return `${fmt.format(rsKm / 1.496e8)}× Erdbahn-Radius`;
  return `${fmt.format(rsKm / 4.5e9)}× weiter als Neptun!`;
}

function classifyHole(m) {
  if (m < 100) return "STELLARES SCHWARZES LOCH";
  if (m < 1e5) return "MITTLERE MASSE";
  if (m >= 3e6 && m <= 6e6) return "SAGITTARIUS A*";
  if (m >= 5e9 && m <= 8e9) return "MESSIER 87*";
  if (m > 4e10) return "ULTRAMASSIV · TON 618";
  return "SUPERMASSIVER RIESE";
}

export function initBlackHoleLab() {
  const canvas = document.getElementById("bh-canvas");
  const massSlider = document.getElementById("mass-slider");
  const distSlider = document.getElementById("orbit-dist-slider");
  if (!canvas || !massSlider || !distSlider) return;

  const ctx = canvas.getContext("2d");
  const tabBtns = [...document.querySelectorAll("[data-bh-mode]")];
  const presetBtns = [...document.querySelectorAll("[data-mass]")];
  const clockEarth = document.getElementById("clock-earth");
  const clockNear = document.getElementById("clock-near");
  const clockNearVal = document.getElementById("clock-near-val");

  let mode = "lensing";
  let massExp = Number(massSlider.value);
  let rOverRs = Number(distSlider.value);
  let earthAngle = 0;
  let nearAngle = 0;

  // Deterministic background starfield for gravitational lensing distortion
  const stars = Array.from({ length: 170 }, (_, i) => ({
    x: ((i * 73.13) % 1000) / 1000,
    y: ((i * 41.77) % 1000) / 1000,
    r: 0.7 + (i % 4) * 0.45,
    a: 0.35 + (i % 5) * 0.13,
  }));

  function updateMetrics() {
    const mass = 10 ** massExp;
    const rs = mass * 2.953;
    const photon = rs * 1.5;
    const factor = Math.sqrt(Math.max(0.01, 1 - 1 / rOverRs));

    document.getElementById("mass-value").textContent = formatMass(mass);
    document.getElementById("radius-value").textContent = formatKm(rs);
    document.getElementById("photon-value").textContent = formatKm(photon);
    document.getElementById("hole-kind").textContent = classifyHole(mass);
    document.getElementById("bh-comparison").textContent = describeComparison(rs);
    document.getElementById("orbit-dist-value").innerHTML = `${rOverRs.toFixed(2).replace(".", ",")} r<sub>s</sub>`;
    if (clockNearVal) clockNearVal.textContent = `${factor.toFixed(2).replace(".", ",")}×`;

    presetBtns.forEach((b) =>
      b.classList.toggle("is-active", Math.abs(Number(b.dataset.mass) - massExp) < 0.08)
    );
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      mode = btn.dataset.bhMode;
      audio.select();
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
    });
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      massExp = Number(btn.dataset.mass);
      massSlider.value = String(massExp);
      audio.select();
      updateMetrics();
    });
  });

  massSlider.addEventListener("input", () => {
    massExp = Number(massSlider.value);
    updateMetrics();
  });

  distSlider.addEventListener("input", () => {
    rOverRs = Number(distSlider.value);
    updateMetrics();
  });

  let last = performance.now();
  function render(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const t = now * 0.001;

    // Update ticking relativistic clocks
    const factor = Math.sqrt(Math.max(0.01, 1 - 1 / rOverRs));
    earthAngle += dt * 70;
    nearAngle += dt * 70 * factor;
    if (clockEarth) clockEarth.style.transform = `translateX(-50%) rotate(${earthAngle}deg)`;
    if (clockNear) clockNear.style.transform = `translateX(-50%) rotate(${nearAngle}deg)`;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#020308";
    ctx.fillRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;
    const rsPx = 22 + (massExp / 10.82) * Math.min(w, h) * 0.16;

    if (mode === "lensing") {
      // Lensed starfield pushed outward around the Einstein radius
      for (const s of stars) {
        const sx = s.x * w;
        const sy = s.y * h;
        const dx = sx - cx;
        const dy = sy - cy;
        const dist = Math.hypot(dx, dy);
        if (dist < rsPx * 0.9) continue;
        const deflect = (rsPx * rsPx * 1.45) / (dist + 12);
        const lx = cx + (dx / dist) * (dist + deflect);
        const ly = cy + (dy / dist) * (dist + deflect);
        ctx.fillStyle = `rgba(220, 232, 255, ${s.a})`;
        ctx.beginPath();
        ctx.arc(lx, ly, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Outer gravitational halo
      const halo = ctx.createRadialGradient(cx, cy, rsPx * 0.9, cx, cy, rsPx * 3.4);
      halo.addColorStop(0, "rgba(255, 190, 95, 0.5)");
      halo.addColorStop(0.28, "rgba(220, 110, 60, 0.24)");
      halo.addColorStop(0.6, "rgba(130, 80, 220, 0.1)");
      halo.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, rsPx * 3.4, 0, Math.PI * 2);
      ctx.fill();

      // Rear warped photon arch (light bent over top & bottom)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.14);
      ctx.strokeStyle = "rgba(255, 210, 130, 0.65)";
      ctx.lineWidth = Math.max(2, rsPx * 0.12);
      ctx.beginPath();
      ctx.ellipse(0, 0, rsPx * 1.52, rsPx * 1.24, 0, Math.PI * 0.95, Math.PI * 2.05);
      ctx.stroke();

      // Swirling accretion disk particles
      for (let i = 0; i < 64; i++) {
        const a = (i / 64) * Math.PI * 2 + t * (1.2 - (i % 4) * 0.18);
        const rx = rsPx * (1.6 + (i % 7) * 0.22);
        const ry = rx * 0.24;
        const x = Math.cos(a) * rx;
        const y = Math.sin(a) * ry;
        const front = Math.sin(a) > 0;
        if (!front) continue;
        const bright = 0.6 + 0.4 * Math.cos(a);
        ctx.fillStyle = `rgba(255, ${145 + Math.round(bright * 90)}, ${70 + Math.round(bright * 110)}, ${0.35 + bright * 0.45})`;
        ctx.beginPath();
        ctx.arc(x, y, 2 + (i % 3) * 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Event horizon shadow
      ctx.fillStyle = "#000000";
      ctx.beginPath();
      ctx.arc(cx, cy, rsPx, 0, Math.PI * 2);
      ctx.fill();

      // Crisp bright photon sphere edge
      ctx.strokeStyle = "rgba(255, 224, 150, 0.9)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, rsPx * 1.03, 0, Math.PI * 2);
      ctx.stroke();

      // Probe orbit indicator matching slider
      const probeR = rsPx * (1 + (rOverRs - 1) * 0.34);
      ctx.strokeStyle = "rgba(110, 231, 255, 0.35)";
      ctx.setLineDash([4, 6]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, probeR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      const px = cx + Math.cos(t * 0.9 * factor) * probeR;
      const py = cy + Math.sin(t * 0.9 * factor) * probeR;
      ctx.fillStyle = "#6ee7ff";
      ctx.beginPath();
      ctx.arc(px, py, 4.5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // 3D-projected Spacetime Curvature Gravity Well Grid
      const cols = 22;
      const rows = 22;
      const size = Math.min(w, h) * 0.86;
      const depth = 65 + (massExp / 10.82) * 185;

      const project = (gx, gz) => {
        const d = Math.hypot(gx, gz);
        const well = -depth / (d * 0.032 + 0.55);
        const sx = cx + gx * 1.02;
        const sy = cy - 35 + gz * 0.48 - well * 0.65;
        return [sx, sy];
      };

      ctx.lineWidth = 1.1;
      for (let r = 0; r <= rows; r++) {
        ctx.beginPath();
        for (let c = 0; c <= cols; c++) {
          const gx = (c / cols - 0.5) * size;
          const gz = (r / rows - 0.5) * size;
          const [sx, sy] = project(gx, gz);
          if (c === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = "rgba(110, 231, 255, 0.34)";
        ctx.stroke();
      }
      for (let c = 0; c <= cols; c++) {
        ctx.beginPath();
        for (let r = 0; r <= rows; r++) {
          const gx = (c / cols - 0.5) * size;
          const gz = (r / rows - 0.5) * size;
          const [sx, sy] = project(gx, gz);
          if (r === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = "rgba(159, 133, 255, 0.3)";
        ctx.stroke();
      }

      // Singularity core suspended in well
      const coreGlow = ctx.createRadialGradient(cx, cy - 10, 6, cx, cy - 10, rsPx * 1.4);
      coreGlow.addColorStop(0, "rgba(255, 178, 85, 0.9)");
      coreGlow.addColorStop(1, "rgba(255, 178, 85, 0)");
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(cx, cy - 10, rsPx * 1.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#000000";
      ctx.strokeStyle = "#ffb255";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy - 10, Math.max(12, rsPx * 0.55), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    requestAnimationFrame(render);
  }

  updateMetrics();
  requestAnimationFrame(render);
}
