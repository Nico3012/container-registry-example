import { LitElement, html } from "../vendor/lit.js";
import { audio } from "./audio.js";

// Enhanced Lit Web Component for topbar status pill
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
    const label = online ? "WEBGL LIVE" : "2D FALLBACK";
    return html`
      <style>
        :host {
          display: inline-flex;
          font-family: ui-monospace, "Cascadia Code", "SFMono-Regular", Consolas, monospace;
          font-size: 9.5px;
          letter-spacing: 0.09em;
        }
        .pill {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          height: 32px;
          padding: 0 11px;
          border-radius: 999px;
          border: 1px solid ${online ? "rgba(200, 255, 107, 0.32)" : "rgba(255, 178, 85, 0.35)"};
          background: ${online ? "rgba(200, 255, 107, 0.07)" : "rgba(255, 178, 85, 0.08)"};
          color: ${online ? "#d7ff8d" : "#ffd093"};
          white-space: nowrap;
        }
        .dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: ${online ? "#c8ff6b" : "#ffb255"};
          box-shadow: 0 0 10px ${online ? "rgba(200, 255, 107, 0.85)" : "rgba(255, 178, 85, 0.8)"};
        }
      </style>
      <div class="pill" role="status">
        <span class="dot" aria-hidden="true"></span>
        <span>${label}</span>
      </div>
    `;
  }
}

if (!customElements.get("site-status")) {
  customElements.define("site-status", SiteStatus);
}

// Global background parallax starfield with shooting stars
export function initAmbientStarfield() {
  const canvas = document.getElementById("bg-starfield");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  let stars = [];
  let meteors = [];
  let warpBoost = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(180, Math.max(80, Math.floor((width * height) / 11000)));
    const palette = ["#f3f1ea", "#cfe4ff", "#ffe5be", "#d5c8ff", "#c8ff6b"];
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.45 + Math.random() * 1.45,
      depth: 0.12 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      speed: 0.6 + Math.random() * 1.4,
      color: palette[Math.floor(Math.random() * palette.length)],
    }));
  }

  function spawnMeteor() {
    if (meteors.length > 1 || reduceMotion) return;
    meteors.push({
      x: Math.random() * width * 0.8 + width * 0.1,
      y: Math.random() * height * 0.35,
      vx: 7 + Math.random() * 5,
      vy: 3.5 + Math.random() * 2.5,
      life: 1,
      len: 90 + Math.random() * 90,
    });
  }

  window.addEventListener("orbital:warp", () => {
    warpBoost = 1;
  });

  let last = performance.now();
  function render(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const scrollY = window.scrollY;
    const t = now * 0.001;
    warpBoost = Math.max(0, warpBoost - dt * 0.85);

    ctx.clearRect(0, 0, width, height);

    const cx = width * 0.5;
    const cy = height * 0.5;

    for (const s of stars) {
      const py = ((s.y - scrollY * s.depth * 0.14) % height + height) % height;
      const alpha = 0.28 + 0.55 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));

      if (warpBoost > 0.04) {
        const dx = s.x - cx;
        const dy = py - cy;
        const stretch = 1 + warpBoost * 0.34 * s.depth;
        ctx.strokeStyle = s.color;
        ctx.globalAlpha = Math.min(1, alpha + warpBoost * 0.45);
        ctx.lineWidth = s.r * (1 + warpBoost * 0.8);
        ctx.beginPath();
        ctx.moveTo(s.x, py);
        ctx.lineTo(cx + dx * stretch, cy + dy * stretch);
        ctx.stroke();
      } else {
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, py, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (Math.random() < 0.0035) spawnMeteor();
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.x += m.vx;
      m.y += m.vy;
      m.life -= dt * 1.1;
      if (m.life <= 0) {
        meteors.splice(i, 1);
        continue;
      }
      const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.len, m.y - m.len * (m.vy / m.vx));
      grad.addColorStop(0, `rgba(220, 245, 255, ${m.life * 0.85})`);
      grad.addColorStop(1, "rgba(110, 231, 255, 0)");
      ctx.globalAlpha = 1;
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(m.x - m.len, m.y - m.len * (m.vy / m.vx));
      ctx.stroke();
    }

    ctx.globalAlpha = 1;
    if (!reduceMotion) requestAnimationFrame(render);
  }

  window.addEventListener("resize", resize);
  resize();
  if (reduceMotion) {
    render(performance.now());
  } else {
    requestAnimationFrame(render);
  }
}

// Warp visual + audio burst
export function triggerWarp() {
  const overlay = document.getElementById("warp-overlay");
  audio.warp();
  window.dispatchEvent(new CustomEvent("orbital:warp"));
  if (overlay) {
    overlay.classList.add("is-active");
    window.setTimeout(() => overlay.classList.remove("is-active"), 520);
  }
}

// Global UI chrome: audio button, progress bar, pointer glow, reveals, scroll-spy, counters
export function initGlobalUI() {
  document.body.classList.add("js-ready");

  const audioBtn = document.getElementById("audio-toggle");
  const audioLabel = document.getElementById("audio-label");
  if (audioBtn) {
    audioBtn.addEventListener("click", () => {
      const active = audio.toggle();
      audioBtn.setAttribute("aria-pressed", String(active));
      if (audioLabel) audioLabel.textContent = active ? "TON EIN" : "TON AUS";
    });
  }

  const warpBtn = document.getElementById("hero-warp-btn");
  if (warpBtn) {
    warpBtn.addEventListener("click", triggerWarp);
  }

  // Reading progress + topbar shadow
  const progressBar = document.getElementById("reading-progress");
  const topbar = document.getElementById("topbar");
  let scrollPending = false;
  window.addEventListener(
    "scroll",
    () => {
      if (scrollPending) return;
      scrollPending = true;
      requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const p = scrollable > 0 ? window.scrollY / scrollable : 0;
        if (progressBar) progressBar.style.transform = `scaleX(${p})`;
        if (topbar) topbar.classList.toggle("is-scrolled", window.scrollY > 36);
        scrollPending = false;
      });
    },
    { passive: true }
  );

  // Desktop pointer glow
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let pending = false;
    let px = 0;
    let py = 0;
    window.addEventListener(
      "pointermove",
      (event) => {
        px = event.clientX;
        py = event.clientY;
        if (pending) return;
        pending = true;
        requestAnimationFrame(() => {
          document.documentElement.style.setProperty("--pointer-x", `${px}px`);
          document.documentElement.style.setProperty("--pointer-y", `${py}px`);
          pending = false;
        });
      },
      { passive: true }
    );
  }

  // Reveal observer
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revObs = new IntersectionObserver(
      (entries, obs) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-visible");
          obs.unobserve(e.target);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    reveals.forEach((el) => revObs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // Animated metric counters
  const counters = document.querySelectorAll("[data-count]");
  const fmtDe = (val, dec) =>
    new Intl.NumberFormat("de-DE", {
      minimumFractionDigits: dec,
      maximumFractionDigits: dec,
    }).format(val);

  if ("IntersectionObserver" in window) {
    const countObs = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          const target = Number(el.dataset.count);
          const decimals = Number(el.dataset.decimals || 0);
          const suffix = el.dataset.suffix || "";
          const start = performance.now();
          const duration = 900;

          const tick = (now) => {
            const k = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - k, 3);
            el.textContent = `${fmtDe(target * eased, decimals)}${suffix}`;
            if (k < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          obs.unobserve(el);
        }
      },
      { threshold: 0.4 }
    );
    counters.forEach((el) => countObs.observe(el));
  }

  // Nav scroll-spy
  const navLinks = [...document.querySelectorAll(".site-nav a")];
  if ("IntersectionObserver" in window && navLinks.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          for (const link of navLinks) {
            link.classList.toggle("is-current", link.hash === `#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );
    navLinks.forEach((link) => {
      const target = document.querySelector(link.hash);
      if (target) spy.observe(target);
    });
  }
}

// Command Palette (Ctrl+K / Cmd+K)
export function initCommandPalette() {
  const backdrop = document.getElementById("cmd-backdrop");
  const input = document.getElementById("cmd-input");
  const list = document.getElementById("cmd-list");
  const trigger = document.getElementById("cmd-trigger");
  if (!backdrop || !input || !list) return;

  const commands = [
    { label: "3D-Observatorium (Start)", hint: "NAVIGATION", action: () => scrollToId("#top") },
    { label: "Kosmischer Maßstab (10⁻¹⁵ – 10²⁷ m)", hint: "SEKTION 01", action: () => scrollToId("#scale") },
    { label: "Kosmischer Atlas (6 Ziele)", hint: "SEKTION 02", action: () => scrollToId("#atlas") },
    { label: "Gravitationslabor & Schwarzes Loch", hint: "SEKTION 03", action: () => scrollToId("#lab") },
    { label: "Live-Sonnensystem-Orrery", hint: "SEKTION 04", action: () => scrollToId("#orrery") },
    { label: "Spiel starten: SLINGSHOT", hint: "SPIEL", action: () => scrollToId("#game") },
    { label: "Kosmischer Wissenscheck (Quiz)", hint: "QUIZ", action: () => scrollToId("#quiz") },
    { label: "Eine Ebene tiefer (Fakten)", hint: "WISSEN", action: () => scrollToId("#deep-dive") },
    { label: "3D-Ziel: Europa (Eismond)", hint: "3D-MODELL", action: () => focusHero("europa") },
    { label: "3D-Ziel: Erde (Kontinente & Wolken)", hint: "3D-MODELL", action: () => focusHero("earth") },
    { label: "3D-Ziel: Pulsar (Relativistische Jets)", hint: "3D-MODELL", action: () => focusHero("pulsar") },
    { label: "3D-Ziel: Sagittarius A* (Schwarzes Loch)", hint: "3D-MODELL", action: () => focusHero("sagittarius") },
    { label: "3D-Ziel: Kosmischer Mikrowellen-Nachhall", hint: "3D-MODELL", action: () => focusHero("background") },
    { label: "Hyper-Warp-Sprung auslösen", hint: "EFFEKT", action: () => triggerWarp() },
    {
      label: "Kosmischen Sound umschalten",
      hint: "AUDIO",
      action: () => document.getElementById("audio-toggle")?.click(),
    },
  ];

  let filtered = [...commands];
  let selectedIdx = 0;

  function scrollToId(hash) {
    document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
  }

  function focusHero(key) {
    window.dispatchEvent(new CustomEvent("orbital:focus", { detail: key }));
    scrollToId("#top");
  }

  function render() {
    list.innerHTML = "";
    if (!filtered.length) {
      const empty = document.createElement("div");
      empty.className = "cmd-option";
      empty.textContent = "Kein Treffer gefunden.";
      list.appendChild(empty);
      return;
    }
    filtered.forEach((cmd, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cmd-option${idx === selectedIdx ? " is-selected" : ""}`;
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", String(idx === selectedIdx));
      btn.innerHTML = `<span>${cmd.label}</span><small>${cmd.hint}</small>`;
      btn.addEventListener("pointerenter", () => {
        selectedIdx = idx;
        render();
      });
      btn.addEventListener("click", () => {
        close();
        audio.select();
        cmd.action();
      });
      list.appendChild(btn);
    });
  }

  function open() {
    backdrop.hidden = false;
    input.value = "";
    filtered = [...commands];
    selectedIdx = 0;
    render();
    audio.tick();
    window.setTimeout(() => input.focus(), 10);
  }

  function close() {
    backdrop.hidden = true;
  }

  trigger?.addEventListener("click", open);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) close();
  });

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    filtered = commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
    );
    selectedIdx = 0;
    render();
  });

  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (backdrop.hidden) open();
      else close();
      return;
    }
    if (backdrop.hidden) return;
    if (e.key === "Escape") {
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      selectedIdx = (selectedIdx + 1) % Math.max(1, filtered.length);
      render();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      selectedIdx = (selectedIdx - 1 + filtered.length) % Math.max(1, filtered.length);
      render();
    } else if (e.key === "Enter" && filtered[selectedIdx]) {
      e.preventDefault();
      const cmd = filtered[selectedIdx];
      close();
      audio.select();
      cmd.action();
    }
  });
}
