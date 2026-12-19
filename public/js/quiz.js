import { audio } from "./audio.js";

const QUESTIONS = [
  {
    difficulty: "EINSTIEG",
    question: "Wenn die Sonne plötzlich durch ein schwarzes Loch gleicher Masse ersetzt würde: Was geschieht mit der Erde?",
    answers: [
      "Sie würde sofort hineingezogen.",
      "Sie bliebe zunächst auf fast derselben Umlaufbahn.",
      "Sie würde aus dem Sonnensystem geschleudert.",
    ],
    correct: 1,
    explanation: "Die Schwerkraft in großer Entfernung hängt nur von der Masse ab. Die Erde kreiste weiter — allerdings im tiefsten Dunkeln.",
  },
  {
    difficulty: "EINSTIEG",
    question: "Ein siderischer Tag auf der Venus dauert länger als ihr Jahr. Stimmt das?",
    answers: [
      "Ja — eine Rotation dauert 243 Erdentage, ein Umlauf nur 225.",
      "Nein — Venus dreht sich viel schneller als die Erde.",
      "Nein — Venus rotiert überhaupt nicht.",
    ],
    correct: 0,
    explanation: "Weil Venus extrem langsam und rückwärts rotiert, ist ihr siderischer Tag tatsächlich länger als ihr ganzes Jahr.",
  },
  {
    difficulty: "MITTEL",
    question: "Wie lange braucht das Sonnenlicht ungefähr, um die Erde zu erreichen?",
    answers: ["Etwa 1,3 Sekunden", "Etwa 8 Minuten und 20 Sekunden", "Etwa 42 Minuten"],
    correct: 1,
    explanation: "Die Sonne ist rund 150 Mio. km entfernt. Bei 299.792 km/s dauert die Reise exakt rund 8 Minuten 20 Sekunden.",
  },
  {
    difficulty: "MITTEL",
    question: "Was misst die kosmische Mikrowellen-Hintergrundstrahlung (CMB)?",
    answers: [
      "Das älteste Licht aus der Zeit ~380.000 Jahre nach dem Urknall.",
      "Die Wärmestrahlung aller Galaxien in der Milchstraße.",
      "Radiosignale aus dem Zentrum von Jupiter.",
    ],
    correct: 0,
    explanation: "Vorher war der Kosmos ein undurchsichtiges Plasma. Als sich Atome bildeten, wurde Licht frei — wir sehen sein abgekühltes Echo heute.",
  },
  {
    difficulty: "FORTGESCHRITTEN",
    question: "Warum sind Astronauten auf der ISS schwerelos?",
    answers: [
      "Dort gibt es fast keine Erdanziehung mehr.",
      "Sie befinden sich im permanenten freien Fall um die Erde.",
      "Die Atmosphäre stößt sie nach außen ab.",
    ],
    correct: 1,
    explanation: "In 400 km Höhe wirkt noch rund 90 % der Erdanziehung! Weil die ISS seitlich mit ~28.000 km/h rast, fällt sie ständig an der Erde vorbei.",
  },
  {
    difficulty: "FORTGESCHRITTEN",
    question: "Ungefähr wie viel Prozent unseres Universums besteht aus normaler, sichtbarer Atom-Materie?",
    answers: ["Rund 72 %", "Rund 38 %", "Nur etwa 5 %"],
    correct: 2,
    explanation: "Erstaunlich, aber wahr: ~68 % sind Dunkle Energie, ~27 % Dunkle Materie — und alles, was wir kennen (Sterne, Planeten, du und ich), sind nur ~5 %!",
  },
  {
    difficulty: "PROFI",
    question: "Wo befindet sich das James-Webb-Weltraumteleskop?",
    answers: [
      "In einer niedrigen Erdumlaufbahn nahe der ISS.",
      "Am Sonne-Erde-Lagrange-Punkt L₂, rund 1,5 Mio. km entfernt.",
      "Auf der dunklen Seite des Mondes.",
    ],
    correct: 1,
    explanation: "Am L₂ bleiben Sonne, Erde und Mond auf derselben Seite. So kann Webbs riesiger Sonnenschutz die Infrarot-Instrumente eiskalt halten.",
  },
];

function getRank(score, total) {
  const ratio = score / total;
  if (ratio === 1) return "Kosmischer Großmeister";
  if (ratio >= 0.7) return "Astrophysik-Pionier";
  if (ratio >= 0.4) return "Orbital-Pilot";
  return "Sternen-Lehrling";
}

export function initQuiz() {
  const optionsEl = document.getElementById("quiz-options");
  const feedbackEl = document.getElementById("quiz-feedback");
  const nextBtn = document.getElementById("quiz-next");
  const confettiCanvas = document.getElementById("quiz-confetti");
  if (!optionsEl || !feedbackEl || !nextBtn) return;

  const cCtx = confettiCanvas?.getContext("2d");
  let particles = [];

  function burstConfetti() {
    if (!confettiCanvas || !cCtx) return;
    const w = confettiCanvas.clientWidth;
    const h = confettiCanvas.clientHeight;
    confettiCanvas.width = w;
    confettiCanvas.height = h;
    const colors = ["#c8ff6b", "#6ee7ff", "#9f85ff", "#ffb255"];
    for (let i = 0; i < 36; i++) {
      particles.push({
        x: w * 0.5,
        y: h * 0.35,
        vx: (Math.random() - 0.5) * 420,
        vy: -Math.random() * 240 - 40,
        life: 1,
        color: colors[i % colors.length],
        r: 2.5 + Math.random() * 3,
      });
    }
    requestAnimationFrame(drawConfetti);
  }

  function drawConfetti() {
    if (!confettiCanvas || !cCtx || !particles.length) return;
    cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.vy += 9.5;
      p.x += p.vx * 0.016;
      p.y += p.vy * 0.016;
      p.life -= 0.022;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      cCtx.globalAlpha = p.life;
      cCtx.fillStyle = p.color;
      cCtx.beginPath();
      cCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      cCtx.fill();
    }
    cCtx.globalAlpha = 1;
    if (particles.length) requestAnimationFrame(drawConfetti);
    else cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }

  let index = 0;
  let score = 0;
  let streak = 0;
  let answered = false;
  let finished = false;

  function updateSidebar() {
    document.getElementById("quiz-score-large").textContent = String(score).padStart(2, "0");
    document.getElementById("quiz-streak").textContent = `${streak}×`;
    document.getElementById("quiz-rank").textContent = getRank(score, QUESTIONS.length);
  }

  function render() {
    const q = QUESTIONS[index];
    answered = false;
    finished = false;
    optionsEl.hidden = false;
    document.getElementById("quiz-step").textContent =
      `FRAGE ${String(index + 1).padStart(2, "0")} / ${String(QUESTIONS.length).padStart(2, "0")}`;
    document.getElementById("quiz-difficulty").textContent = q.difficulty;
    document.getElementById("quiz-progress-fill").style.width = `${((index + 1) / QUESTIONS.length) * 100}%`;
    document.getElementById("quiz-question").textContent = q.question;
    feedbackEl.textContent = "";
    feedbackEl.className = "quiz-feedback";
    nextBtn.hidden = true;
    nextBtn.querySelector("span:first-child").textContent =
      index === QUESTIONS.length - 1 ? "Auswertung zeigen" : "Nächste Frage";

    optionsEl.innerHTML = "";
    const letters = ["A", "B", "C"];
    q.answers.forEach((ans, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.innerHTML = `<span class="opt-key">${letters[i]}</span><span>${ans}</span>`;
      btn.addEventListener("click", () => choose(i, btn));
      optionsEl.appendChild(btn);
    });
    updateSidebar();
  }

  function choose(answerIdx, btn) {
    if (answered) return;
    answered = true;
    const q = QUESTIONS[index];
    const ok = answerIdx === q.correct;

    if (ok) {
      score += 1;
      streak += 1;
      audio.star(streak);
      burstConfetti();
    } else {
      streak = 0;
      audio.wrong();
    }

    [...optionsEl.querySelectorAll(".quiz-option")].forEach((b, i) => {
      b.disabled = true;
      if (i === q.correct) b.classList.add("is-correct");
    });
    if (!ok) btn.classList.add("is-wrong");

    feedbackEl.textContent = `${ok ? "✓ Richtig! " : "✕ Nicht ganz: "}${q.explanation}`;
    feedbackEl.className = `quiz-feedback ${ok ? "is-correct" : "is-wrong"}`;
    nextBtn.hidden = false;
    updateSidebar();
  }

  nextBtn.addEventListener("click", () => {
    if (finished) {
      index = 0;
      score = 0;
      streak = 0;
      render();
      return;
    }
    if (index < QUESTIONS.length - 1) {
      index += 1;
      audio.select();
      render();
      return;
    }
    finished = true;
    optionsEl.hidden = true;
    document.getElementById("quiz-step").textContent = "MISSION ABGESCHLOSSEN";
    document.getElementById("quiz-difficulty").textContent = getRank(score, QUESTIONS.length).toUpperCase();
    document.getElementById("quiz-question").textContent =
      score === QUESTIONS.length
        ? "Perfekte Landung! Du hast alle Fragen geknackt."
        : `${score} von ${QUESTIONS.length} richtig — starker Flug!`;
    feedbackEl.className = "quiz-feedback is-correct";
    feedbackEl.textContent = "Dein neuer Rang: " + getRank(score, QUESTIONS.length) + ". Neugier bleibt der beste Antrieb ins Universum.";
    nextBtn.querySelector("span:first-child").textContent = "Nochmal spielen";
    if (score >= 5) burstConfetti();
  });

  render();
}
