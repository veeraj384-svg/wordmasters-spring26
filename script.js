// ============ WORD DATA ============
const WORDS = [
  { word:"sect", pos:"noun", pron:"sekt",
    def:"A group of people with distinct religious, political, or philosophical beliefs — often a smaller offshoot of a larger group.",
    alt:"In older legal use, a faction or party within a larger whole.",
    syn:["faction","denomination","cult","splinter group"],
    ant:["mainstream","majority"],
    ex:["The philosopher founded a small sect devoted to ancient logic.",
        "Every rebellion begins, they said, with a stubborn sect of two."],
    tip:"A sect is defined by shared *belief*; a clique is defined by shared *status*.",
    root:"Latin secta, 'a following' — from sequi, 'to follow.'" },
  { word:"repeal", pos:"verb",
    def:"To officially revoke or cancel a law or formal decision.",
    alt:"As a noun: the act of such cancellation.",
    syn:["revoke","rescind","annul","overturn"],
    ant:["enact","pass","ratify","uphold"],
    ex:["Lawmakers voted to repeal the outdated statute after decades of disuse.",
        "The repeal of the tariff transformed the port overnight."],
    tip:"Repeal is a formal legal act; reject is a personal refusal.",
    root:"Anglo-French repeler, 're- + apeler' — to call back." },
  { word:"sallow", pos:"adjective", pron:"SAL-oh",
    def:"Of a complexion — having an unhealthy yellowish or pale brown tint.",
    alt:"Also a noun: a type of small willow tree found in damp places.",
    syn:["pallid","wan","jaundiced","pasty"],
    ant:["ruddy","rosy","flushed","glowing"],
    ex:["After weeks indoors, her once-bright face looked drawn and sallow.",
        "The dim lamp lent every guest a sallow, unhappy tint."],
    tip:"Sallow leans *yellow-brown*; ashen leans *gray*.",
    root:"Old English salu, 'dusky' — related to German sahl." },
  { word:"zeal", pos:"noun",
    def:"Intense energy or enthusiasm in pursuit of a cause.",
    alt:"Can carry a negative edge — the heat of a fanatic.",
    syn:["fervor","ardor","passion","gusto"],
    ant:["apathy","indifference","lethargy"],
    ex:["He tackled the new project with the zeal of a lifelong believer.",
        "Reformers preached with a zeal that frightened the cautious."],
    tip:"Zeal is the *feeling*; pluck is the *courage to act on it*.",
    root:"Greek zēlos, 'emulation, rivalry.'" },
  { word:"deteriorate", pos:"verb",
    def:"To grow progressively worse in quality, condition, or value.",
    alt:"Used of relationships, health, or materials alike.",
    syn:["decline","worsen","degrade","decay"],
    ant:["improve","recover","flourish","mend"],
    ex:["The abandoned house began to deteriorate within a single winter.",
        "Negotiations deteriorated from cool to openly hostile."],
    tip:"Deteriorate implies a *slope downward*; fluctuate implies *movement both ways*.",
    root:"Latin deterior, 'worse.'" },
  { word:"elusive", pos:"adjective", pron:"ee-LOO-siv",
    def:"Difficult to find, catch, define, or remember.",
    alt:"Often used of ideas and memories, not just people and prey.",
    syn:["evasive","slippery","intangible","fugitive"],
    ant:["obvious","accessible","straightforward"],
    ex:["A clear answer to the riddle proved frustratingly elusive.",
        "The scent was familiar but its name stayed elusive."],
    tip:"Elusive things *escape the mind*; dormant things *sleep within it*.",
    root:"Latin eludere, 'to slip away from.'" },
  { word:"clique", pos:"noun", pron:"kleek (or click)",
    def:"A small, exclusive group of people who share interests and keep outsiders out.",
    alt:"Almost always carries a disapproving tone.",
    syn:["coterie","in-crowd","circle","cabal"],
    ant:["community","public","crowd"],
    ex:["A tight clique of engineers dominated every design meeting.",
        "She refused to join the literary clique that ran the journal."],
    tip:"A clique is *social* exclusion; a sect is *ideological* separation.",
    root:"French clique, originally 'a clique of noisemakers.'" },
  { word:"spurn", pos:"verb",
    def:"To reject with contempt or scorn.",
    alt:"Archaically — to strike or kick something away with the foot.",
    syn:["scorn","rebuff","disdain","shun"],
    ant:["embrace","welcome","accept","cherish"],
    ex:["She did not hesitate to spurn his half-hearted apology.",
        "The proud knight spurned the offered seat beside the usurper."],
    tip:"Spurn = reject *with contempt*. Reject alone is neutral.",
    root:"Old English spurnan, 'to kick.'" },
  { word:"fallow", pos:"adjective",
    def:"Of farmland — plowed but left unplanted for a season; more broadly, inactive or unproductive.",
    alt:"Also a color: a pale brownish-yellow, as in 'fallow deer.'",
    syn:["idle","dormant","uncultivated","inactive"],
    ant:["cultivated","productive","active","fertile"],
    ex:["The field lay fallow for a year so the soil could recover.",
        "Her writing went through a long fallow stretch after the tour."],
    tip:"Fallow implies *deliberate rest*; neglect implies *careless failure*.",
    root:"Old English fealh, 'plowed land.'" },
  { word:"pluck", pos:"noun / verb",
    def:"Spirited courage in the face of difficulty; also, to pull sharply from a place.",
    alt:"In butchery, pluck is the heart, liver, and lungs of an animal.",
    syn:["grit","mettle","nerve","backbone"],
    ant:["cowardice","timidity","meekness"],
    ex:["It took real pluck for the rookie to challenge the champion.",
        "She reached up to pluck a single ripe fig from the branch."],
    tip:"Pluck = *courage in action*. Zeal = *burning enthusiasm*.",
    root:"Old English pluccian, 'to pull.' Courage sense: 19th c., originally the animal 'pluck' — the seat of courage." },
  { word:"withdraw", pos:"verb",
    def:"To remove, take back, or retreat — from a place, commitment, or statement.",
    alt:"Also of money from an account, or of troops from a front.",
    syn:["retract","retreat","pull out","recall"],
    ant:["advance","offer","present","engage"],
    ex:["He chose to withdraw from the race after an injury.",
        "The senator was forced to withdraw her remarks."],
    tip:"Withdraw is *personal removal*; repeal is the *formal cancellation of a law*.",
    root:"Middle English with- 'away' + drawen 'to pull.'" },
  { word:"ruddy", pos:"adjective",
    def:"Having a fresh, healthy red color — especially of a complexion.",
    alt:"In British informal speech, a mild intensifier: 'the ruddy cat again.'",
    syn:["rosy","florid","flushed","blooming"],
    ant:["sallow","ashen","pallid","wan"],
    ex:["The farmer's ruddy cheeks hinted at years of outdoor work.",
        "A ruddy sunset stained the harbor copper."],
    tip:"Ruddy = healthy red. Ashen / sallow are its two main opposites.",
    root:"Old English rudig, from rudu, 'redness.'" },
  { word:"brink", pos:"noun",
    def:"The very edge of something — a cliff, a body of water, or a decisive moment.",
    alt:"Figuratively, the instant before a major change: 'on the brink of war.'",
    syn:["edge","verge","threshold","precipice"],
    ant:["middle","center","depths"],
    ex:["The negotiations teetered on the brink of collapse all night.",
        "They stood at the brink of the canyon, too awed to speak."],
    tip:"Brink emphasizes *imminent change*; edge is merely *a boundary*.",
    root:"Middle English brink, 'bank of a river.'" },
  { word:"neglect", pos:"verb / noun",
    def:"To fail to care for or attend to properly; the resulting state of being uncared for.",
    alt:"In law, an omission of a duty one is bound to perform.",
    syn:["ignore","overlook","disregard","abandon"],
    ant:["tend","cherish","maintain","attend to"],
    ex:["Years of neglect had left the garden choked with weeds.",
        "Do not neglect to write your grandmother."],
    tip:"Neglect = *failure of care*. Fallow = *intentional rest*.",
    root:"Latin neglegere, 'not to pick up.'" },
  { word:"dormant", pos:"adjective", pron:"DOR-munt",
    def:"Temporarily inactive or asleep — but capable of becoming active again.",
    alt:"In heraldry, describes an animal depicted sleeping with its head on its paws.",
    syn:["latent","inactive","quiescent","hibernating"],
    ant:["active","awake","erupting","thriving"],
    ex:["The volcano had been dormant for over a century before it rumbled back to life.",
        "Her gift for languages lay dormant until she moved abroad."],
    tip:"Dormant = *sleeping, will wake*. Immobile = *simply not moving*. Fallow = *resting on purpose*.",
    root:"French dormir, 'to sleep' — Latin dormire." },
  { word:"clamor", pos:"noun / verb",
    def:"A loud, insistent outcry or noise; to demand something noisily.",
    alt:"Often used figuratively: 'a clamor for reform.'",
    syn:["uproar","din","outcry","hue and cry"],
    ant:["silence","hush","quiet","murmur"],
    ex:["The crowd raised a clamor for the encore long after the lights came up.",
        "Critics clamored for the minister's resignation."],
    tip:"Clamor = *voices*. Clangor = *metallic sound*.",
    root:"Latin clamare, 'to cry out.'" },
  { word:"pursue", pos:"verb",
    def:"To follow, chase, or work steadily toward a goal.",
    alt:"Also: to carry on or continue an activity — 'pursue one's studies.'",
    syn:["chase","seek","follow","strive for"],
    ant:["abandon","flee","surrender","quit"],
    ex:["She left her steady job to pursue a career in film.",
        "Detectives pursued the suspect across three counties."],
    tip:"Pursue implies *active, sustained* effort. Withdraw is its motional opposite.",
    root:"Latin prosequi, 'to follow after.'" },
  { word:"tepid", pos:"adjective",
    def:"Only slightly warm; by extension, lacking enthusiasm or conviction.",
    alt:"The figurative meaning is now more common than the literal.",
    syn:["lukewarm","halfhearted","uninspired","cool"],
    ant:["enthusiastic","ardent","piping hot","passionate"],
    ex:["His tepid response made it clear he wasn't really interested.",
        "The soup had gone tepid in the draft from the window."],
    tip:"Tepid feelings are *weak*. Zealous feelings are *fierce*.",
    root:"Latin tepidus, 'warm.'" },
  { word:"flaw", pos:"noun",
    def:"A mark, weakness, or imperfection that mars something otherwise whole.",
    alt:"Archaic meaning: a sudden gust of wind or a squall.",
    syn:["defect","imperfection","blemish","fault"],
    ant:["perfection","strength","virtue"],
    ex:["A tiny flaw in the diamond was visible only under the loupe.",
        "The plan had one fatal flaw — no one had asked the customers."],
    tip:"A flaw is *within* the thing; a clamor is *around* it.",
    root:"Old Norse flaga, 'a slab, a flake.'" },
  { word:"prohibit", pos:"verb",
    def:"To formally forbid something by authority or rule.",
    alt:"Also: to make impossible, as in 'the cost prohibits a rebuild.'",
    syn:["forbid","ban","outlaw","bar"],
    ant:["allow","permit","sanction","authorize"],
    ex:["The new policy will prohibit phones in every classroom.",
        "Weather prohibited any further climbing that day."],
    tip:"Prohibit = *forbid by rule*. Spurn = *reject by feeling*.",
    root:"Latin prohibere, 'to hold back.'" },
  { word:"ashen", pos:"adjective",
    def:"Pale gray, like ashes; often describing a face drained of color by shock or illness.",
    alt:"Literally — made of, or pertaining to, the wood of the ash tree.",
    syn:["pallid","gray","bloodless","deathly pale"],
    ant:["ruddy","rosy","flushed","vibrant"],
    ex:["He went ashen the moment he saw the envelope.",
        "An ashen sky promised snow before dusk."],
    tip:"Ashen = *gray pale* (shock). Sallow = *yellow pale* (unhealth).",
    root:"Old English æsce, 'ash.'" },
  { word:"fluctuation", pos:"noun",
    def:"An irregular rising and falling in number, amount, or level.",
    alt:"Implies *instability*, not simple decline.",
    syn:["variation","swing","oscillation","shift"],
    ant:["stability","constancy","steadiness"],
    ex:["Traders watched every fluctuation in the market with quiet dread.",
        "Small fluctuations in temperature can ruin a precise experiment."],
    tip:"Fluctuation = *up and down*. Deterioration = *only down*.",
    root:"Latin fluctus, 'wave.'" },
  { word:"reject", pos:"verb / noun",
    def:"To refuse to accept, consider, or use something; (noun) something discarded as substandard.",
    alt:"Reject is neutral; spurn is *contemptuous* rejection.",
    syn:["refuse","decline","dismiss","turn down"],
    ant:["accept","embrace","welcome","approve"],
    ex:["The editor had to reject the manuscript despite its promise.",
        "Defective parts were dropped into the reject bin."],
    tip:"Reject = plain refusal. Spurn = refusal + scorn.",
    root:"Latin reicere, 'to throw back.'" },
  { word:"immobile", pos:"adjective", pron:"ih-MOH-bul",
    def:"Not moving; incapable of movement.",
    alt:"Can apply to objects, people, or abstract situations that will not budge.",
    syn:["motionless","stationary","fixed","static"],
    ant:["mobile","moving","agile","fluid"],
    ex:["Frozen by surprise, she stood immobile in the doorway.",
        "The talks were immobile — neither side would give ground."],
    tip:"Immobile = *won't move*. Dormant = *sleeping, could wake*.",
    root:"Latin immobilis, 'not movable.'" },
  { word:"clangor", pos:"noun", pron:"KLANG-er",
    def:"A loud, resonant, often jarring noise — especially of metal striking metal.",
    alt:"Also spelled 'clangour' in British English.",
    syn:["din","clash","ringing","peal"],
    ant:["hush","silence","stillness"],
    ex:["The clangor of the blacksmith's hammer filled the narrow alley.",
        "A clangor of bells announced the fire before the smoke appeared."],
    tip:"Clangor = *metallic*. Clamor = *of voices*.",
    root:"Latin clangere, 'to resound.'" },
];
// ============ CONFUSION GROUPS (for smart distractors) ============
const GROUPS = [
  ["sallow","ashen","ruddy"],
  ["clamor","clangor"],
  ["spurn","reject","withdraw"],
  ["dormant","fallow","immobile","neglect"],
  ["zeal","pluck"],
  ["prohibit","repeal","reject"],
  ["deteriorate","fluctuation"],
  ["elusive","dormant"],
  ["sect","clique"],
  ["brink","flaw"],
  ["pursue","withdraw"],
  ["tepid","zeal"],
];
function confusionPool(word){
  const pool = new Set();
  GROUPS.forEach(g => { if (g.includes(word)) g.forEach(x => { if (x !== word) pool.add(x); }); });
  return [...pool];
}

// ============ STORY (25 blanks, uses every word) ============
const STORY = [
  "In the drafty halls of Rookwood College, a young linguist named Elara watched the old curriculum ",
  {answer:"deteriorate"},
  " under years of ",
  {answer:"neglect"},
  ". The faculty had splintered into a small, whispering ",
  {answer:"clique"},
  " — a self-styled ",
  {answer:"sect"},
  " of traditionalists who met in a back parlor to ",
  {answer:"clamor"},
  " for the old ways. They would ",
  {answer:"spurn"},
  " any outsider who dared suggest reform. Elara did not ",
  {answer:"withdraw"},
  ". She was not one to ",
  {answer:"reject"},
  " a challenge, even when her prospects looked ",
  {answer:"sallow"},
  " and the dean's review committee had grown ",
  {answer:"tepid"},
  " in its support. One grey morning she stood at the ",
  {answer:"brink"},
  " of the chapel steps, her face ",
  {answer:"ashen"},
  " with nerves but her eyes burning with ",
  {answer:"zeal"},
  ". She had drafted a petition to ",
  {answer:"repeal"},
  " the oldest statute in the college — the one that would ",
  {answer:"prohibit"},
  " any woman from chairing a department. The dean's ",
  {answer:"ruddy"},
  " face turned ",
  {answer:"immobile"},
  " as she read the first line aloud. An answer, it seemed, was ",
  {answer:"elusive"},
  ". For months the campaign lay ",
  {answer:"dormant"},
  " in committee, tossed about by the endless ",
  {answer:"fluctuation"},
  " of faculty opinion. Friends urged her to ",
  {answer:"pursue"},
  " a quieter path, to let a single dusty ",
  {answer:"flaw"},
  " in the old charter grow over like a ",
  {answer:"fallow"},
  " field. But Elara had the ",
  {answer:"pluck"},
  " to press on, even when the council chamber echoed with a terrible ",
  {answer:"clangor"},
  " of dissent.",
];

// ============ STATE ============
const STORAGE_KEY = "wordmasters-spring26-v2";
const state = loadState();
function loadState(){
  try{
    const s = JSON.parse(localStorage.getItem(STORAGE_KEY)||"{}");
    return { status:s.status||{}, route:"home", studyIdx:0 };
  } catch { return { status:{}, route:"home", studyIdx:0 }; }
}
function saveState(){
  try{ localStorage.setItem(STORAGE_KEY, JSON.stringify({status:state.status})); }catch{}
}
const byWord = Object.fromEntries(WORDS.map(w => [w.word, w]));

// ============ ROUTER ============
const view = document.getElementById("view");
function go(route){
  state.route = route;
  document.querySelectorAll(".nav-link").forEach(n => n.classList.toggle("active", n.dataset.route===route));
  render();
}
function render(){
  const tpl = document.getElementById("tpl-"+state.route);
  view.innerHTML = "";
  view.appendChild(tpl.content.cloneNode(true));
  view.firstElementChild.classList.add("fade-in");
  if (state.route==="home") mountHome();
  if (state.route==="study") mountStudy();
  if (state.route==="quiz") mountQuiz();
  if (state.route==="match") mountMatch();
  if (state.route==="story") mountStory();
  updateMeta();
  window.scrollTo({top:0, behavior:"smooth"});
}
function updateMeta(){
  const m = Object.values(state.status).filter(s=>s==="mastered").length;
  const el = document.getElementById("meta-mastered"); if (el) el.textContent = m;
  const hero = document.getElementById("hero-progress"); if (hero) hero.textContent = Math.round(m/WORDS.length*100)+"%";
}

// ============ HOME ============
function mountHome(){
  const grid = document.getElementById("word-grid");
  WORDS.forEach((w,i)=>{
    const card = document.createElement("div");
    card.className = "word-card" + (state.status[w.word]==="mastered"?" mastered":"");
    card.innerHTML = `
      <div class="word-card-num">Word ${String(i+1).padStart(2,"0")}</div>
      <div class="word-card-word">${w.word}</div>
      <div class="word-card-pos">${w.pos}</div>
      <div class="word-card-def">${w.def}<br><em style="color:var(--gold)">Also:</em> ${w.alt}</div>`;
    card.addEventListener("click", ()=>card.classList.toggle("open"));
    grid.appendChild(card);
  });
}

// ============ STUDY (deep flashcards) ============
function mountStudy(){
  const flash=document.getElementById("flash");
  const idxEl=document.getElementById("flash-idx");
  const wordEl=document.getElementById("flash-word");
  const posEl=document.getElementById("flash-pos");
  const bar=document.getElementById("study-bar");
  const count=document.getElementById("study-count");
  const mL=document.getElementById("mark-learning");
  const mM=document.getElementById("mark-mastered");

  function renderCard(){
    const w = WORDS[state.studyIdx];
    flash.classList.remove("flipped");
    idxEl.textContent = `${state.studyIdx+1} / ${WORDS.length}`;
    wordEl.textContent = w.word;
    posEl.textContent = `${w.pos}${w.pron?" · /"+w.pron+"/":""}`;

    const back = document.querySelector(".flash-back");
    back.innerHTML = `
      <span class="flash-kicker">definition</span>
      <p class="flash-def">${w.def}</p>
      <div class="deep-grid">
        <div class="deep-box"><span class="deep-label">Synonyms</span><span class="deep-val">${w.syn.join(" · ")}</span></div>
        <div class="deep-box"><span class="deep-label">Antonyms</span><span class="deep-val">${w.ant.join(" · ")}</span></div>
        <div class="deep-box deep-wide"><span class="deep-label">Trick meaning</span><span class="deep-val">${w.alt}</span></div>
        <div class="deep-box deep-wide"><span class="deep-label">Don't confuse</span><span class="deep-val">${w.tip}</span></div>
        <div class="deep-box deep-wide"><span class="deep-label">Root</span><span class="deep-val" style="font-style:italic">${w.root}</span></div>
      </div>
      <div class="flash-example">
        <span class="flash-kicker">in context</span>
        <p>${w.ex[0]}</p>
        <p>${w.ex[1]}</p>
      </div>`;

    const s = state.status[w.word];
    mL.classList.toggle("active-learn", s==="learning");
    mM.classList.toggle("active-master", s==="mastered");
    const mastered = Object.values(state.status).filter(s=>s==="mastered").length;
    bar.style.width = (mastered/WORDS.length*100)+"%";
    count.textContent = mastered;
  }
  flash.addEventListener("click", ()=>flash.classList.toggle("flipped"));
  document.getElementById("prev-card").addEventListener("click", e=>{e.stopPropagation(); state.studyIdx=(state.studyIdx-1+WORDS.length)%WORDS.length; renderCard();});
  document.getElementById("next-card").addEventListener("click", e=>{e.stopPropagation(); state.studyIdx=(state.studyIdx+1)%WORDS.length; renderCard();});
  mL.addEventListener("click", ()=>{const w=WORDS[state.studyIdx]; state.status[w.word]= state.status[w.word]==="learning"? undefined:"learning"; if(!state.status[w.word]) delete state.status[w.word]; saveState(); renderCard(); updateMeta();});
  mM.addEventListener("click", ()=>{const w=WORDS[state.studyIdx]; state.status[w.word]= state.status[w.word]==="mastered"? undefined:"mastered"; if(!state.status[w.word]) delete state.status[w.word]; saveState(); renderCard(); updateMeta();});
  renderCard();
}

// ============ QUIZ (6 question types, smart distractors) ============
const QUIZ_LEN = 10;
let quizDeck=[], quizIdx=0, quizScore=0;

function pickDistractors(target, n=3){
  const pool = confusionPool(target.word);
  const rest = shuffle(WORDS.filter(w=>w.word!==target.word && !pool.includes(w.word))).map(w=>w.word);
  return shuffle([...pool]).concat(rest).slice(0,n).map(x=>byWord[x]);
}

const QUESTION_TYPES = [
  // 1. Definition → word
  t => ({ prompt:`Choose the word that best matches this definition: "${t.def}"`, correct:t.word,
    options: shuffle([t, ...pickDistractors(t,3)]).map(w=>w.word) }),
  // 2. Synonym
  t => { const syn = t.syn[Math.floor(Math.random()*t.syn.length)];
    return { prompt:`Which word is CLOSEST in meaning to "${syn}"?`, correct:t.word,
      options: shuffle([t, ...pickDistractors(t,3)]).map(w=>w.word) }; },
  // 3. Antonym
  t => { const a = t.ant[Math.floor(Math.random()*t.ant.length)];
    return { prompt:`Which word is MOST OPPOSITE in meaning to "${a}"?`, correct:t.word,
      options: shuffle([t, ...pickDistractors(t,3)]).map(w=>w.word) }; },
  // 4. Cloze (fill the blank)
  t => { const sent = t.ex[0].replace(new RegExp(t.word, "i"), "_____");
    return { prompt:`Fill the blank:\n\n"${sent}"`, correct:t.word,
      options: shuffle([t, ...pickDistractors(t,3)]).map(w=>w.word) }; },
  // 5. Alt / trick meaning
  t => ({ prompt:`Which word ALSO carries this secondary meaning: "${t.alt}"`, correct:t.word,
    options: shuffle([t, ...pickDistractors(t,3)]).map(w=>w.word) }),
  // 6. Odd one out — pick the word that does NOT belong with 3 synonyms of the target's antonym group
  t => { const a = shuffle(t.ant).slice(0,3);
    const choices = shuffle([t.word, ...pickDistractors(t,3).map(w=>w.word)]);
    return { prompt:`Which word does NOT belong with these: "${a.join(", ")}"?`, correct:t.word, options: choices }; },
];

function mountQuiz(){
  const picks = shuffle([...WORDS]).slice(0, QUIZ_LEN);
  quizDeck = picks.map(t => {
    const make = QUESTION_TYPES[Math.floor(Math.random()*QUESTION_TYPES.length)];
    return make(t);
  });
  quizIdx=0; quizScore=0;
  document.getElementById("q-total").textContent = QUIZ_LEN;
  renderQuizQuestion();
}
function renderQuizQuestion(){
  if (quizIdx>=QUIZ_LEN) return renderQuizResult();
  const q = quizDeck[quizIdx];
  document.getElementById("q-idx").textContent = quizIdx+1;
  document.getElementById("q-score").textContent = quizScore;
  document.getElementById("q-prompt").textContent = q.prompt;
  const wrap = document.getElementById("q-options");
  wrap.innerHTML = "";
  const keys = ["A","B","C","D"];
  q.options.forEach((opt,i)=>{
    const b = document.createElement("button");
    b.className = "quiz-option";
    b.dataset.word = opt;
    b.innerHTML = `<span class="opt-key">${keys[i]}</span><span>${opt}</span>`;
    b.addEventListener("click", ()=>answerQuiz(b, opt, q));
    wrap.appendChild(b);
  });
  const fb = document.getElementById("q-feedback"); fb.textContent=""; fb.className="q-feedback";
  document.getElementById("q-next").hidden = true;
}
function answerQuiz(btn, chosen, q){
  const buttons=[...document.querySelectorAll(".quiz-option")];
  buttons.forEach(b=>b.disabled=true);
  const correct = chosen===q.correct;
  if (correct){ btn.classList.add("correct"); quizScore++;
    const fb=document.getElementById("q-feedback"); fb.textContent="Exactly — "+q.correct; fb.classList.add("good"); }
  else { btn.classList.add("wrong");
    buttons.forEach(b=>{ if(b.dataset.word===q.correct) b.classList.add("correct"); });
    const w = byWord[q.correct];
    const fb=document.getElementById("q-feedback");
    fb.textContent = `Answer: ${q.correct}. ${w.tip}`; fb.classList.add("bad"); }
  document.getElementById("q-score").textContent = quizScore;
  const next = document.getElementById("q-next");
  next.hidden = false;
  next.onclick = ()=>{ quizIdx++; renderQuizQuestion(); };
}
function renderQuizResult(){
  const card = document.getElementById("quiz-card");
  const pct = Math.round(quizScore/QUIZ_LEN*100);
  const circ = 2*Math.PI*70, dash = circ*(quizScore/QUIZ_LEN);
  const msg = pct===100?"Flawless. Tournament ready."
    : pct>=80?"Strong — a couple more reps and it is locked in."
    : pct>=50?"Solid start — revisit the study cards."
    : "Warm-up done. Go deeper in study and come back swinging.";
  card.innerHTML = `<div class="quiz-result">
    <div class="score-ring">
      <svg width="160" height="160">
        <circle cx="80" cy="80" r="70" stroke="rgba(255,255,255,0.08)" stroke-width="10" fill="none"/>
        <circle cx="80" cy="80" r="70" stroke="url(#grad)" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="${dash} ${circ}"/>
        <defs><linearGradient id="grad" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#f9d776"/><stop offset="1" stop-color="#c98f2b"/></linearGradient></defs>
      </svg>
      <span class="score-num">${quizScore}<span style="color:var(--muted); font-size:24px;">/${QUIZ_LEN}</span></span>
    </div>
    <h3>${pct}%</h3><p>${msg}</p>
    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
      <button class="btn btn-primary" id="q-retry">Try another round</button>
      <button class="btn btn-ghost" id="q-back">Back to study</button>
    </div></div>`;
  document.getElementById("q-retry").addEventListener("click", mountQuiz);
  document.getElementById("q-back").addEventListener("click", ()=>go("study"));
}

// ============ MATCH (unchanged from v1) ============
const MATCH_LEN = 8;
let matchState = null;
function mountMatch(){ startMatch(); document.getElementById("m-reset").addEventListener("click", startMatch); }
function startMatch(){
  const picks = shuffle([...WORDS]).slice(0, MATCH_LEN);
  matchState = { words:shuffle([...picks]), defs:shuffle([...picks]), selectedWord:null, selectedDef:null, matched:0, startedAt:performance.now(), timer:null };
  document.getElementById("m-total").textContent = MATCH_LEN;
  document.getElementById("m-score").textContent = "0";
  document.getElementById("m-win").hidden = true;
  renderMatchBoard(); startMatchTimer();
}
function startMatchTimer(){ const el=document.getElementById("m-timer"); if(matchState.timer) cancelAnimationFrame(matchState.timer);
  const tick=()=>{ if(!matchState) return; el.textContent=((performance.now()-matchState.startedAt)/1000).toFixed(1)+"s"; matchState.timer=requestAnimationFrame(tick); }; tick(); }
function renderMatchBoard(){
  const wW=document.getElementById("m-words"), wD=document.getElementById("m-defs"); wW.innerHTML=""; wD.innerHTML="";
  matchState.words.forEach(w=>{ const t=document.createElement("button"); t.className="match-tile word"; t.textContent=w.word; t.addEventListener("click",()=>selectWord(t,w)); wW.appendChild(t); });
  matchState.defs.forEach(w=>{ const t=document.createElement("button"); t.className="match-tile def"; t.textContent=w.def; t.addEventListener("click",()=>selectDef(t,w)); wD.appendChild(t); });
}
function selectWord(t,w){ if(t.classList.contains("done")) return; document.querySelectorAll(".match-tile.word.selected").forEach(x=>x.classList.remove("selected")); t.classList.add("selected"); matchState.selectedWord={tile:t,w}; tryMatch(); }
function selectDef(t,w){ if(t.classList.contains("done")) return; document.querySelectorAll(".match-tile.def.selected").forEach(x=>x.classList.remove("selected")); t.classList.add("selected"); matchState.selectedDef={tile:t,w}; tryMatch(); }
function tryMatch(){
  if(!matchState.selectedWord||!matchState.selectedDef) return;
  const {selectedWord:sw, selectedDef:sd}=matchState;
  if (sw.w.word===sd.w.word){ [sw.tile,sd.tile].forEach(t=>{ t.classList.add("flash-ok"); setTimeout(()=>{ t.classList.remove("selected","flash-ok"); t.classList.add("done"); t.disabled=true; },500); });
    matchState.matched++; document.getElementById("m-score").textContent=matchState.matched;
    if (matchState.matched===MATCH_LEN) winMatch();
  } else { [sw.tile,sd.tile].forEach(t=>{ t.classList.add("flash-no"); setTimeout(()=>t.classList.remove("selected","flash-no"),500); }); }
  matchState.selectedWord=null; matchState.selectedDef=null;
}
function winMatch(){ cancelAnimationFrame(matchState.timer); const e=((performance.now()-matchState.startedAt)/1000).toFixed(1);
  document.getElementById("m-win").hidden=false; document.getElementById("m-win-text").textContent=`${MATCH_LEN} pairs in ${e} seconds.`;
  document.getElementById("m-again").onclick=startMatch; }

// ============ STORY MODE ============
function mountStory(){
  const wrap = document.getElementById("story-body");
  wrap.innerHTML = "";
  const answers = STORY.filter(x=>typeof x!=="string").map(x=>x.answer);
  let blankIdx = 0;
  STORY.forEach(part=>{
    if (typeof part === "string"){
      wrap.appendChild(document.createTextNode(part));
    } else {
      const sel = document.createElement("select");
      sel.className = "story-blank";
      sel.dataset.answer = part.answer;
      sel.dataset.idx = blankIdx++;
      sel.innerHTML = `<option value="">— choose —</option>` +
        WORDS.map(w=>`<option value="${w.word}">${w.word}</option>`).join("");
      wrap.appendChild(sel);
    }
  });
  document.getElementById("story-total").textContent = answers.length;
  document.getElementById("story-check").onclick = checkStory;
  document.getElementById("story-reset").onclick = mountStory;
  document.getElementById("story-result").hidden = true;
}
function checkStory(){
  const selects = document.querySelectorAll(".story-blank");
  let right = 0;
  const missed = [];
  selects.forEach(sel=>{
    sel.classList.remove("ok","no");
    const chosen = sel.value;
    if (chosen === sel.dataset.answer){ sel.classList.add("ok"); right++; }
    else { sel.classList.add("no"); missed.push({got:chosen||"(blank)", want:sel.dataset.answer}); }
  });
  const total = selects.length;
  const out = document.getElementById("story-result");
  out.hidden = false;
  out.innerHTML = `
    <h3>${right} / ${total} correct</h3>
    <p>${right===total?"Perfect — you read the whole story like a native.":"Hover a red dropdown to see the intended word; the tooltips below show each miss."}</p>
    ${missed.length? `<ul class="miss-list">${missed.map(m=>`<li><strong>${m.want}</strong> — you chose <em>${m.got}</em>. ${byWord[m.want].tip}</li>`).join("")}</ul>`:""}`;
  window.scrollTo({top: document.body.scrollHeight, behavior:"smooth"});
}

// ============ UTIL + INIT ============
function shuffle(arr){ const a=[...arr]; for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
document.querySelectorAll("[data-route]").forEach(el=>el.addEventListener("click", ()=>go(el.dataset.route)));
go("home");
