import { audio } from "./audio.js";

const SCALE_OBJECTS = [
  { exp: -15.0, name: "Proton", cat: "QUANTENWELT", size: "~1,7 × 10⁻¹⁵ m", desc: "Der Baustein jedes Atomkerns — im Inneren tobt ein Sturm aus Quarks und Gluonen.", color: "#ff7ab6", kind: "proton" },
  { exp: -10.0, name: "Wasserstoffatom", cat: "ATOM", size: "~1,1 × 10⁻¹⁰ m", desc: "Das häufigste Element des Kosmos. Wäre der Kern ein Tennisball, kreiste das Elektron kilometerweit entfernt.", color: "#7ce7ff", kind: "atom" },
  { exp: -8.7, name: "DNS-Doppelhelix", cat: "MOLEKÜL", size: "~2 nm Breite", desc: "Der Bauplan des irdischen Lebens — gefaltet in jedem Zellkern aus Atomen, die in sterbenden Sternen entstanden.", color: "#c8ff6b", kind: "dna" },
  { exp: -5.0, name: "Rotes Blutkörperchen", cat: "BIOLOGIE", size: "~8 µm", desc: "Etwa 25 Billionen davon transportieren gerade Sauerstoff durch deinen Körper.", color: "#ff6b81", kind: "cell" },
  { exp: 0.25, name: "Mensch", cat: "ALLTAG", size: "~1,75 m", desc: "Exakt zwischen dem Quantenraum und dem beobachtbaren Universum — ein Bewusstsein, das die Sterne betrachtet.", color: "#f3f1ea", kind: "human" },
  { exp: 3.95, name: "Mount Everest", cat: "GEOLOGIE", size: "8.849 m Höhe", desc: "Der höchste Berg über dem Meeresspiegel — und trotzdem nur ein winziger Kratzer auf der Erdkruste.", color: "#9eb4d4", kind: "mountain" },
  { exp: 7.1, name: "Erde", cat: "PLANET", size: "12.742 km Durchmesser", desc: "Unsere Heimatwelt: eine winzige blaue Oase in einem gigantischen Ozean aus Vakuum und Strahlung.", color: "#4ea8ff", kind: "earth" },
  { exp: 8.15, name: "Jupiter", cat: "GASRIESE", size: "139.820 km Durchmesser", desc: "Über 1.300 Erden würden in ihn hineinpassen. Seine Schwerkraft schützt das innere Sonnensystem.", color: "#e5a973", kind: "jupiter" },
  { exp: 9.14, name: "Sonne", cat: "STERN", size: "1,39 Mio. km Durchmesser", desc: "99,86 % der gesamten Masse unseres Sonnensystems vereint in einem gigantischen Fusionsreaktor.", color: "#ffb255", kind: "sun" },
  { exp: 11.47, name: "Erdbahn (1 AE)", cat: "BAHN", size: "299 Mio. km Durchmesser", desc: "Das Licht der Sonne braucht 8 Minuten und 20 Sekunden, um diese Distanz bis zu uns zu überbrücken.", color: "#6ee7ff", kind: "orbit" },
  { exp: 12.95, name: "Sonnensystem (Neptun)", cat: "SYSTEM", size: "~9 Mrd. km Durchmesser", desc: "Bis zur Neptunbahn ist das Sonnenlicht über 4 Stunden unterwegs — und dahinter beginnt erst der Kuipergürtel.", color: "#8ba6ff", kind: "system" },
  { exp: 16.0, name: "Oortsche Wolke", cat: "GRENZRAUM", size: "~10¹⁶ m Radius", desc: "Eine gewaltige Schale aus Billionen Eiskörpern — die eigentliche Heimat langperiodischer Kometen.", color: "#9f85ff", kind: "cloud" },
  { exp: 16.6, name: "Abstand zu Proxima Centauri", cat: "INTERSTELLAR", size: "4,24 Lichtjahre", desc: "Unser allernächster Nachbarstern. Mit der schnellsten heutigen Raumsonde bräuchten wir über 70.000 Jahre.", color: "#ffd89b", kind: "stars" },
  { exp: 21.0, name: "Milchstraße", cat: "GALAXIE", size: "~105.000 Lichtjahre", desc: "Eine rotierende Spirale aus 100–400 Milliarden Sternen. Unser Sonnensystem braucht 230 Mio. Jahre für eine Runde.", color: "#b6a2ff", kind: "galaxy" },
  { exp: 22.95, name: "Lokale Gruppe", cat: "GALAXIENHAUFEN", size: "~10 Mio. Lichtjahre", desc: "Milchstraße, Andromeda und über 80 Zwerggalaxien, durch ihre gegenseitige Schwerkraft aneinander gebunden.", color: "#76d4ff", kind: "cluster" },
  { exp: 24.7, name: "Laniakea-Superhaufen", cat: "SUPERSTRUKTUR", size: "~520 Mio. Lichtjahre", desc: "Unsere kosmische Heimatstraße: ein Netzwerk aus 100.000 Galaxien, die alle zum Großen Attraktor strömen.", color: "#d58bff", kind: "web" },
  { exp: 26.94, name: "Beobachtbares Universum", cat: "KOSMOS", size: "~93 Mrd. Lichtjahre", desc: "Alles, was uns seit dem Urknall mit Lichtgeschwindigkeit erreichen konnte. Was dahinter liegt, bleibt uns verborgen.", color: "#c8ff6b", kind: "universe" },
];

function formatLightTime(expMeters) {
  const meters = Math.pow(10, expMeters);
  const seconds = meters / 299792458;
  if (seconds < 1e-18) return `${(seconds * 1e24).toFixed(1).replace(".", ",")} Yoktosekunden`;
  if (seconds < 1e-9) return `${(seconds * 1e12).toFixed(1).replace(".", ",")} Pikosekunden`;
  if (seconds < 1e-3) return `${(seconds * 1e6).toFixed(1).replace(".", ",")} Mikrosekunden`;
  if (seconds < 60) return `${seconds.toFixed(seconds < 1 ? 2 : 1).replace(".", ",")} Sekunden`;
  if (seconds < 3600) return `${(seconds / 60).toFixed(1).replace(".", ",")} Minuten`;
  if (seconds < 86400) return `${(seconds / 3600).toFixed(1).replace(".", ",")} Stunden`;
  if (seconds < 31557600) return `${(seconds / 86400).toFixed(1).replace(".", ",")} Tage`;
  const years = seconds / 31557600;
  if (years < 1e6) return `${Math.round(years).toLocaleString("de-DE")} Lichtjahre`;
  if (years < 1e9) return `${(years / 1e6).toFixed(1).replace(".", ",")} Mio. Lichtjahre`;
  return `${(years / 1e9).toFixed(1).replace(".", ",")} Mrd. Lichtjahre`;
}

function findClosest(exp) {
  let best = SCALE_OBJECTS[0];
  let minDiff = Math.abs(exp - best.exp);
  for (const obj of SCALE_OBJECTS) {
    const d = Math.abs(exp - obj.exp);
    if (d < minDiff) {
      minDiff = d;
      best = obj;
    }
  }
  return best;
}

export function initScaleExplorer() {
  const canvas = document.getElementById("scale-canvas");
  const slider = document.getElementById("scale-slider");
  if (!canvas || !slider) return;
  const ctx = canvas.getContext("2d");

  const expBadge = document.getElementById("scale-exponent");
  const catBadge = document.getElementById("scale-category");
  const lightEl = document.getElementById("scale-light-time");
  const nameEl = document.getElementById("scale-name");
  const sizeEl = document.getElementById("scale-size");
  const descEl = document.getElementById("scale-description");
  const orderLabel = document.getElementById("scale-order-label");
  const presetBtns = [...document.querySelectorAll("[data-scale]")];

  let targetExp = Number(slider.value);
  let smoothExp = targetExp;
  let lastClosest = null;

  function syncUI(exp) {
    const obj = findClosest(exp);
    const superscript = Math.round(exp).toString();
    if (expBadge) expBadge.textContent = `10^${exp.toFixed(1).replace(".", ",")} m`;
    if (orderLabel) orderLabel.textContent = `10^${superscript} m`;
    if (lightEl) lightEl.textContent = `Lichtzeit: ${formatLightTime(exp)}`;

    if (obj !== lastClosest) {
      lastClosest = obj;
      if (catBadge) catBadge.textContent = obj.cat;
      if (nameEl) nameEl.textContent = obj.name;
      if (sizeEl) sizeEl.textContent = obj.size;
      if (descEl) descEl.textContent = obj.desc;
      presetBtns.forEach((b) =>
        b.classList.toggle("is-active", Math.abs(Number(b.dataset.scale) - obj.exp) < 0.15)
      );
    }
  }

  slider.addEventListener("input", () => {
    targetExp = Number(slider.value);
    syncUI(targetExp);
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      targetExp = Number(btn.dataset.scale);
      slider.value = String(targetExp);
      audio.select();
      syncUI(targetExp);
    });
  });

  // Wheel zoom inside scale canvas
  canvas.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      targetExp = Math.max(-15, Math.min(26.95, targetExp + e.deltaY * 0.008));
      slider.value = String(targetExp);
      syncUI(targetExp);
    },
    { passive: false }
  );

  function drawObject(obj, cx, cy, r, t) {
    ctx.save();
    ctx.translate(cx, cy);

    const glow = ctx.createRadialGradient(0, 0, r * 0.2, 0, 0, r * 2.2);
    glow.addColorStop(0, `${obj.color}55`);
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, r * 2.2, 0, Math.PI * 2);
    ctx.fill();

    if (obj.kind === "galaxy") {
      for (let arm = 0; arm < 4; arm++) {
        const base = (arm * Math.PI) / 2 + t * 0.22;
        for (let i = 0; i < 65; i++) {
          const k = i / 65;
          const dist = k * r * 1.4;
          const a = base + k * 3.8 + Math.sin(i * 1.7) * 0.16;
          ctx.fillStyle = i % 3 === 0 ? "#c8ff6b" : obj.color;
          ctx.globalAlpha = (1 - k) * 0.85;
          ctx.beginPath();
          ctx.arc(Math.cos(a) * dist, Math.sin(a) * dist * 0.52, 1.1 + (1 - k) * 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#fff5d6";
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (obj.kind === "dna") {
      ctx.lineWidth = 2.2;
      for (let i = -8; i <= 8; i++) {
        const x = i * (r * 0.14);
        const y1 = Math.sin(i * 0.65 + t * 2) * r * 0.42;
        const y2 = -y1;
        ctx.strokeStyle = "rgba(110, 231, 255, 0.35)";
        ctx.beginPath();
        ctx.moveTo(x, y1);
        ctx.lineTo(x, y2);
        ctx.stroke();
        ctx.fillStyle = "#c8ff6b";
        ctx.beginPath();
        ctx.arc(x, y1, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#6ee7ff";
        ctx.beginPath();
        ctx.arc(x, y2, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (obj.kind === "atom") {
      ctx.fillStyle = obj.color;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.16, 0, Math.PI * 2);
      ctx.fill();
      for (let i = 0; i < 3; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 3 + t * 0.25);
        ctx.strokeStyle = `${obj.color}88`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 1.1, r * 0.36, 0, 0, Math.PI * 2);
        ctx.stroke();
        const a = t * (1.8 + i * 0.4) + i;
        ctx.fillStyle = "#c8ff6b";
        ctx.beginPath();
        ctx.arc(Math.cos(a) * r * 1.1, Math.sin(a) * r * 0.36, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    } else if (obj.kind === "web" || obj.kind === "cluster" || obj.kind === "universe") {
      const nodes = [];
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2 + Math.sin(i * 4.1) * 0.3;
        const d = r * (0.28 + ((i * 37) % 100) / 130);
        nodes.push({ x: Math.cos(a + t * 0.04) * d, y: Math.sin(a + t * 0.04) * d });
      }
      ctx.strokeStyle = `${obj.color}44`;
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const j = (i + 3) % nodes.length;
        ctx.beginPath();
        ctx.moveTo(nodes[i].x, nodes[i].y);
        ctx.lineTo(nodes[j].x, nodes[j].y);
        ctx.stroke();
      }
      for (const n of nodes) {
        ctx.fillStyle = obj.color;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = `${obj.color}aa`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.05, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      // Crisp shaded sphere representation
      const sph = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.08, 0, 0, r);
      sph.addColorStop(0, "#ffffff");
      sph.addColorStop(0.32, obj.color);
      sph.addColorStop(1, "#0a1020");
      ctx.fillStyle = sph;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();

      if (obj.kind === "system" || obj.kind === "orbit" || obj.kind === "jupiter") {
        ctx.strokeStyle = `${obj.color}88`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 1.45, r * 0.42, -0.24, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    ctx.restore();
  }

  function render(now) {
    const t = now * 0.001;
    smoothExp += (targetExp - smoothExp) * 0.12;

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
    const cy = h / 2;
    const baseR = Math.min(w, h) * 0.23;

    // Concentric logarithmic grid rings zooming continuously with smoothExp
    const frac = ((smoothExp % 1) + 1) % 1;
    for (let i = -2; i <= 4; i++) {
      const rr = baseR * Math.pow(2.1, i - frac);
      if (rr < 8 || rr > Math.max(w, h)) continue;
      const alpha = Math.max(0, Math.min(0.28, 1 - Math.abs(i - 1) * 0.28));
      ctx.strokeStyle = `rgba(110, 231, 255, ${alpha})`;
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 7]);
      ctx.beginPath();
      ctx.arc(cx, cy, rr, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // Render nearby scale objects with true smooth zoom scaling!
    for (const obj of SCALE_OBJECTS) {
      const diff = obj.exp - smoothExp;
      if (Math.abs(diff) > 2.4) continue;
      const scale = Math.pow(2.0, diff);
      const r = baseR * scale * 0.72;
      if (r < 3 || r > Math.max(w, h) * 1.4) continue;
      const alpha = Math.max(0, 1 - Math.abs(diff) / 2.3);
      ctx.save();
      ctx.globalAlpha = alpha;
      drawObject(obj, cx, cy, r, t);
      ctx.fillStyle = "rgba(243, 241, 234, 0.72)";
      ctx.font = '10px ui-monospace, Consolas, monospace';
      ctx.textAlign = "center";
      if (r > 18 && r < Math.min(w, h) * 0.45) {
        ctx.fillText(obj.name.toUpperCase(), cx, cy + r + 22);
      }
      ctx.restore();
    }

    // Center crosshair ticks
    ctx.strokeStyle = "rgba(200, 255, 107, 0.22)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - 12, cy);
    ctx.lineTo(cx + 12, cy);
    ctx.moveTo(cx, cy - 12);
    ctx.lineTo(cx, cy + 12);
    ctx.stroke();

    requestAnimationFrame(render);
  }

  syncUI(targetExp);
  requestAnimationFrame(render);
}
