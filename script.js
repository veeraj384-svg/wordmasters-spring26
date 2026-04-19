// ============ WORD DATA ============
const WORDS = [
  { word: "sect", pos: "noun",
    def: "A group of people with distinct religious, political, or philosophical beliefs, often a smaller offshoot of a larger group.",
    ex: "The philosopher founded a small sect devoted to the study of ancient logic." },
  { word: "repeal", pos: "verb",
    def: "To officially revoke or cancel a law or formal decision.",
    ex: "Lawmakers voted to repeal the outdated statute after decades of disuse." },
  { word: "sallow", pos: "adjective",
    def: "Of a person's complexion — having an unhealthy yellowish or pale brown color.",
    ex: "After weeks indoors, her once-bright face looked drawn and sallow." },
  { word: "zeal", pos: "noun",
    def: "Great energy or enthusiasm in pursuit of a cause or an objective.",
    ex: "He tackled the new project with the zeal of a lifelong believer." },
  { word: "deteriorate", pos: "verb",
    def: "To become progressively worse in quality, condition, or value.",
    ex: "The abandoned house began to deteriorate within a single winter." },
  { word: "elusive", pos: "adjective",
    def: "Difficult to find, catch, define, or achieve.",
    ex: "A clear answer to the riddle proved frustratingly elusive." },
  { word: "clique", pos: "noun",
    def: "A small, exclusive group of people who share interests and keep others out.",
    ex: "A tight clique of engineers dominated every design meeting." },
  { word: "spurn", pos: "verb",
    def: "To reject with contempt or disdain.",
    ex: "She did not hesitate to spurn his half-hearted apology." },
  { word: "fallow", pos: "adjective",
    def: "Of farmland — plowed but left unseeded for a season; more broadly, inactive or unused.",
    ex: "The field lay fallow for a year so the soil could recover." },
  { word: "pluck", pos: "noun / verb",
    def: "Spirited courage and determination; also, to pull something sharply from a place.",
    ex: "It took real pluck for the rookie to challenge the champion on stage." },
  { word: "withdraw", pos: "verb",
    def: "To remove, take back, or retreat from a place, activity, or commitment.",
    ex: "He chose to withdraw from the race after an injury in training." },
  { word: "ruddy", pos: "adjective",
    def: "Having a healthy, reddish color — especially of the face.",
    ex: "The farmer's ruddy cheeks hinted at years of outdoor work." },
  { word: "brink", pos: "noun",
    def: "The very edge of something — a cliff, a moment, or a decisive change.",
    ex: "The negotiations teetered on the brink of collapse all night." },
  { word: "neglect", pos: "verb / noun",
    def: "To fail to care for or attend to properly; the state of being uncared for.",
    ex: "Years of neglect had left the garden choked with weeds." },
  { word: "dormant", pos: "adjective",
    def: "Temporarily inactive or asleep, but capable of becoming active again.",
    ex: "The volcano had been dormant for over a century before it rumbled back to life." },
  { word: "clamor", pos: "noun / verb",
    def: "A loud, insistent noise or outcry; to demand something noisily.",
    ex: "The crowd raised a clamor for the encore long after the lights came up." },
  { word: "pursue", pos: "verb",
    def: "To follow, chase, or work steadily toward a goal.",
    ex: "She left her steady job to pursue a career in documentary film." },
  { word: "tepid", pos: "adjective",
    def: "Only slightly warm; by extension, lacking enthusiasm or conviction.",
    ex: "His tepid response made it clear he wasn't really interested." },
  { word: "flaw", pos: "noun",
    def: "A mark, weakness, or imperfection that mars something otherwise whole.",
    ex: "A tiny flaw in the diamond was visible only under the jeweler's loupe." },
  { word: "prohibit", pos: "verb",
    def: "To formally forbid an action or thing by authority or rule.",
    ex: "The new policy will prohibit phones in every classroom." },
  { word: "ashen", pos: "adjective",
    def: "Pale gray, like ashes; often describing a face drained of color by shock or illness.",
    ex: "He went ashen the moment he saw the envelope on the table." },
  { word: "fluctuation", pos: "noun",
    def: "An irregular rising and falling in number, amount, or level.",
    ex: "Traders watched every fluctuation in the market with quiet dread." },
  { word: "reject", pos: "verb",
    def: "To refuse to accept, consider, or use something.",
    ex: "The editor had to reject the manuscript despite its promising premise." },
  { word: "immobile", pos: "adjective",
    def: "Not moving; incapable of movement.",
    ex: "Frozen by surprise, she stood immobile in the doorway." },
  { word: "clangor", pos: "noun",
    def: "A loud, resonant, often jarring noise — especially of metal striking metal.",
    ex: "The clangor of the blacksmith's hammer filled the narrow alley." },
];

// ============ STATE ============
const STORAGE_KEY = "wordmasters-spring26-v1";
const state = loadState();

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return {
      status: saved.status || {}, // word -> "learning" | "mastered"
      route: "home",
      studyIdx: 0,
    };
  } catch {
    return { status: {}, route: "home", studyIdx: 0 };
  }
}
function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ status: state.status }));
  } catch {}
}

// ============ ROUTING ============
const view = document.getElementById("view");

function go(route) {
  state.route = route;
  document.querySelectorAll(".nav-link").forEach(n => {
    n.classList.toggle("active", n.dataset.route === route);
  });
  render();
}

function render() {
  const tpl = document.getElementById("tpl-" + state.route);
  view.innerHTML = "";
  view.appendChild(tpl.content.cloneNode(true));
  view.firstElementChild.classList.add("fade-in");

  if (state.route === "home") mountHome();
  if (state.route === "study") mountStudy();
  if (state.route === "quiz") mountQuiz();
  if (state.route === "match") mountMatch();

  updateMeta();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateMeta() {
  const mastered = Object.values(state.status).filter(s => s === "mastered").length;
  document.getElementById("meta-mastered").textContent = mastered;
  const hero = document.getElementById("hero-progress");
  if (hero) hero.textContent = Math.round((mastered / WORDS.length) * 100) + "%";
}

// ============ HOME ============
function mountHome() {
  const grid = document.getElementById("word-grid");
  WORDS.forEach((w, i) => {
    const card = document.createElement("div");
    card.className = "word-card" + (state.status[w.word] === "mastered" ? " mastered" : "");
    card.innerHTML = `
      <div class="word-card-num">Word ${String(i + 1).padStart(2, "0")}</div>
      <div class="word-card-word">${w.word}</div>
      <div class="word-card-pos">${w.pos}</div>
      <div class="word-card-def">${w.def}</div>
    `;
    card.addEventListener("click", () => card.classList.toggle("open"));
    grid.appendChild(card);
  });
}

// ============ STUDY ============
function mountStudy() {
  const flash = document.getElementById("flash");
  const idxEl = document.getElementById("flash-idx");
  const wordEl = document.getElementById("flash-word");
  const posEl = document.getElementById("flash-pos");
  const defEl = document.getElementById("flash-def");
  const exEl = document.getElementById("flash-ex");
  const bar = document.getElementById("study-bar");
  const count = document.getElementById("study-count");
  const markLearn = document.getElementById("mark-learning");
  const markMaster = document.getElementById("mark-mastered");

  function renderCard() {
    const w = WORDS[state.studyIdx];
    flash.classList.remove("flipped");
    idxEl.textContent = `${state.studyIdx + 1} / ${WORDS.length}`;
    wordEl.textContent = w.word;
    posEl.textContent = w.pos;
    defEl.textContent = w.def;
    exEl.textContent = w.ex;

    const s = state.status[w.word];
    markLearn.classList.toggle("active-learn", s === "learning");
    markMaster.classList.toggle("active-master", s === "mastered");

    const mastered = Object.values(state.status).filter(s => s === "mastered").length;
    bar.style.width = (mastered / WORDS.length * 100) + "%";
    count.textContent = mastered;
  }

  flash.addEventListener("click", () => flash.classList.toggle("flipped"));
  document.getElementById("prev-card").addEventListener("click", e => {
    e.stopPropagation();
    state.studyIdx = (state.studyIdx - 1 + WORDS.length) % WORDS.length;
    renderCard();
  });
  document.getElementById("next-card").addEventListener("click", e => {
    e.stopPropagation();
    state.studyIdx = (state.studyIdx + 1) % WORDS.length;
    renderCard();
  });
  markLearn.addEventListener("click", () => {
    const w = WORDS[state.studyIdx];
    state.status[w.word] = state.status[w.word] === "learning" ? undefined : "learning";
    if (!state.status[w.word]) delete state.status[w.word];
    saveState(); renderCard(); updateMeta();
  });
  markMaster.addEventListener("click", () => {
    const w = WORDS[state.studyIdx];
    state.status[w.word] = state.status[w.word] === "mastered" ? undefined : "mastered";
    if (!state.status[w.word]) delete state.status[w.word];
    saveState(); renderCard(); updateMeta();
    if (state.status[w.word] === "mastered") {
      setTimeout(() => {
        state.studyIdx = (state.studyIdx + 1) % WORDS.length;
        renderCard();
      }, 350);
    }
  });

  document.addEventListener("keydown", studyKeys);
  renderCard();
}

function studyKeys(e) {
  if (state.route !== "study") return;
  if (e.key === "ArrowRight") document.getElementById("next-card")?.click();
  if (e.key === "ArrowLeft") document.getElementById("prev-card")?.click();
  if (e.key === " ") { e.preventDefault(); document.getElementById("flash")?.classList.toggle("flipped"); }
}

// ============ QUIZ ============
const QUIZ_LEN = 10;
let quizDeck = [];
let quizIdx = 0;
let quizScore = 0;

function mountQuiz() {
  quizDeck = buildQuizDeck();
  quizIdx = 0;
  quizScore = 0;

  document.getElementById("q-total").textContent = QUIZ_LEN;
  renderQuizQuestion();
}

function buildQuizDeck() {
  const shuffled = shuffle([...WORDS]).slice(0, QUIZ_LEN);
  return shuffled.map(target => {
    const distractors = shuffle(WORDS.filter(w => w.word !== target.word)).slice(0, 3);
    const options = shuffle([target, ...distractors]);
    return { target, options };
  });
}

function renderQuizQuestion() {
  if (quizIdx >= QUIZ_LEN) return renderQuizResult();

  const { target, options } = quizDeck[quizIdx];
  document.getElementById("q-idx").textContent = quizIdx + 1;
  document.getElementById("q-score").textContent = quizScore;
  document.getElementById("q-prompt").textContent = target.def;

  const wrap = document.getElementById("q-options");
  wrap.innerHTML = "";
  const keys = ["A", "B", "C", "D"];
  options.forEach((opt, i) => {
    const b = document.createElement("button");
    b.className = "quiz-option";
    b.innerHTML = `<span class="opt-key">${keys[i]}</span><span>${opt.word}</span>`;
    b.addEventListener("click", () => answerQuiz(b, opt, target));
    wrap.appendChild(b);
  });

  const feedback = document.getElementById("q-feedback");
  feedback.textContent = "";
  feedback.className = "q-feedback";
  document.getElementById("q-next").hidden = true;
}

function answerQuiz(btn, chosen, target) {
  const buttons = [...document.querySelectorAll(".quiz-option")];
  buttons.forEach(b => b.disabled = true);
  const correct = chosen.word === target.word;
  if (correct) {
    btn.classList.add("correct");
    quizScore++;
    document.getElementById("q-feedback").textContent = "Nice — " + target.word + " " + target.pos;
    document.getElementById("q-feedback").classList.add("good");
  } else {
    btn.classList.add("wrong");
    buttons.forEach(b => {
      if (b.textContent.trim().endsWith(target.word)) b.classList.add("correct");
    });
    document.getElementById("q-feedback").textContent = "The answer was " + target.word;
    document.getElementById("q-feedback").classList.add("bad");
  }
  document.getElementById("q-score").textContent = quizScore;

  const next = document.getElementById("q-next");
  next.hidden = false;
  next.onclick = () => {
    quizIdx++;
    renderQuizQuestion();
  };
}

function renderQuizResult() {
  const card = document.getElementById("quiz-card");
  const pct = Math.round((quizScore / QUIZ_LEN) * 100);
  const circ = 2 * Math.PI * 70;
  const dash = circ * (quizScore / QUIZ_LEN);
  const msg = pct === 100
    ? "Flawless. You're tournament ready."
    : pct >= 80
    ? "Strong. A couple more reps and it's locked in."
    : pct >= 50
    ? "Solid start — flip back to the flashcards and run it again."
    : "A warm-up. Revisit the list and come back swinging.";

  card.innerHTML = `
    <div class="quiz-result">
      <div class="score-ring">
        <svg width="160" height="160">
          <circle cx="80" cy="80" r="70" stroke="rgba(255,255,255,0.08)" stroke-width="10" fill="none"/>
          <circle cx="80" cy="80" r="70" stroke="url(#grad)" stroke-width="10" fill="none"
                  stroke-linecap="round" stroke-dasharray="${dash} ${circ}"/>
          <defs>
            <linearGradient id="grad" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stop-color="#f9d776"/>
              <stop offset="1" stop-color="#c98f2b"/>
            </linearGradient>
          </defs>
        </svg>
        <span class="score-num">${quizScore}<span style="color:var(--muted); font-size:24px;">/${QUIZ_LEN}</span></span>
      </div>
      <h3>${pct}%</h3>
      <p>${msg}</p>
      <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap;">
        <button class="btn btn-primary" id="q-retry">Try another round</button>
        <button class="btn btn-ghost" id="q-back">Back to study</button>
      </div>
    </div>
  `;
  document.getElementById("q-retry").addEventListener("click", () => mountQuiz());
  document.getElementById("q-back").addEventListener("click", () => go("study"));
}

// ============ MATCH ============
const MATCH_LEN = 8;
let matchState = null;

function mountMatch() {
  startMatch();
  document.getElementById("m-reset").addEventListener("click", startMatch);
}

function startMatch() {
  const picks = shuffle([...WORDS]).slice(0, MATCH_LEN);
  matchState = {
    words: shuffle([...picks]),
    defs: shuffle([...picks]),
    selectedWord: null,
    selectedDef: null,
    matched: 0,
    startedAt: performance.now(),
    timer: null,
  };
  document.getElementById("m-total").textContent = MATCH_LEN;
  document.getElementById("m-score").textContent = "0";
  document.getElementById("m-win").hidden = true;

  renderMatchBoard();
  startMatchTimer();
}

function startMatchTimer() {
  const timerEl = document.getElementById("m-timer");
  if (matchState.timer) cancelAnimationFrame(matchState.timer);
  const tick = () => {
    if (!matchState) return;
    const s = (performance.now() - matchState.startedAt) / 1000;
    timerEl.textContent = s.toFixed(1) + "s";
    matchState.timer = requestAnimationFrame(tick);
  };
  tick();
}

function renderMatchBoard() {
  const wrapW = document.getElementById("m-words");
  const wrapD = document.getElementById("m-defs");
  wrapW.innerHTML = "";
  wrapD.innerHTML = "";

  matchState.words.forEach(w => {
    const tile = document.createElement("button");
    tile.className = "match-tile word";
    tile.textContent = w.word;
    tile.dataset.word = w.word;
    tile.addEventListener("click", () => selectWord(tile, w));
    wrapW.appendChild(tile);
  });
  matchState.defs.forEach(w => {
    const tile = document.createElement("button");
    tile.className = "match-tile def";
    tile.textContent = w.def;
    tile.dataset.word = w.word;
    tile.addEventListener("click", () => selectDef(tile, w));
    wrapD.appendChild(tile);
  });
}

function selectWord(tile, w) {
  if (tile.classList.contains("done")) return;
  document.querySelectorAll(".match-tile.word.selected").forEach(t => t.classList.remove("selected"));
  tile.classList.add("selected");
  matchState.selectedWord = { tile, w };
  tryMatch();
}
function selectDef(tile, w) {
  if (tile.classList.contains("done")) return;
  document.querySelectorAll(".match-tile.def.selected").forEach(t => t.classList.remove("selected"));
  tile.classList.add("selected");
  matchState.selectedDef = { tile, w };
  tryMatch();
}

function tryMatch() {
  if (!matchState.selectedWord || !matchState.selectedDef) return;
  const { selectedWord: sw, selectedDef: sd } = matchState;
  if (sw.w.word === sd.w.word) {
    [sw.tile, sd.tile].forEach(t => {
      t.classList.add("flash-ok");
      setTimeout(() => { t.classList.remove("selected", "flash-ok"); t.classList.add("done"); t.disabled = true; }, 500);
    });
    matchState.matched++;
    document.getElementById("m-score").textContent = matchState.matched;
    if (matchState.matched === MATCH_LEN) winMatch();
  } else {
    [sw.tile, sd.tile].forEach(t => {
      t.classList.add("flash-no");
      setTimeout(() => { t.classList.remove("selected", "flash-no"); }, 500);
    });
  }
  matchState.selectedWord = null;
  matchState.selectedDef = null;
}

function winMatch() {
  cancelAnimationFrame(matchState.timer);
  const elapsed = ((performance.now() - matchState.startedAt) / 1000).toFixed(1);
  document.getElementById("m-win").hidden = false;
  document.getElementById("m-win-text").textContent =
    `${MATCH_LEN} pairs in ${elapsed} seconds.`;
  document.getElementById("m-again").onclick = startMatch;
}

// ============ UTIL ============
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ============ INIT ============
document.querySelectorAll("[data-route]").forEach(el => {
  el.addEventListener("click", () => go(el.dataset.route));
});
go("home");
