import { audio } from "./audio.js";

const ATLAS_TARGETS = [
  {
    key: "europa",
    num: "01",
    name: "Europa",
    sub: "JUPITERMOND",
    id: "E-04",
    category: "JUPITERMOND · OZEANWELT",
    heading: "Eine Welt aus Eis.<br>Und darunter: ein Ozean.",
    description:
      "Unter Europas gefrorener Kruste verbirgt sich ein globaler Salzwasserozean mit mehr Wasser als alle Ozeane der Erde zusammen — ein Spitzenkandidat für außerirdisches Leben.",
    stats: [
      { label: "UMLAUFZEIT", value: "3,55 Tage" },
      { label: "EISKRUSTE", value: "15 – 25 km" },
      { label: "OBERFLÄCHE", value: "−160 °C" },
      { label: "ENTFERNUNG", value: "628 Mio. km" },
    ],
    bars: [
      { label: "LEBENSCHANCE", value: 78, text: "HOCH" },
      { label: "STRAHLUNG", value: 88, text: "EXTREM" },
      { label: "SCHWERKRAFT", value: 13, text: "0,13 g" },
    ],
    note:
      "Durch Bahnresonanz mit Io und Ganymed wird Europa permanent gravitativ geknetet. Diese Gezeitenwärme hält den Ozean im Dunkeln flüssig.",
    color: "#6ee7ff",
  },
  {
    key: "enceladus",
    num: "02",
    name: "Enceladus",
    sub: "SATURNMOND",
    id: "S-II",
    category: "SATURNMOND · KRYOVULKANISMUS",
    heading: "Eisfontänen, die direkt<br>ins All schießen.",
    description:
      "Die Raumsonde Cassini flog mitten durch gewaltige Wasserfontänen am Südpol von Enceladus — und wies organische Moleküle und Hydrothermalquellen nach.",
    stats: [
      { label: "DURCHMESSER", value: "504 km" },
      { label: "FONTAINENHÖHE", value: "bis 500 km" },
      { label: "ALBEDO", value: "99 % Eis" },
      { label: "ENTFERNUNG", value: "1,27 Mrd. km" },
    ],
    bars: [
      { label: "LEBENSCHANCE", value: 82, text: "SEHR HOCH" },
      { label: "STRAHLUNG", value: 24, text: "GERING" },
      { label: "SCHWERKRAFT", value: 3, text: "0,01 g" },
    ],
    note:
      "Enceladus speist sogar den gesamten E-Ring des Saturn. Man könnte Proben seines Ozeans nehmen, ohne jemals auf ihm zu landen.",
    color: "#a8ecff",
  },
  {
    key: "mars",
    num: "03",
    name: "Mars",
    sub: "NACHBARPLANET",
    id: "SOL-4",
    category: "GESTEINSPLANET · ROTER NACHBAR",
    heading: "Vor 3,8 Milliarden Jahren<br>flossen hier Flüsse.",
    description:
      "Der Mars trägt den höchsten Vulkan des Sonnensystems (Olympus Mons, 22 km) und eine Schlucht so lang wie die USA. Heute ist er eine kalte Wüste mit dünner CO₂-Atmosphäre.",
    stats: [
      { label: "TAGESLÄNGE", value: "24 h 37 min" },
      { label: "TEMPERATUR", value: "Ø −63 °C" },
      { label: "MONDE", value: "Phobos & Deimos" },
      { label: "ENTFERNUNG", value: "55–400 Mio. km" },
    ],
    bars: [
      { label: "LEBENSCHANCE", value: 52, text: "FRÜHER" },
      { label: "STRAHLUNG", value: 58, text: "MITTEL" },
      { label: "SCHWERKRAFT", value: 38, text: "0,38 g" },
    ],
    note:
      "Die Rover Perseverance und Curiosity fahren tatsächlich durch ausgetrocknete Seebetten und suchen in Sedimentgestein nach uralten Biosignaturen.",
    color: "#ff8c66",
  },
  {
    key: "pulsar",
    num: "04",
    name: "Pulsar PSR",
    sub: "NEUTRONENSTERN",
    id: "PSR-716",
    category: "NEUTRONENSTERN · KOSMISCHER TAKTGEBER",
    heading: "Schwerer als die Sonne.<br>So klein wie eine Stadt.",
    description:
      "Ein Pulsar rotiert bis zu 716-mal pro Sekunde. Seine magnetischen Pole schleudern gewaltige Strahlungskegel ins All — wie ein kosmischer Leuchtturm.",
    stats: [
      { label: "DURCHMESSER", value: "~20 km" },
      { label: "DICHTE", value: "10¹⁴ g/cm³" },
      { label: "ROTATION", value: "bis 716 U/s" },
      { label: "MAGNETFELD", value: "10⁸ Tesla" },
    ],
    bars: [
      { label: "LEBENSCHANCE", value: 0, text: "0 %" },
      { label: "STRAHLUNG", value: 100, text: "TÖDLICH" },
      { label: "SCHWERKRAFT", value: 100, text: "200 Mrd. g" },
    ],
    note:
      "Ein einziger Teelöffel Neutronenstern-Materie würde auf der Erde rund eine Milliarde Tonnen wiegen — etwa so viel wie der Mount Everest.",
    color: "#c29dff",
  },
  {
    key: "sagittarius",
    num: "05",
    name: "Sagittarius A*",
    sub: "SCHWARZES LOCH",
    id: "Sgr-A*",
    category: "MILCHSTRASSENZENTRUM · SINGULARITÄT",
    heading: "Das dunkle Herz<br>unserer Galaxie.",
    description:
      "4,3 Millionen Sonnenmassen zusammengepresst in einem Raum kleiner als die Merkurbahn. Sterne wie S2 rasen mit über 7.600 km/s um diesen unsichtbaren Schwerpunkt.",
    stats: [
      { label: "MASSE", value: "4,3 Mio. M☉" },
      { label: "RADIUS rₛ", value: "12,7 Mio. km" },
      { label: "ENTFERNUNG", value: "26.670 Lj" },
      { label: "EHT-BILD", value: "Mai 2022" },
    ],
    bars: [
      { label: "LEBENSCHANCE", value: 0, text: "0 %" },
      { label: "STRAHLUNG", value: 92, text: "EXTREM" },
      { label: "KRÜMMUNG", value: 100, text: "UNENDLICH" },
    ],
    note:
      "Der leuchtende Ring im Teleskopbild ist nicht das schwarze Loch selbst, sondern glühendes Gas und Licht, das durch die gewaltige Schwerkraft um es herumgebogen wird.",
    color: "#ffb255",
  },
  {
    key: "background",
    num: "06",
    name: "Kosmischer Nachhall",
    sub: "RELIKTSTRAHLUNG",
    id: "CMB-2.7",
    category: "URKNALL-NACHGLÜHEN · ÄLTESTES LICHT",
    heading: "Die Babyfotografie<br>unseres Universums.",
    description:
      "Vor 13,8 Milliarden Jahren kühlte der Kosmos so weit ab, dass Atome entstanden und Licht erstmals frei reisen konnte. Wir empfangen dieses Licht heute als 2,7-Kelvin-Mikrowellen.",
    stats: [
      { label: "ALTER DAMALS", value: "380.000 J." },
      { label: "TEMPERATUR", value: "2,725 K" },
      { label: "SCHWANKUNG", value: "1 : 100.000" },
      { label: "ENTDECKUNG", value: "1964" },
    ],
    bars: [
      { label: "HOMOGENITÄT", value: 99, text: "99,999 %" },
      { label: "REICHWEITE", value: 100, text: "ÜBERALL" },
      { label: "ROTVERZERR.", value: 94, text: "z ≈ 1100" },
    ],
    note:
      "Selbst ein altes analoges Fernsehgerät fing rund 1 % seines weißen Bildrauschens direkt von diesem Echo des Urknalls ein.",
    color: "#c8ff6b",
  },
];

export function initAtlas() {
  const listEl = document.getElementById("atlas-list");
  const canvas = document.getElementById("atlas-canvas");
  const bodyEl = document.getElementById("atlas-detail-body");
  const syncBtn = document.getElementById("atlas-sync-btn");
  if (!listEl || !canvas || !bodyEl) return;

  const ctx = canvas.getContext("2d");
  let active = ATLAS_TARGETS[0];

  // Build list items
  ATLAS_TARGETS.forEach((item, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `atlas-item${idx === 0 ? " is-active" : ""}`;
    btn.dataset.key = item.key;
    btn.innerHTML = `
      <span class="atlas-item-num">${item.num}</span>
      <span><strong>${item.name}</strong><small>${item.sub}</small></span>
      <span class="atlas-item-dot" style="background:${item.color};color:${item.color}"></span>
    `;
    btn.addEventListener("click", () => select(item.key));
    btn.addEventListener("pointerenter", () => {
      if (active.key !== item.key) select(item.key, false);
    });
    listEl.appendChild(btn);
  });

  function renderDetails(item) {
    document.getElementById("atlas-category").textContent = item.category;
    document.getElementById("atlas-id").textContent = item.id;
    document.getElementById("atlas-counter").textContent = `${item.num} / 06`;
    document.getElementById("atlas-heading").innerHTML = item.heading;
    document.getElementById("atlas-description").textContent = item.description;
    document.getElementById("atlas-deep-note").textContent = item.note;

    const statsGrid = document.getElementById("atlas-stats-grid");
    statsGrid.innerHTML = item.stats
      .map((s) => `<div class="atlas-stat-cell"><span>${s.label}</span><strong>${s.value}</strong></div>`)
      .join("");

    const barsEl = document.getElementById("atlas-bars");
    barsEl.innerHTML = item.bars
      .map(
        (b) => `
      <div class="bar-row">
        <span>${b.label}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${b.value}%;background:linear-gradient(90deg, ${item.color}, #c8ff6b)"></div></div>
        <span style="text-align:right;color:#e7edf7">${b.text}</span>
      </div>`
      )
      .join("");
  }

  function select(key, withSound = true) {
    const item = ATLAS_TARGETS.find((t) => t.key === key);
    if (!item) return;
    active = item;
    if (withSound) audio.select();
    listEl.querySelectorAll(".atlas-item").forEach((b) =>
      b.classList.toggle("is-active", b.dataset.key === key)
    );
    bodyEl.classList.add("is-changing");
    window.setTimeout(() => {
      renderDetails(item);
      bodyEl.classList.remove("is-changing");
    }, 120);
  }

  syncBtn?.addEventListener("click", () => {
    audio.warp();
    window.dispatchEvent(new CustomEvent("orbital:focus", { detail: active.key }));
    document.getElementById("top")?.scrollIntoView({ behavior: "smooth" });
  });

  // Bespoke animated mini-visualizer per destination
  function drawVisual(now) {
    const t = now * 0.001;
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
    const r = Math.min(w, h) * 0.25;

    // Background glow
    const bg = ctx.createRadialGradient(cx, cy, 10, cx, cy, r * 2.6);
    bg.addColorStop(0, `${active.color}28`);
    bg.addColorStop(1, "rgba(4,7,16,0)");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle radar rings
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 1;
    for (let i = 1; i <= 3; i++) {
      ctx.beginPath();
      ctx.arc(cx, cy, r * (0.9 + i * 0.42), 0, Math.PI * 2);
      ctx.stroke();
    }

    if (active.key === "pulsar") {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 1.4);
      const beam = ctx.createLinearGradient(0, -r * 2.2, 0, r * 2.2);
      beam.addColorStop(0, "rgba(194,157,255,0)");
      beam.addColorStop(0.5, "rgba(110,231,255,0.85)");
      beam.addColorStop(1, "rgba(194,157,255,0)");
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(-24, -r * 2.1);
      ctx.lineTo(24, -r * 2.1);
      ctx.lineTo(0, 0);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-24, r * 2.1);
      ctx.lineTo(24, r * 2.1);
      ctx.lineTo(0, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      const core = ctx.createRadialGradient(cx, cy, 2, cx, cy, r * 0.42);
      core.addColorStop(0, "#ffffff");
      core.addColorStop(0.5, "#6ee7ff");
      core.addColorStop(1, "rgba(110,231,255,0)");
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.42, 0, Math.PI * 2);
      ctx.fill();
    } else if (active.key === "sagittarius") {
      ctx.save();
      ctx.translate(cx, cy);
      // Swirling disk
      for (let i = 0; i < 48; i++) {
        const a = (i / 48) * Math.PI * 2 + t * 0.8;
        const dist = r * (0.95 + (i % 5) * 0.14);
        ctx.strokeStyle = i % 2 === 0 ? "rgba(255,178,85,0.55)" : "rgba(196,102,255,0.35)";
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.ellipse(0, 0, dist * 1.45, dist * 0.36, -0.18, a, a + 0.55);
        ctx.stroke();
      }
      // Shadow + photon ring
      ctx.strokeStyle = "#ffd38c";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#020206";
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.68, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (active.key === "background") {
      for (let i = 0; i < 120; i++) {
        const a = i * 2.399 + t * 0.05;
        const d = Math.sqrt(i / 120) * r * 1.15;
        const x = cx + Math.cos(a) * d;
        const y = cy + Math.sin(a) * d;
        const hue = 200 + Math.sin(i * 0.8 + t) * 90;
        ctx.fillStyle = `hsla(${hue}, 85%, 65%, 0.42)`;
        ctx.beginPath();
        ctx.arc(x, y, 7 + (i % 6) * 2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      // Shaded icy / rocky world with animated plumes or orbiters
      const sph = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.35, r * 0.1, cx, cy, r);
      sph.addColorStop(0, "#ffffff");
      sph.addColorStop(0.35, active.color);
      sph.addColorStop(1, "#091020");
      ctx.fillStyle = sph;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();

      if (active.key === "enceladus") {
        // Cryovolcanic plumes rising from south pole
        for (let i = 0; i < 18; i++) {
          const p = ((t * 0.7 + i * 0.19) % 1);
          const x = cx + Math.sin(i * 1.9) * (10 + p * 38);
          const y = cy + r * 0.85 + p * 65;
          ctx.fillStyle = `rgba(180, 240, 255, ${(1 - p) * 0.7})`;
          ctx.beginPath();
          ctx.arc(x, y, 2 + p * 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (active.key === "europa") {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.clip();
        ctx.strokeStyle = "rgba(180, 95, 72, 0.55)";
        ctx.lineWidth = 1.4;
        for (let i = 0; i < 6; i++) {
          const off = ((t * 14 + i * 28) % (r * 2.4)) - r * 1.2;
          ctx.beginPath();
          ctx.moveTo(cx - r, cy + off);
          ctx.bezierCurveTo(cx - r * 0.3, cy + off - 18, cx + r * 0.3, cy + off + 22, cx + r, cy + off - 6);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Orbiting satellite dot
      const ox = cx + Math.cos(t * 0.9) * r * 1.5;
      const oy = cy + Math.sin(t * 0.9) * r * 0.45;
      ctx.strokeStyle = "rgba(200, 255, 107, 0.35)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy, r * 1.5, r * 0.45, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#c8ff6b";
      ctx.beginPath();
      ctx.arc(ox, oy, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(drawVisual);
  }

  renderDetails(active);
  requestAnimationFrame(drawVisual);
}
