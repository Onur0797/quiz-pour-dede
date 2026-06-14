// ── Questions ─────────────────────────────────────────────────
const questions = [
  {
    text: "Quel animal dois-tu voir pour savoir que tu es bientôt arrivée à destination ?",
    choices: ["Chameau", "Baleine", "Tortue", "Dauphin"],
    correct: 2,
  },
  {
    text: "Comment s'appelait l'Ouragan qui est passé sur la Guadeloupe en 2022 ?",
    choices: ["Katrina", "Fiona", "Florence", "La réponse D"],
    correct: 1,
  },
  {
    text: "Quelle est l'offrande de la mer à Kim K à Gwada ?",
    choices: [
      "Une dent de requin",
      "Une bouteille de punch coco",
      "Un tuba",
      "Des lunettes de soleil",
    ],
    correct: 3,
  },
];

const letters = ["a", "b", "c", "d"];
let current = 0;
let answered = false;

const qIndexEl = document.getElementById("q-index");
const qTextEl = document.getElementById("q-text");
const choicesEl = document.getElementById("choices-container");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const pbarFill = document.getElementById("pbar-fill");
const pbarLabel = document.getElementById("pbar-label");

// ── Render question ───────────────────────────────────────────
function renderQuestion() {
  const q = questions[current];
  answered = false;

  qIndexEl.textContent = String(current + 1).padStart(2, "0");
  qTextEl.textContent = q.text;

  feedbackEl.className = "q-feedback";
  feedbackEl.innerHTML = "";
  nextBtn.style.display = "none";

  pbarFill.style.width = `${(current / questions.length) * 100 + 5}%`;
  pbarLabel.textContent = `Question ${current + 1} sur ${questions.length}`;

  choicesEl.innerHTML = "";
  q.choices.forEach((choice, i) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.innerHTML = `
      <span class="c-letter">${letters[i]}</span>
      <span class="c-text">${choice}</span>
    `;
    btn.addEventListener("click", () => handleAnswer(i, btn));
    choicesEl.appendChild(btn);
  });
}

// ── Handle answer ─────────────────────────────────────────────
function handleAnswer(index, btn) {
  if (answered) return;
  answered = true;

  document.querySelectorAll(".choice-btn").forEach((b) => (b.disabled = true));

  if (index === questions[current].correct) {
    btn.classList.add("correct");
    feedbackEl.className = "q-feedback ok";
    feedbackEl.innerHTML = "✓ Trop forte Dédé !";
    pbarFill.style.width = `${((current + 1) / questions.length) * 100}%`;
    nextBtn.textContent =
      current < questions.length - 1
        ? "Continuer"
        : "J'ai une nouvelle pour toi...";
    nextBtn.style.display = "block";
  } else {
    btn.classList.add("wrong");
    feedbackEl.className = "q-feedback err";
    feedbackEl.innerHTML = "✗ Nul Dédé nul... on reprend depuis le début !";
    setTimeout(() => {
      current = 0;
      renderQuestion();
    }, 2200);
  }
}

nextBtn.addEventListener("click", () => {
  current++;
  if (current < questions.length) {
    renderQuestion();
  } else {
    showSuccess();
  }
});

// ── Show success ──────────────────────────────────────────────
function showSuccess() {
  document.getElementById("page-quiz").style.display = "none";
  document.getElementById("page-success").style.display = "flex";
}

// ── Init ──────────────────────────────────────────────────────
renderQuestion();
