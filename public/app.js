import * as THREE from "./vendor/three.module.js";
import { LitElement, html } from "./vendor/lit.js";

document.body.classList.add("js-ready");

class SiteStatus extends LitElement {
  static properties = {
    mode: { type: String },
  };

  constructor() {
    super();
    this.mode = "online";
  }

  render() {
    const online = this.mode === "online";
    const message = online ? "DEIN UNIVERSUM, LIVE" : "3D-ANSICHT IM FALLBACK";
    return html`
      <style>
        :host {
          display: inline-block;
          font: 8px ui-monospace, "SFMono-Regular", Consolas, monospace;
          letter-spacing: 0.1em;
        }

        .status {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #a4a6b1;
          white-space: nowrap;
        }

        .dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: ${online ? "#d3fc83" : "#f1b56c"};
          box-shadow: 0 0 11px ${online ? "rgba(211, 252, 131, .6)" : "rgba(241, 181, 108, .5)"};
        }
      </style>
      <div class="status" role="status">
        <span class="dot" aria-hidden="true"></span>
        <span>${message}</span>
      </div>
    `;
  }
}

customElements.define("site-status", SiteStatus);

const targetData = {
  europa: {
    category: "JUPITERMOND · OZEANWELT",
    title: "Eine Welt aus Eis.<br>Und darunter: ein Ozean.",
    description: "Unter Europas gefrorener Kruste könnte sich ein globaler Salzwasserozean verbergen — einer der spannendsten Orte bei der Suche nach Leben außerhalb der Erde.",
    statOneLabel: "UMLAUF UM JUPITER",
    statOne: "3,55 Tage",
    statTwoLabel: "EISKRUSTE",
    statTwo: "einige Kilometer",
    deepNote: "Europa ist durch eine Bahnresonanz mit Io und Ganymed ständigem Gezeitenzug ausgesetzt. Das Kneten im Inneren könnte genug Wärme erzeugen, um den Ozean flüssig zu halten.",
    id: "E-04",
    color: 0x568b91,
    emissive: 0x10292c,
    orbit: 0xd3fc83,
    farOrbit: 0x9388d7,
  },
  pulsar: {
    category: "NEUTRONENSTERN · STELLARREST",
    title: "Ein Stern, schwer wie die Sonne.<br>So groß wie eine Stadt.",
    description: "Wenn der Kern eines massereichen Sterns kollabiert, kann ein Neutronenstern entstehen: unglaublich dicht, mit einem Magnetfeld, das jedes Labor auf der Erde übertrifft.",
    statOneLabel: "DURCHMESSER",
    statOne: "etwa 20 km",
    statTwoLabel: "ROTATION · REKORD",
    statTwo: "716 U/s",
    deepNote: "Ein Pulsar ist ein Neutronenstern, dessen Strahlkegel regelmäßig an der Erde vorbeistreicht. Präzise Pulsar-Timing-Netzwerke suchen sogar nach winzigen Zeitverschiebungen durch Gravitationswellen.",
    id: "PSR-716",
    color: 0x885864,
    emissive: 0x3c1722,
    orbit: 0xffae67,
    farOrbit: 0x9b79e6,
  },
  sagittarius: {
    category: "SCHWARZES LOCH · MILCHSTRASSENZENTRUM",
    title: "Das Herz unserer Galaxie<br>ist unsichtbar — fast.",
    description: "Sagittarius A* ist ein supermassereiches schwarzes Loch rund 26.000 Lichtjahre entfernt. Sterne rasen um einen winzigen, dunklen Schwerpunkt, dessen Masse sich aus ihren Bahnen berechnen lässt.",
    statOneLabel: "MASSE",
    statOne: "≈ 4,3 Mio. M☉",
    statTwoLabel: "ENTFERNUNG",
    statTwo: "≈ 26.000 Lj",
    deepNote: "Das Event Horizon Telescope veröffentlichte 2022 das Bild von Sagittarius A*. Der leuchtende Ring ist kein Foto des Ereignishorizonts selbst: Wir sehen heißes Gas und Licht, das durch die starke Gravitation abgelenkt wurde.",
    id: "Sgr-A*",
    color: 0x15101d,
    emissive: 0x190b29,
    orbit: 0xffa46d,
    farOrbit: 0xb07fff,
  },
  background: {
    category: "URKNALL-NACHGLÜHEN · RELIKTSTRAHLUNG",
    title: "Das älteste Licht, das<br>wir heute noch sehen.",
    description: "Die kosmische Mikrowellen-Hintergrundstrahlung stammt aus der Zeit, als das junge Universum durchsichtig wurde. Sie füllt den Himmel aus allen Richtungen.",
    statOneLabel: "ALTER BEI DER FREISETZUNG",
    statOne: "≈ 380.000 Jahre",
    statTwoLabel: "HEUTIGE TEMPERATUR",
    statTwo: "2,725 Kelvin",
    deepNote: "Winzige Temperaturschwankungen von etwa einem Teil in 100.000 markieren Dichteunterschiede im frühen Kosmos. Aus ihnen wuchsen später Galaxien und Galaxienhaufen.",
    id: "CMB-2.7",
    color: 0x77719d,
    emissive: 0x282044,
    orbit: 0xc3b7ff,
    farOrbit: 0xe7ac76,
  },
};

const atlasButtons = [...document.querySelectorAll(".target-button")];
const atlasContent = document.querySelector(".atlas-card-content");
let selectedTarget = "europa";

function selectTarget(key) {
  const data = targetData[key];
  if (!data) return;

  selectedTarget = key;
  for (const button of atlasButtons) {
    const active = button.dataset.target === key;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  }

  atlasContent.classList.add("is-changing");
  window.setTimeout(() => {
    document.querySelector("#atlas-category").textContent = data.category;
    document.querySelector("#atlas-counter").textContent =
      `${String(atlasButtons.findIndex((button) => button.dataset.target === key) + 1).padStart(2, "0")} / 04`;
    document.querySelector("#atlas-heading").innerHTML = data.title;
    document.querySelector("#atlas-description").textContent = data.description;
    document.querySelector("#atlas-stat-one-label").textContent = data.statOneLabel;
    document.querySelector("#atlas-stat-one").textContent = data.statOne;
    document.querySelector("#atlas-stat-two-label").textContent = data.statTwoLabel;
    document.querySelector("#atlas-stat-two").textContent = data.statTwo;
    document.querySelector("#atlas-deep-note").textContent = data.deepNote;
    document.querySelector("#art-id").textContent = data.id;
    document.querySelector("#artifact-visual").dataset.look = key;
    atlasContent.classList.remove("is-changing");
    window.dispatchEvent(new CustomEvent("orbital:focus", { detail: key }));
  }, 110);
}

for (const button of atlasButtons) {
  button.addEventListener("pointerenter", () => selectTarget(button.dataset.target));
  button.addEventListener("focus", () => selectTarget(button.dataset.target));
  button.addEventListener("click", () => selectTarget(button.dataset.target));
}

const massSlider = document.querySelector("#mass-slider");
const numberFormat = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 1 });

function formatMass(mass) {
  if (mass >= 1e9) return `${numberFormat.format(mass / 1e9)} Mrd. M☉`;
  if (mass >= 1e6) return `${numberFormat.format(mass / 1e6)} Mio. M☉`;
  if (mass >= 1e3) return `${numberFormat.format(mass / 1e3)} Tsd. M☉`;
  return `${numberFormat.format(mass)} M☉`;
}

function formatRadius(radiusKm) {
  if (radiusKm >= 1e9) return `${numberFormat.format(radiusKm / 1e9)} Mrd. km`;
  if (radiusKm >= 1e6) return `${numberFormat.format(radiusKm / 1e6)} Mio. km`;
  if (radiusKm >= 1e3) return `${numberFormat.format(radiusKm / 1e3)} Tsd. km`;
  return `${numberFormat.format(radiusKm)} km`;
}

function updateBlackHole() {
  const exponent = Number(massSlider.value);
  const mass = 10 ** exponent;
  const schwarzschildRadiusKm = mass * 2.953;
  const size = 25 + (exponent / Number(massSlider.max)) * 74;

  document.querySelector("#mass-value").textContent = formatMass(mass);
  document.querySelector("#radius-value").textContent = formatRadius(schwarzschildRadiusKm);
  document.querySelector("#hole-kind").textContent =
    mass < 100 ? "STELLARER REST" :
      mass >= 3e6 && mass <= 6e6 ? "SAGITTARIUS A*" :
        mass >= 1e6 ? "SUPERMASSIVER RIESE" : "MITTLERE MASSENKLASSE";
  massSlider.setAttribute("aria-valuetext", formatMass(mass));
  document.querySelector("#blackhole-stage").style.setProperty("--horizon-size", `${size}px`);
}

massSlider.addEventListener("input", updateBlackHole);
updateBlackHole();

const quizQuestions = [
  {
    question: "Wenn die Sonne plötzlich durch ein schwarzes Loch gleicher Masse ersetzt würde: Was geschieht mit der Erde?",
    answers: [
      "Sie würde sofort hineingezogen.",
      "Sie bliebe zunächst fast auf derselben Umlaufbahn.",
      "Sie würde aus dem Sonnensystem geschleudert.",
    ],
    correct: 1,
    explanation: "Richtig! Weit entfernt wirkt dieselbe Masse gravitativ gleich. Die Erde würde weiterkreisen — aber ohne Sonnenlicht und Wärme wäre das Leben in Gefahr.",
  },
  {
    question: "Ein siderischer Tag auf der Venus dauert länger als ihr Jahr. Wahr oder falsch?",
    answers: [
      "Wahr: eine Rotation dauert etwa 243 Erdentage, ein Umlauf nur 225.",
      "Falsch: Venus rotiert schneller als sie die Sonne umrundet.",
      "Falsch: Venus dreht sich überhaupt nicht um die eigene Achse.",
    ],
    correct: 0,
    explanation: "Genau. Ein siderischer Venustag dauert rund 243 Erdentage, ihr Jahr etwa 225. Weil Venus rückwärts rotiert, ist ihr Sonnentag mit rund 117 Erdentagen trotzdem kürzer.",
  },
  {
    question: "Was zeigt uns die kosmische Mikrowellen-Hintergrundstrahlung?",
    answers: [
      "Die Oberfläche eines sehr alten Sterns.",
      "Licht aus der Zeit, als das Universum etwa 380.000 Jahre alt war.",
      "Die Strahlung aller schwarzen Löcher zusammen.",
    ],
    correct: 1,
    explanation: "Richtig. Vorher war das Universum ein heißes Plasma, in dem Licht nicht frei reisen konnte. Als Atome entstanden, wurde es durchsichtig — dieses abgekühlte Licht messen wir heute als Mikrowellen.",
  },
];

let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
let quizFinished = false;
const quizOptions = document.querySelector("#quiz-options");
const quizFeedback = document.querySelector("#quiz-feedback");
const quizNext = document.querySelector("#quiz-next");

function renderQuestion() {
  const question = quizQuestions[quizIndex];
  quizAnswered = false;
  quizFinished = false;
  quizOptions.hidden = false;
  document.querySelector("#quiz-question").textContent = question.question;
  document.querySelector("#quiz-step").textContent =
    `FRAGE ${String(quizIndex + 1).padStart(2, "0")} / ${String(quizQuestions.length).padStart(2, "0")}`;
  document.querySelector("#quiz-score").textContent = `${quizScore} RICHTIG`;
  document.querySelector("#quiz-score-large").textContent = String(quizScore).padStart(2, "0");
  document.querySelector("#quiz-progress-fill").style.width =
    `${((quizIndex + 1) / quizQuestions.length) * 100}%`;
  quizFeedback.textContent = "";
  quizFeedback.className = "quiz-feedback";
  quizNext.hidden = true;
  quizNext.innerHTML = `WEITER <span aria-hidden="true">→</span>`;

  [...quizOptions.querySelectorAll(".quiz-option")].forEach((button, index) => {
    button.disabled = false;
    button.className = "quiz-option";
    button.querySelector("span:last-child").textContent = question.answers[index];
  });
}

quizOptions.addEventListener("click", (event) => {
  const button = event.target.closest(".quiz-option");
  if (!button || quizAnswered) return;

  quizAnswered = true;
  const question = quizQuestions[quizIndex];
  const isCorrect = Number(button.dataset.answer) === question.correct;
  if (isCorrect) quizScore += 1;

  [...quizOptions.querySelectorAll(".quiz-option")].forEach((option) => {
    option.disabled = true;
    if (Number(option.dataset.answer) === question.correct) option.classList.add("is-correct");
  });
  if (!isCorrect) button.classList.add("is-wrong");

  quizFeedback.textContent = question.explanation;
  quizFeedback.classList.add(isCorrect ? "is-correct" : "is-wrong");
  document.querySelector("#quiz-score").textContent = `${quizScore} RICHTIG`;
  document.querySelector("#quiz-score-large").textContent = String(quizScore).padStart(2, "0");
  quizNext.hidden = false;
  if (quizIndex === quizQuestions.length - 1) {
    quizNext.innerHTML = `ERGEBNIS ANSEHEN <span aria-hidden="true">→</span>`;
  }
});

quizNext.addEventListener("click", () => {
  if (quizFinished) {
    quizIndex = 0;
    quizScore = 0;
    renderQuestion();
    return;
  }

  if (quizIndex < quizQuestions.length - 1) {
    quizIndex += 1;
    renderQuestion();
    return;
  }

  quizFinished = true;
  quizOptions.hidden = true;
  document.querySelector("#quiz-question").textContent =
    quizScore === quizQuestions.length ? "Kosmische Spitzenleistung." : "Der Kosmos hat noch ein paar Überraschungen.";
  document.querySelector("#quiz-step").textContent = "MISSION ABGESCHLOSSEN";
  quizFeedback.className = "quiz-feedback is-correct";
  quizFeedback.textContent = `Du hast ${quizScore} von ${quizQuestions.length} Fragen richtig. Neugierig bleiben ist der beste nächste Schritt.`;
  quizNext.innerHTML = `NOCHMAL SPIELEN <span aria-hidden="true">↻</span>`;
});

const progressBar = document.querySelector("#reading-progress");
let scrollUpdatePending = false;
window.addEventListener("scroll", () => {
  if (scrollUpdatePending) return;
  scrollUpdatePending = true;
  window.requestAnimationFrame(() => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
    progressBar.style.transform = `scaleX(${progress})`;
    scrollUpdatePending = false;
  });
}, { passive: true });

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  let pointerUpdatePending = false;
  let pointerX = 0;
  let pointerY = 0;
  window.addEventListener("pointermove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (pointerUpdatePending) return;
    pointerUpdatePending = true;
    window.requestAnimationFrame(() => {
      document.documentElement.style.setProperty("--pointer-x", `${pointerX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${pointerY}px`);
      pointerUpdatePending = false;
    });
  }, { passive: true });
}

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12, rootMargin: "0px 0px -32px 0px" });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const navLinks = [...document.querySelectorAll(".site-nav a")];
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      for (const link of navLinks) {
        const active = link.hash === `#${entry.target.id}`;
        link.classList.toggle("is-current", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    }
  }, { rootMargin: "-30% 0px -60% 0px" });

  navLinks.forEach((link) => {
    const section = document.querySelector(link.hash);
    if (section) sectionObserver.observe(section);
  });
}

const canvas = document.querySelector("#universe");
const visual = document.querySelector("#visual");
const visualTooltip = document.querySelector("#visual-tooltip");
const status = document.querySelector("site-status");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

try {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.setClearColor(0x090b12, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.set(0, 0, 7.8);

  scene.add(new THREE.AmbientLight(0x7780ac, 1.6));
  const keyLight = new THREE.PointLight(0xd3fc83, 13, 9);
  keyLight.position.set(-2.6, 2.2, 3.2);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(0x8879ff, 19, 10);
  rimLight.position.set(2.8, -1.6, -2);
  scene.add(rimLight);

  const system = new THREE.Group();
  scene.add(system);

  const planet = new THREE.Mesh(
    new THREE.SphereGeometry(1.08, 64, 48),
    new THREE.MeshPhysicalMaterial({
      color: targetData[selectedTarget].color,
      metalness: 0.62,
      roughness: 0.28,
      clearcoat: 0.8,
      clearcoatRoughness: 0.2,
      emissive: targetData[selectedTarget].emissive,
      emissiveIntensity: 0.9,
    }),
  );
  system.add(planet);

  const wireframe = new THREE.Mesh(
    new THREE.SphereGeometry(1.105, 24, 16),
    new THREE.MeshBasicMaterial({
      color: 0xa59cff,
      wireframe: true,
      transparent: true,
      opacity: 0.17,
    }),
  );
  system.add(wireframe);

  const ringMaterial = new THREE.MeshBasicMaterial({
    color: targetData[selectedTarget].orbit,
    transparent: true,
    opacity: 0.68,
  });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.72, 0.008, 8, 220), ringMaterial);
  ring.rotation.set(1.12, -0.28, 0.2);
  system.add(ring);

  const farRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.06, 0.004, 6, 220),
    new THREE.MeshBasicMaterial({ color: targetData[selectedTarget].farOrbit, transparent: true, opacity: 0.28 }),
  );
  farRing.rotation.set(1.28, 0.35, -0.22);
  system.add(farRing);

  const satellite = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.105, 1),
    new THREE.MeshStandardMaterial({
      color: 0xe7ffb8,
      emissive: 0x95c35a,
      emissiveIntensity: 1.8,
      metalness: 0.5,
      roughness: 0.24,
    }),
  );
  satellite.position.set(1.1, 1.04, 0.76);
  system.add(satellite);

  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(0.055, 16, 12),
    new THREE.MeshBasicMaterial({ color: 0xa59cff }),
  );
  moon.position.set(-1.6, -0.34, -0.35);
  system.add(moon);

  const starPositions = new Float32Array(660);
  for (let i = 0; i < starPositions.length; i += 3) {
    const radius = 2.8 + Math.random() * 3.8;
    const theta = Math.random() * Math.PI * 2;
    const vertical = Math.random() * 2 - 1;
    const spread = Math.sqrt(1 - vertical * vertical);
    starPositions[i] = radius * spread * Math.cos(theta);
    starPositions[i + 1] = radius * vertical;
    starPositions[i + 2] = radius * spread * Math.sin(theta);
  }

  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
  const stars = new THREE.Points(
    starGeometry,
    new THREE.PointsMaterial({
      color: 0xa7a8c0,
      size: 0.012,
      transparent: true,
      opacity: 0.72,
      sizeAttenuation: true,
    }),
  );
  scene.add(stars);

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let hoveredObject = null;
  let dragging = false;
  let dragMoved = false;
  let previousX = 0;
  let previousY = 0;
  let pulse = 0;

  function updateHover(event) {
    const bounds = visual.getBoundingClientRect();
    pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
    pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects([planet, satellite, moon], false)[0];
    hoveredObject = hit ? hit.object : null;
    visual.classList.toggle("is-hovering", Boolean(hoveredObject));

    if (!hoveredObject || dragging) {
      visualTooltip.hidden = true;
      return;
    }

    const messages = new Map([
      [planet, "EINE WELT AUS STAUB, EIS ODER GAS? WÄHLE EIN ZIEL IM ATLAS."],
      [satellite, "KLEINER BEGLEITER. GRAVITATION HÄLT IHN AUF SEINER BAHN."],
      [moon, "MONDE LEUCHTEN NICHT SELBST — SIE REFLEKTIEREN STERNENLICHT."],
    ]);
    visualTooltip.textContent = messages.get(hoveredObject);
    visualTooltip.style.left = `${event.clientX - bounds.left}px`;
    visualTooltip.style.top = `${event.clientY - bounds.top}px`;
    visualTooltip.hidden = false;
  }

  const resizeObserver = new ResizeObserver(() => {
    const { width, height } = visual.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  });
  resizeObserver.observe(visual);

  visual.addEventListener("pointerdown", (event) => {
    dragging = true;
    dragMoved = false;
    previousX = event.clientX;
    previousY = event.clientY;
    visual.setPointerCapture(event.pointerId);
  });

  visual.addEventListener("pointermove", (event) => {
    if (!dragging) {
      updateHover(event);
      return;
    }

    const deltaX = event.clientX - previousX;
    const deltaY = event.clientY - previousY;
    if (Math.abs(deltaX) + Math.abs(deltaY) > 2) dragMoved = true;
    system.rotation.y += deltaX * 0.006;
    system.rotation.x = THREE.MathUtils.clamp(system.rotation.x + deltaY * 0.004, -0.65, 0.65);
    previousX = event.clientX;
    previousY = event.clientY;
    renderer.render(scene, camera);
  });

  visual.addEventListener("pointerup", (event) => {
    dragging = false;
    if (!dragMoved) updateHover(event);
  });
  visual.addEventListener("pointercancel", () => {
    dragging = false;
    visualTooltip.hidden = true;
  });
  visual.addEventListener("pointerleave", () => {
    if (!dragging) {
      hoveredObject = null;
      visual.classList.remove("is-hovering");
      visualTooltip.hidden = true;
    }
  });

  visual.addEventListener("click", () => {
    if (dragMoved) return;
    if (hoveredObject === planet) {
      document.querySelector("#atlas").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    } else if (hoveredObject === satellite) {
      document.querySelector("#lab").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    }
  });

  window.addEventListener("orbital:focus", (event) => {
    const data = targetData[event.detail];
    if (!data) return;
    planet.material.color.setHex(data.color);
    planet.material.emissive.setHex(data.emissive);
    ringMaterial.color.setHex(data.orbit);
    farRing.material.color.setHex(data.farOrbit);
    wireframe.material.color.setHex(data.farOrbit);
    pulse = 0.7;
    if (reduceMotion) renderer.render(scene, camera);
  });

  document.querySelector(".explore-button").addEventListener("click", () => {
    pulse = 1;
  });

  const animationStartedAt = performance.now();
  const renderFrame = () => {
    const elapsed = (performance.now() - animationStartedAt) / 1000;
    if (!dragging) system.rotation.y += 0.0016;
    system.rotation.z = Math.sin(elapsed * 0.28) * 0.025;
    stars.rotation.y = elapsed * 0.006;

    pulse *= 0.94;
    const scale = 1 + pulse * 0.11;
    planet.scale.setScalar(scale);
    wireframe.scale.setScalar(scale);
    renderer.render(scene, camera);
  };

  if (reduceMotion) {
    renderer.render(scene, camera);
  } else {
    renderer.setAnimationLoop(renderFrame);
  }
} catch (error) {
  console.warn("WebGL ist nicht verfügbar; die Seite läuft mit statischem Hintergrund weiter.", error);
  visual.classList.add("visual-fallback");
  status.mode = "fallback";
}

renderQuestion();
