import { audio } from "./audio.js";

const PLANETS = [
  {
    key: "mercury", name: "Merkur", type: "Gesteinsplanet", color: "#b5b0a8", r: 4, orbit: 0.14, period: 0.241, angle: 0.4,
    dist: "0,39 AE", lightTime: "3,2 min", moons: "0", temp: "−173 bis +427 °C",
    fact: "Der sonnennächste Planet rast mit über 47 km/s um die Sonne — ein Merkurjahr dauert nur 88 Erdentage.",
  },
  {
    key: "venus", name: "Venus", type: "Gesteinsplanet", color: "#f0c98d", r: 6.5, orbit: 0.21, period: 0.615, angle: 2.1,
    dist: "0,72 AE", lightTime: "6,0 min", moons: "0", temp: "Ø +464 °C",
    fact: "Trotz größerer Entfernung als Merkur ist Venus durch ihren extremen Treibhauseffekt der heißeste Planet des Systems.",
  },
  {
    key: "earth", name: "Erde", type: "Gesteinsplanet", color: "#4ea8ff", r: 7, orbit: 0.30, period: 1.0, angle: 3.7,
    dist: "1,00 AE", lightTime: "8,3 min", moons: "1", temp: "Ø +15 °C",
    fact: "Die einzige bekannte Welt mit flüssigem Oberflächenwasser, Plattentektonik und einer lebendigen Biosphäre.",
  },
  {
    key: "mars", name: "Mars", type: "Gesteinsplanet", color: "#ff7d57", r: 5.2, orbit: 0.39, period: 1.881, angle: 5.1,
    dist: "1,52 AE", lightTime: "12,7 min", moons: "2", temp: "Ø −63 °C",
    fact: "Beheimatet den gigantischen Vulkan Olympus Mons (22 km hoch) — fast dreimal höher als der Mount Everest.",
  },
  {
    key: "jupiter", name: "Jupiter", type: "Gasriese", color: "#e3a670", r: 14, orbit: 0.56, period: 11.86, angle: 1.0,
    dist: "5,20 AE", lightTime: "43,2 min", moons: "95", temp: "Ø −110 °C",
    fact: "Der größte Planet des Sonnensystems. Sein Großer Roter Fleck ist ein Sturm, der größer ist als die gesamte Erde.",
  },
  {
    key: "saturn", name: "Saturn", type: "Gasriese", color: "#f2d694", r: 12, orbit: 0.71, period: 29.46, angle: 4.3, rings: true,
    dist: "9,58 AE", lightTime: "79,7 min", moons: "146", temp: "Ø −140 °C",
    fact: "Sein Ringsystem erstreckt sich über 282.000 km — ist dabei aber oft nur wenige Dutzend Meter dick.",
  },
  {
    key: "uranus", name: "Uranus", type: "Eisriese", color: "#80e5f2", r: 9, orbit: 0.84, period: 84.01, angle: 2.8,
    dist: "19,2 AE", lightTime: "2,7 Std.", moons: "28", temp: "Ø −195 °C",
    fact: "Er rollt praktisch auf der Seite um die Sonne: Seine Rotationsachse ist um extreme 97,8° geneigt.",
  },
  {
    key: "neptune", name: "Neptun", type: "Eisriese", color: "#5880ff", r: 8.6, orbit: 0.96, period: 164.8, angle: 0.1,
    dist: "30,1 AE", lightTime: "4,2 Std.", moons: "16", temp: "Ø −200 °C",
    fact: "Der windigste Planet: Überschallstürme erreichen hier Geschwindigkeiten von über 2.100 km/h.",
  },
];

export function initOrrery() {
  const canvas = document.getElementById("orrery-canvas");
  const chipsEl = document.getElementById("orrery-chips");
  const tiltInput = document.getElementById("orrery-tilt");
  const habCheck = document.getElementById("orrery-habitable");
  const lblCheck = document.getElementById("orrery-labels");
  const dateEl = document.getElementById("orrery-date");
  if (!canvas || !chipsEl) return;

  const ctx = canvas.getContext("2d");
  const speedBtns = [...document.querySelectorAll("[data-speed]")];

  let speed = 1;
  let tilt = Number(tiltInput?.value || 0.56);
  let simDays = 0;
  let selected = PLANETS[2]; // Earth
  let screenPositions = [];

  // Asteroid belt points between Mars and Jupiter
  const asteroids = Array.from({ length: 160 }, (_, i) => ({
    a: (i / 160) * Math.PI * 2 + Math.random() * 0.12,
    r: 0.445 + Math.random() * 0.068,
    s: 0.6 + Math.random() * 1.1,
    sp: 0.25 + Math.random() * 0.25,
  }));

  function renderInspector(p) {
    selected = p;
    document.getElementById("orrery-swatch").style.background = p.color;
    document.getElementById("orrery-name").textContent = p.name;
    document.getElementById("orrery-type").textContent = p.type;
    document.getElementById("orrery-fact").textContent = p.fact;
    document.getElementById("orrery-stats").innerHTML = `
      <div class="inspector-stat"><span>ABSTAND</span><strong>${p.dist}</strong></div>
      <div class="inspector-stat"><span>LICHTZEIT</span><strong>${p.lightTime}</strong></div>
      <div class="inspector-stat"><span>MONDE</span><strong>${p.moons}</strong></div>
      <div class="inspector-stat"><span>TEMPERATUR</span><strong>${p.temp}</strong></div>
    `;
    chipsEl.querySelectorAll("button").forEach((b) =>
      b.classList.toggle("is-active", b.dataset.key === p.key)
    );
  }

  PLANETS.forEach((p) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.dataset.key = p.key;
    btn.textContent = p.name;
    btn.addEventListener("click", () => {
      audio.select();
      renderInspector(p);
    });
    chipsEl.appendChild(btn);
  });

  speedBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      speed = Number(btn.dataset.speed);
      audio.tick();
      speedBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
    });
  });

  tiltInput?.addEventListener("input", () => {
    tilt = Number(tiltInput.value);
  });

  // Click any planet on the canvas to inspect it
  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    let closest = null;
    let bestD = 26;
    for (const sp of screenPositions) {
      const d = Math.hypot(mx - sp.x, my - sp.y);
      if (d < bestD) {
        bestD = d;
        closest = sp.planet;
      }
    }
    if (closest) {
      audio.select();
      renderInspector(closest);
    }
  });

  let last = performance.now();
  function render(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    simDays += dt * 48 * speed; // 1x ~ 48 Earth days per second

    const year = Math.floor(2026 + simDays / 365.25);
    if (dateEl) dateEl.textContent = `JAHR · ${year}`;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2 + 8;
    const maxR = Math.min(w * 0.45, (h * 0.43) / tilt);

    // Habitable Zone band
    if (habCheck?.checked) {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(cx, cy, maxR * 0.345, maxR * 0.345 * tilt, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(110, 255, 165, 0.14)";
      ctx.lineWidth = maxR * 0.085;
      ctx.stroke();
      ctx.restore();
    }

    // Orbit ellipses
    for (const p of PLANETS) {
      const rx = maxR * p.orbit;
      const ry = rx * tilt;
      ctx.strokeStyle = p === selected ? "rgba(200, 255, 107, 0.48)" : "rgba(255, 255, 255, 0.095)";
      ctx.lineWidth = p === selected ? 1.4 : 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Asteroid belt
    ctx.fillStyle = "rgba(180, 192, 220, 0.35)";
    for (const a of asteroids) {
      const ang = a.a + (simDays / 1600) * a.sp;
      const rx = maxR * a.r;
      const x = cx + Math.cos(ang) * rx;
      const y = cy + Math.sin(ang) * rx * tilt;
      ctx.fillRect(x, y, a.s, a.s);
    }

    // Elliptical Halley's comet
    const cometA = (simDays / 4200) * Math.PI * 2;
    const crx = maxR * 0.62;
    const cry = crx * 0.32 * tilt;
    const comX = cx + Math.cos(cometA) * crx + maxR * 0.28;
    const comY = cy + Math.sin(cometA) * cry;
    const dxSun = comX - cx;
    const dySun = comY - cy;
    const dSun = Math.hypot(dxSun, dySun) || 1;
    const tailLen = 34;
    const grad = ctx.createLinearGradient(comX, comY, comX + (dxSun / dSun) * tailLen, comY + (dySun / dSun) * tailLen);
    grad.addColorStop(0, "rgba(155, 232, 255, 0.78)");
    grad.addColorStop(1, "rgba(155, 232, 255, 0)");
    ctx.strokeStyle = grad;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(comX, comY);
    ctx.lineTo(comX + (dxSun / dSun) * tailLen, comY + (dySun / dSun) * tailLen);
    ctx.stroke();
    ctx.fillStyle = "#d9f6ff";
    ctx.beginPath();
    ctx.arc(comX, comY, 2.2, 0, Math.PI * 2);
    ctx.fill();

    // Sun glow
    const sunGlow = ctx.createRadialGradient(cx, cy, 4, cx, cy, 42);
    sunGlow.addColorStop(0, "#fff8d6");
    sunGlow.addColorStop(0.32, "rgba(255, 190, 75, 0.85)");
    sunGlow.addColorStop(1, "rgba(255, 120, 30, 0)");
    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(cx, cy, 42, 0, Math.PI * 2);
    ctx.fill();

    // Depth-sorted planets
    const drawList = PLANETS.map((p) => {
      const ang = p.angle + (simDays / (365.25 * p.period)) * Math.PI * 2;
      const rx = maxR * p.orbit;
      const x = cx + Math.cos(ang) * rx;
      const y = cy + Math.sin(ang) * rx * tilt;
      return { planet: p, x, y, depth: Math.sin(ang) };
    }).sort((a, b) => a.depth - b.depth);

    screenPositions = drawList;

    for (const item of drawList) {
      const { planet: p, x, y } = item;

      if (p.rings) {
        ctx.strokeStyle = "rgba(242, 214, 148, 0.55)";
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.ellipse(x, y, p.r * 2.0, p.r * 0.65, -0.25, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (p === selected) {
        ctx.strokeStyle = "#c8ff6b";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(x, y, p.r + 7, 0, Math.PI * 2);
        ctx.stroke();
      }

      const sph = ctx.createRadialGradient(x - p.r * 0.3, y - p.r * 0.3, 1, x, y, p.r);
      sph.addColorStop(0, "#ffffff");
      sph.addColorStop(0.35, p.color);
      sph.addColorStop(1, "#0b1120");
      ctx.fillStyle = sph;
      ctx.beginPath();
      ctx.arc(x, y, p.r, 0, Math.PI * 2);
      ctx.fill();

      if (lblCheck?.checked) {
        ctx.fillStyle = p === selected ? "#c8ff6b" : "rgba(220, 228, 245, 0.72)";
        ctx.font = '10px ui-monospace, Consolas, monospace';
        ctx.textAlign = "center";
        ctx.fillText(p.name, x, y + p.r + 14);
      }
    }

    requestAnimationFrame(render);
  }

  renderInspector(selected);
  requestAnimationFrame(render);
}
