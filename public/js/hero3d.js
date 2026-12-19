import * as THREE from "../vendor/three.module.js";
import { audio } from "./audio.js";

const HERO_META = {
  europa: { sector: "JUPITER / E-04", distance: "628 Mio. km", label: "Europa — Eismond" },
  earth: { sector: "SOL / TERRA-03", distance: "0 km (Heimat)", label: "Erde — Biosphäre" },
  pulsar: { sector: "PSR J1748-2446", distance: "18.000 Lj", label: "Pulsar — Neutronenstern" },
  sagittarius: { sector: "GALAXIE / Sgr A*", distance: "26.670 Lj", label: "Sagittarius A* — Schwarzes Loch" },
  background: { sector: "HORIZONT / CMB", distance: "13,8 Mrd. Lj", label: "Kosmischer Nachhall" },
};

// Lightweight deterministic pseudo-noise for procedural planet textures
function hash2(x, y, seed = 1) {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

function valueNoise(x, y, seed = 1) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi, seed);
  const b = hash2(xi + 1, yi, seed);
  const c = hash2(xi, yi + 1, seed);
  const d = hash2(xi + 1, yi + 1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbm(x, y, seed = 1, octaves = 4) {
  let value = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    value += amp * valueNoise(x * freq, y * freq, seed + i * 11);
    freq *= 2.02;
    amp *= 0.5;
  }
  return value;
}

function createProceduralTexture(mode) {
  const w = 512;
  const h = 256;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");

  if (mode === "europa") {
    const img = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const u = x / w;
        const v = y / h;
        const n = fbm(u * 8, v * 4, 3, 4);
        const ridge = Math.abs(Math.sin((u * 18 + n * 4.5) * Math.PI));
        const crack = Math.pow(1 - ridge, 8);
        const base = 185 + n * 50;
        const i = (y * w + x) * 4;
        img.data[i] = Math.min(255, base - crack * 45 + crack * 95);
        img.data[i + 1] = Math.min(255, base + 12 - crack * 62);
        img.data[i + 2] = Math.min(255, base + 34 - crack * 90);
        img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    // Add crisp lineae fracture arcs
    ctx.strokeStyle = "rgba(148, 86, 68, 0.42)";
    for (let k = 0; k < 28; k++) {
      ctx.lineWidth = 0.7 + Math.random() * 1.4;
      ctx.beginPath();
      let sx = Math.random() * w;
      let sy = Math.random() * h;
      ctx.moveTo(sx, sy);
      for (let s = 0; s < 5; s++) {
        sx += (Math.random() - 0.5) * 110;
        sy += (Math.random() - 0.5) * 52;
        ctx.lineTo(sx, sy);
      }
      ctx.stroke();
    }
  } else if (mode === "earth") {
    const img = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      const lat = Math.abs(y / h - 0.5) * 2;
      for (let x = 0; x < w; x++) {
        const u = x / w;
        const v = y / h;
        const n = fbm(u * 6.5, v * 3.5, 19, 5);
        const polar = lat > 0.8 + (n - 0.5) * 0.14;
        const i = (y * w + x) * 4;
        if (polar) {
          img.data[i] = 232;
          img.data[i + 1] = 242;
          img.data[i + 2] = 250;
        } else if (n > 0.52) {
          const elev = (n - 0.52) / 0.48;
          img.data[i] = Math.round(52 + elev * 135);
          img.data[i + 1] = Math.round(118 + elev * 75);
          img.data[i + 2] = Math.round(62 + elev * 45);
        } else {
          const depth = n / 0.52;
          img.data[i] = Math.round(10 + depth * 28);
          img.data[i + 1] = Math.round(40 + depth * 82);
          img.data[i + 2] = Math.round(98 + depth * 110);
        }
        img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  } else if (mode === "clouds") {
    const img = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const n = fbm((x / w) * 9, (y / h) * 4.5, 41, 4);
        const alpha = Math.max(0, (n - 0.48) * 3.0);
        const i = (y * w + x) * 4;
        img.data[i] = 240;
        img.data[i + 1] = 248;
        img.data[i + 2] = 255;
        img.data[i + 3] = Math.min(200, Math.round(alpha * 220));
      }
    }
    ctx.putImageData(img, 0, 0);
  } else if (mode === "pulsar") {
    const img = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      const pole = Math.pow(Math.abs(y / h - 0.5) * 2, 3);
      for (let x = 0; x < w; x++) {
        const n = fbm((x / w) * 14, (y / h) * 7, 7, 4);
        const hot = Math.min(1, n * 0.8 + pole * 0.75);
        const i = (y * w + x) * 4;
        img.data[i] = Math.round(120 + hot * 135);
        img.data[i + 1] = Math.round(190 + hot * 65);
        img.data[i + 2] = 255;
        img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  } else if (mode === "background") {
    const img = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const n = fbm((x / w) * 11, (y / h) * 5.5, 91, 5);
        const t = Math.max(0, Math.min(1, (n - 0.18) / 0.64));
        const i = (y * w + x) * 4;
        if (t < 0.35) {
          const k = t / 0.35;
          img.data[i] = Math.round(12 + k * 25);
          img.data[i + 1] = Math.round(35 + k * 95);
          img.data[i + 2] = Math.round(115 + k * 105);
        } else if (t < 0.62) {
          const k = (t - 0.35) / 0.27;
          img.data[i] = Math.round(37 + k * 195);
          img.data[i + 1] = Math.round(130 + k * 90);
          img.data[i + 2] = Math.round(220 - k * 135);
        } else {
          const k = (t - 0.62) / 0.38;
          img.data[i] = Math.round(232 + k * 20);
          img.data[i + 1] = Math.round(220 - k * 130);
          img.data[i + 2] = Math.round(85 - k * 45);
        }
        img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// Fresnel atmospheric glow shader
function createAtmosphereMaterial(colorHex, intensity = 0.85, power = 3.2) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uIntensity: { value: intensity },
      uPower: { value: power },
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vViewPos;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uIntensity;
      uniform float uPower;
      varying vec3 vNormal;
      varying vec3 vViewPos;
      void main() {
        vec3 viewDir = normalize(vViewPos);
        float rim = 1.0 - max(0.0, dot(vNormal, viewDir));
        float glow = pow(rim, uPower) * uIntensity;
        gl_FragColor = vec4(uColor, glow);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.FrontSide,
  });
}

// Custom GLSL swirling accretion disk for Sagittarius A*
function createAccretionDiskMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      varying vec2 vUv;
      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }
      void main() {
        vec2 centered = (vUv - 0.5) * 2.0;
        float r = length(centered);
        if (r < 0.34 || r > 1.0) discard;
        float angle = atan(centered.y, centered.x);
        float swirl = angle + r * 7.0 - uTime * (1.8 / (r + 0.35));
        float n1 = noise(vec2(r * 10.0, swirl * 2.5));
        float n2 = noise(vec2(r * 22.0 - uTime * 0.6, swirl * 4.5));
        float rings = 0.55 + 0.45 * sin(r * 42.0 - uTime * 1.5);
        float edge = smoothstep(0.34, 0.46, r) * (1.0 - smoothstep(0.68, 1.0, r));
        float doppler = 0.7 + 0.38 * cos(angle + 0.65);
        float heat = clamp((n1 * 0.6 + n2 * 0.4) * rings * doppler, 0.0, 1.25);

        vec3 colInner = vec3(1.0, 0.94, 0.78);
        vec3 colMid = vec3(1.0, 0.54, 0.2);
        vec3 colOuter = vec3(0.55, 0.16, 0.62);
        vec3 color = mix(colOuter, colMid, smoothstep(0.15, 0.62, heat));
        color = mix(color, colInner, smoothstep(0.65, 1.08, heat));
        gl_FragColor = vec4(color * (1.1 + edge * 0.6), edge * (0.45 + heat * 0.55));
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

// Custom GLSL relativistic jet shader for Pulsar
function createJetMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        float pulse = 0.55 + 0.45 * sin(vUv.y * 18.0 - uTime * 12.0);
        float core = pow(sin(vUv.x * 3.14159), 2.0);
        float fade = pow(1.0 - vUv.y, 1.35) * smoothstep(0.0, 0.12, vUv.y);
        vec3 color = mix(vec3(0.42, 0.88, 1.0), vec3(0.95, 0.72, 1.0), vUv.y);
        gl_FragColor = vec4(color, core * fade * pulse * 0.85);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

export function initHero3D() {
  const canvas = document.getElementById("universe");
  const visual = document.getElementById("visual");
  const tooltip = document.getElementById("visual-tooltip");
  const statusEl = document.querySelector("site-status");
  const fpsEl = document.getElementById("hero-fps");
  const sectorEl = document.getElementById("hero-sector");
  const distEl = document.getElementById("hero-distance");
  const pills = [...document.querySelectorAll("[data-hero-target]")];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!canvas || !visual) return;

  let currentMode = "europa";

  function updateHudMeta(mode) {
    const meta = HERO_META[mode] || HERO_META.europa;
    if (sectorEl) sectorEl.textContent = meta.sector;
    if (distEl) distEl.textContent = meta.distance;
    pills.forEach((p) => p.classList.toggle("is-active", p.dataset.heroTarget === mode));
  }

  try {
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "default",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 120);
    let targetZoom = 7.4;
    let currentZoom = 7.4;
    camera.position.set(0, 0.2, currentZoom);

    // Lighting
    scene.add(new THREE.AmbientLight(0x8896c9, 1.35));
    const sunLight = new THREE.DirectionalLight(0xfff5e0, 2.8);
    sunLight.position.set(4.5, 2.8, 4.2);
    scene.add(sunLight);

    const rimLight = new THREE.PointLight(0x6ee7ff, 14, 14);
    rimLight.position.set(-4.2, -2.0, -1.8);
    scene.add(rimLight);

    const accentLight = new THREE.PointLight(0xc8ff6b, 9, 12);
    accentLight.position.set(2.4, 3.0, -2.2);
    scene.add(accentLight);

    // Main rotating planetary system
    const system = new THREE.Group();
    scene.add(system);

    const textures = {
      europa: createProceduralTexture("europa"),
      earth: createProceduralTexture("earth"),
      clouds: createProceduralTexture("clouds"),
      pulsar: createProceduralTexture("pulsar"),
      background: createProceduralTexture("background"),
    };

    // Planet core sphere
    const coreGeo = new THREE.SphereGeometry(1.18, 64, 48);
    const coreMat = new THREE.MeshStandardMaterial({
      map: textures.europa,
      roughness: 0.36,
      metalness: 0.15,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    system.add(core);

    // Cloud shell for Earth
    const clouds = new THREE.Mesh(
      new THREE.SphereGeometry(1.21, 48, 36),
      new THREE.MeshStandardMaterial({
        map: textures.clouds,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
      })
    );
    clouds.visible = false;
    system.add(clouds);

    // Atmospheric Fresnel glow
    const atmoMat = createAtmosphereMaterial(0x7cc8ff, 0.92, 3.0);
    const atmosphere = new THREE.Mesh(new THREE.SphereGeometry(1.34, 48, 36), atmoMat);
    system.add(atmosphere);

    // Subtle scientific lat/lon cage
    const cage = new THREE.Mesh(
      new THREE.SphereGeometry(1.52, 24, 14),
      new THREE.MeshBasicMaterial({
        color: 0x9f85ff,
        wireframe: true,
        transparent: true,
        opacity: 0.065,
      })
    );
    system.add(cage);

    // Orbital rings
    const ringPrimaryMat = new THREE.MeshBasicMaterial({
      color: 0xc8ff6b,
      transparent: true,
      opacity: 0.55,
    });
    const ringPrimary = new THREE.Mesh(new THREE.TorusGeometry(1.92, 0.008, 8, 220), ringPrimaryMat);
    ringPrimary.rotation.set(1.18, -0.25, 0.18);
    system.add(ringPrimary);

    const ringSecondaryMat = new THREE.MeshBasicMaterial({
      color: 0x6ee7ff,
      transparent: true,
      opacity: 0.28,
    });
    const ringSecondary = new THREE.Mesh(new THREE.TorusGeometry(2.26, 0.005, 8, 220), ringSecondaryMat);
    ringSecondary.rotation.set(1.32, 0.34, -0.15);
    system.add(ringSecondary);

    // Black hole accretion disk & photon ring (for Sagittarius A*)
    const bhGroup = new THREE.Group();
    const diskMat = createAccretionDiskMaterial();
    const disk = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 5.6), diskMat);
    disk.rotation.x = Math.PI * 0.43;
    bhGroup.add(disk);

    const photonHalo = new THREE.Mesh(
      new THREE.TorusGeometry(0.95, 0.075, 16, 128),
      new THREE.MeshBasicMaterial({
        color: 0xffc680,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
      })
    );
    bhGroup.add(photonHalo);

    const bhSphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.86, 48, 36),
      new THREE.MeshBasicMaterial({ color: 0x000000 })
    );
    bhGroup.add(bhSphere);
    bhGroup.visible = false;
    system.add(bhGroup);

    // Pulsar relativistic bipolar jets
    const pulsarGroup = new THREE.Group();
    const jetMat = createJetMaterial();
    const jetGeo = new THREE.CylinderGeometry(0.42, 0.04, 3.6, 28, 1, true);
    const jetTop = new THREE.Mesh(jetGeo, jetMat);
    jetTop.position.y = 2.15;
    const jetBottom = new THREE.Mesh(jetGeo, jetMat);
    jetBottom.rotation.z = Math.PI;
    jetBottom.position.y = -2.15;
    pulsarGroup.add(jetTop, jetBottom);

    const magRing1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.42, 0.012, 8, 120),
      new THREE.MeshBasicMaterial({ color: 0x6ee7ff, transparent: true, opacity: 0.48 })
    );
    magRing1.rotation.y = 0.6;
    const magRing2 = magRing1.clone();
    magRing2.rotation.y = -0.6;
    pulsarGroup.add(magRing1, magRing2);
    pulsarGroup.rotation.z = 0.46;
    pulsarGroup.visible = false;
    system.add(pulsarGroup);

    // Orbiting probe + moon
    const probe = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.095, 0),
      new THREE.MeshStandardMaterial({
        color: 0xeaffbd,
        emissive: 0xc8ff6b,
        emissiveIntensity: 1.5,
        roughness: 0.25,
        metalness: 0.6,
      })
    );
    system.add(probe);

    const moon = new THREE.Mesh(
      new THREE.SphereGeometry(0.085, 24, 18),
      new THREE.MeshStandardMaterial({
        color: 0xbec9e8,
        roughness: 0.78,
      })
    );
    system.add(moon);

    // Rich 3D spectral starfield
    const starCount = 1400;
    const starPos = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const spectral = [
      new THREE.Color(0x9bbcff),
      new THREE.Color(0xcad8ff),
      new THREE.Color(0xf8f7ff),
      new THREE.Color(0xfff1d6),
      new THREE.Color(0xffd2a1),
      new THREE.Color(0xc8ff6b),
    ];
    for (let i = 0; i < starCount; i++) {
      const r = 4.2 + Math.random() * 14;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.cos(phi);
      starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      const col = spectral[Math.floor(Math.random() * spectral.length)];
      starColors[i * 3] = col.r;
      starColors[i * 3 + 1] = col.g;
      starColors[i * 3 + 2] = col.b;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute("color", new THREE.BufferAttribute(starColors, 3));
    const starField = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({
        size: 0.042,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        sizeAttenuation: true,
      })
    );
    scene.add(starField);

    let pulse = 0;
    let warpAmount = 0;

    function applyMode(mode) {
      if (!HERO_META[mode]) mode = "europa";
      currentMode = mode;
      updateHudMeta(mode);

      core.visible = mode !== "sagittarius";
      clouds.visible = mode === "earth";
      bhGroup.visible = mode === "sagittarius";
      pulsarGroup.visible = mode === "pulsar";
      atmosphere.visible = mode !== "sagittarius";
      cage.visible = mode === "europa" || mode === "background";
      ringPrimary.visible = mode !== "sagittarius";
      ringSecondary.visible = mode !== "sagittarius";

      if (mode === "europa") {
        core.scale.setScalar(1);
        coreMat.map = textures.europa;
        coreMat.emissive.setHex(0x0c1c28);
        coreMat.emissiveIntensity = 0.5;
        coreMat.roughness = 0.34;
        atmoMat.uniforms.uColor.value.setHex(0x74d8ff);
        atmoMat.uniforms.uIntensity.value = 0.9;
        ringPrimaryMat.color.setHex(0xc8ff6b);
        ringSecondaryMat.color.setHex(0x6ee7ff);
      } else if (mode === "earth") {
        core.scale.setScalar(1);
        coreMat.map = textures.earth;
        coreMat.emissive.setHex(0x07182c);
        coreMat.emissiveIntensity = 0.4;
        coreMat.roughness = 0.52;
        atmoMat.uniforms.uColor.value.setHex(0x4ea8ff);
        atmoMat.uniforms.uIntensity.value = 1.05;
        ringPrimaryMat.color.setHex(0x6ee7ff);
        ringSecondaryMat.color.setHex(0xc8ff6b);
      } else if (mode === "pulsar") {
        core.scale.setScalar(0.54);
        coreMat.map = textures.pulsar;
        coreMat.emissive.setHex(0x74dfff);
        coreMat.emissiveIntensity = 1.3;
        coreMat.roughness = 0.2;
        atmoMat.uniforms.uColor.value.setHex(0x9b85ff);
        atmoMat.uniforms.uIntensity.value = 1.3;
        ringPrimaryMat.color.setHex(0xffb255);
        ringSecondaryMat.color.setHex(0x9f85ff);
      } else if (mode === "sagittarius") {
        ringPrimaryMat.color.setHex(0xffa95c);
      } else if (mode === "background") {
        core.scale.setScalar(1.06);
        coreMat.map = textures.background;
        coreMat.emissive.setHex(0x281e46);
        coreMat.emissiveIntensity = 0.65;
        coreMat.roughness = 0.6;
        atmoMat.uniforms.uColor.value.setHex(0xffb255);
        atmoMat.uniforms.uIntensity.value = 0.65;
        ringPrimaryMat.color.setHex(0x9f85ff);
        ringSecondaryMat.color.setHex(0xffb255);
      }

      coreMat.needsUpdate = true;
      pulse = 0.85;
    }

    // Bind switcher pills
    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        audio.select();
        applyMode(pill.dataset.heroTarget);
      });
    });

    window.addEventListener("orbital:focus", (event) => {
      const target = event.detail;
      const mapped = HERO_META[target] ? target : target === "enceladus" ? "europa" : target === "mars" ? "earth" : "europa";
      applyMode(mapped);
    });

    window.addEventListener("orbital:warp", () => {
      warpAmount = 1;
      pulse = 1;
    });

    // Zoom & Reset buttons
    document.getElementById("hero-zoom-in")?.addEventListener("click", () => {
      targetZoom = Math.max(4.4, targetZoom - 1.0);
      audio.tick();
    });
    document.getElementById("hero-zoom-out")?.addEventListener("click", () => {
      targetZoom = Math.min(11.5, targetZoom + 1.0);
      audio.tick();
    });
    document.getElementById("hero-reset")?.addEventListener("click", () => {
      targetZoom = 7.4;
      velX = 0;
      velY = 0;
      system.rotation.set(0.18, 0, 0);
      audio.tick();
    });

    // Smooth inertial drag rotation
    let dragging = false;
    let dragMoved = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0;
    let velY = 0;
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let hovered = null;

    visual.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      dragging = true;
      dragMoved = false;
      prevX = e.clientX;
      prevY = e.clientY;
      visual.setPointerCapture(e.pointerId);
    });

    visual.addEventListener("pointermove", (e) => {
      const bounds = visual.getBoundingClientRect();
      if (dragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        if (Math.abs(dx) + Math.abs(dy) > 2) dragMoved = true;
        velY = dx * 0.0065;
        velX = dy * 0.0045;
        system.rotation.y += velY;
        system.rotation.x = THREE.MathUtils.clamp(system.rotation.x + velX, -0.85, 0.85);
        prevX = e.clientX;
        prevY = e.clientY;
        if (tooltip) tooltip.hidden = true;
        return;
      }

      pointer.x = ((e.clientX - bounds.left) / bounds.width) * 2 - 1;
      pointer.y = -((e.clientY - bounds.top) / bounds.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const targets = [core, probe, moon, bhSphere].filter((o) => o.visible);
      const hit = raycaster.intersectObjects(targets, false)[0];
      hovered = hit ? hit.object : null;
      visual.classList.toggle("is-hovering", Boolean(hovered));

      if (hovered && tooltip) {
        const messages = new Map([
          [core, `${HERO_META[currentMode].label} · Klick zum Atlas`],
          [bhSphere, "Ereignishorizont — selbst Licht entkommt nicht."],
          [probe, "Forschungssonde · Klick zum Slingshot-Spiel"],
          [moon, "Begleitmond auf stabiler Kepler-Bahn"],
        ]);
        tooltip.textContent = messages.get(hovered) || "";
        tooltip.style.left = `${e.clientX - bounds.left}px`;
        tooltip.style.top = `${e.clientY - bounds.top}px`;
        tooltip.hidden = false;
      } else if (tooltip) {
        tooltip.hidden = true;
      }
    });

    visual.addEventListener("pointerup", () => {
      dragging = false;
    });
    visual.addEventListener("pointerleave", () => {
      dragging = false;
      hovered = null;
      visual.classList.remove("is-hovering");
      if (tooltip) tooltip.hidden = true;
    });

    visual.addEventListener("click", (e) => {
      if (dragMoved || e.target.closest("button")) return;
      if (hovered === probe) {
        document.getElementById("game")?.scrollIntoView({ behavior: "smooth" });
      } else if (hovered === core || hovered === bhSphere) {
        document.getElementById("atlas")?.scrollIntoView({ behavior: "smooth" });
      }
    });

    // Shift + Wheel zoom so normal page scroll is never hijacked
    visual.addEventListener(
      "wheel",
      (e) => {
        if (!e.shiftKey) return;
        e.preventDefault();
        targetZoom = THREE.MathUtils.clamp(targetZoom + e.deltaY * 0.004, 4.4, 11.5);
      },
      { passive: false }
    );

    const resizeObs = new ResizeObserver(() => {
      const { width, height } = visual.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    });
    resizeObs.observe(visual);

    applyMode("europa");
    system.rotation.x = 0.18;

    let frames = 0;
    let fpsTime = performance.now();
    const t0 = performance.now();

    function animate(now) {
      const t = (now - t0) * 0.001;
      frames++;
      if (now - fpsTime >= 600) {
        const fps = Math.round((frames * 1000) / (now - fpsTime));
        if (fpsEl) fpsEl.textContent = `${fps} FPS`;
        frames = 0;
        fpsTime = now;
      }

      if (!dragging) {
        velX *= 0.92;
        velY *= 0.92;
        system.rotation.y += 0.0018 + velY;
        system.rotation.x = THREE.MathUtils.clamp(system.rotation.x + velX, -0.85, 0.85);
      }

      core.rotation.y = t * 0.09;
      clouds.rotation.y = t * 0.13;
      pulsarGroup.rotation.y = t * 2.2;
      jetMat.uniforms.uTime.value = t;
      diskMat.uniforms.uTime.value = t;

      // Orbit probe and moon
      const pa = t * 0.65;
      probe.position.set(Math.cos(pa) * 1.92, Math.sin(pa) * 0.68, Math.sin(pa) * 1.78);
      probe.rotation.y = t * 2;
      probe.rotation.x = t * 1.4;

      const ma = -t * 0.38 + 1.8;
      moon.position.set(Math.cos(ma) * 2.26, Math.sin(ma) * 0.55, Math.sin(ma) * 2.15);

      // Warp zoom reaction
      warpAmount *= 0.94;
      starField.rotation.y = t * (0.012 + warpAmount * 0.16);
      starField.scale.setScalar(1 + warpAmount * 0.35);

      currentZoom += (targetZoom - currentZoom) * 0.08;
      camera.position.z = currentZoom - warpAmount * 1.5;

      pulse *= 0.92;
      const bounce = 1 + pulse * 0.08;
      atmosphere.scale.setScalar(bounce);
      bhGroup.scale.setScalar(bounce);

      renderer.render(scene, camera);
    }

    if (reduceMotion) {
      animate(performance.now());
    } else {
      renderer.setAnimationLoop(animate);
    }
  } catch (err) {
    console.warn("WebGL unavailable, switching to 2D fallback", err);
    if (statusEl) statusEl.mode = "fallback";
    initHero2DFallback(canvas, pills, updateHudMeta);
  }
}

function initHero2DFallback(canvas, pills, updateHudMeta) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  let color = "#6ee7ff";

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const m = pill.dataset.heroTarget;
      updateHudMeta(m);
      color = m === "sagittarius" ? "#ffb255" : m === "pulsar" ? "#9f85ff" : m === "earth" ? "#4ea8ff" : "#6ee7ff";
    });
  });

  function draw(now) {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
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
    const r = Math.min(w, h) * 0.24;
    const t = now * 0.001;

    const glow = ctx.createRadialGradient(cx, cy, r * 0.5, cx, cy, r * 1.9);
    glow.addColorStop(0, `${color}55`);
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 1.9, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(200, 255, 107, 0.55)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(cx, cy, r * 1.55, r * 0.45, -0.35, 0, Math.PI * 2);
    ctx.stroke();

    const sphere = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.35, r * 0.1, cx, cy, r);
    sphere.addColorStop(0, "#eef6ff");
    sphere.addColorStop(0.45, color);
    sphere.addColorStop(1, "#0a1120");
    ctx.fillStyle = sphere;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    const px = cx + Math.cos(t) * r * 1.55;
    const py = cy + Math.sin(t) * r * 0.45;
    ctx.fillStyle = "#c8ff6b";
    ctx.beginPath();
    ctx.arc(px, py, 5, 0, Math.PI * 2);
    ctx.fill();

    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}
