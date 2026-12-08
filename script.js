// ---------- Data ----------
const QUESTIONS = [
  {q:"Which HTML tag creates the largest heading?", o:["<h6>","<h1>","<head>","<header>"], a:1},
  {q:"Which HTML attribute provides alternative text for an image?", o:["title","src","alt","caption"], a:2},
  {q:"Which CSS property changes the text color?", o:["font-color","text-style","color","fill"], a:2},
  {q:"What does 'justify-content' control in CSS Flexbox?", o:["Alignment along the main axis","Font weight","Element z-index","Border style"], a:0},
  {q:"Which CSS selector targets an element with id=\"menu\"?", o:[".menu","#menu","menu","*menu"], a:1},
  {q:"What does DOM stand for?", o:["Document Object Model","Data Output Method","Digital Order Map","Document Oriented Markup"], a:0},
  {q:"Which method adds a click listener to an element?", o:["el.onpress()","el.addEventListener('click', fn)","el.listen('click')","el.attach(fn)"], a:1},
  {q:"Which keyword declares a block-scoped variable that can be reassigned?", o:["var","const","let","static"], a:2},
  {q:"What does typeof null return in JavaScript?", o:["'null'","'undefined'","'number'","'object'"], a:3},
  {q:"Which array method returns a new array of items that pass a test?", o:["map()","filter()","reduce()","forEach()"], a:1}
];
const TIME_LIMIT = 30; // seconds per question
const LOW_TIME = 10;   // timer turns red at or below this many seconds

// ---------- Elements ----------
const $ = id => document.getElementById(id);
const els = {
  start:$('start'), quiz:$('quiz'), result:$('result'),
  progress:$('progress'), score:$('score'), timer:$('timer'), bar:$('barFill'),
  question:$('question'), options:$('options'), feedback:$('feedback'), next:$('nextBtn'),
  finalScore:$('finalScore'), verdict:$('verdict'), review:$('review')
};

// ---------- State ----------
let index, score, answers, locked, timerId, endTime;

// ---------- Screens ----------
function show(section){
  ['start','quiz','result'].forEach(k => els[k].classList.toggle('hidden', k !== section));
}

function startQuiz(){
  index = 0; score = 0; answers = [];
  show('quiz');
  renderQuestion();
}

// ---------- Question rendering ----------
function renderQuestion(){
  const item = QUESTIONS[index];
  locked = false;
  els.progress.textContent = `Question ${index + 1} of ${QUESTIONS.length}`;
  els.score.textContent = `Score: ${score}`;
  els.question.textContent = item.q;
  els.feedback.textContent = '';
  els.feedback.className = 'feedback';
  els.next.disabled = true;
  els.next.textContent = index === QUESTIONS.length - 1 ? 'See results' : 'Next question';
  els.options.innerHTML = '';
  item.o.forEach((text, i) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.className = 'opt';
    btn.textContent = text;
    btn.dataset.i = i;
    li.appendChild(btn);
    els.options.appendChild(li);
  });
  startTimer();
}

// ---------- Timer ----------
function startTimer(){
  clearInterval(timerId);
  endTime = Date.now() + TIME_LIMIT * 1000;
  updateTimer();
  timerId = setInterval(updateTimer, 100);
}

function updateTimer(){
  const left = Math.max(0, endTime - Date.now());
  const secs = Math.ceil(left / 1000);
  els.timer.textContent = secs + 's';
  els.bar.style.width = (left / (TIME_LIMIT * 1000) * 100) + '%';
  const low = secs <= LOW_TIME;
  els.timer.classList.toggle('low', low);
  els.bar.classList.toggle('low', low);
  if (left <= 0){
    clearInterval(timerId);
    if (!locked) handleAnswer(-1); // time ran out
  }
}

// ---------- Answer handling ----------
function handleAnswer(choice){
  if (locked) return;
  locked = true;
  clearInterval(timerId);

  const item = QUESTIONS[index];
  const correct = choice === item.a;
  if (correct) score++;
  answers.push({ chosen: choice, ok: correct });
  els.score.textContent = `Score: ${score}`;

  els.options.querySelectorAll('.opt').forEach((btn, i) => {
    btn.disabled = true;
    if (i === item.a) btn.classList.add('correct');
    else if (i === choice) btn.classList.add('wrong');
  });

  if (choice === -1){
    els.feedback.textContent = `Time's up. The answer was: ${item.o[item.a]}`;
    els.feedback.classList.add('bad');
  } else if (correct){
    els.feedback.textContent = 'Correct!';
    els.feedback.classList.add('good');
  } else {
    els.feedback.textContent = `Not quite. The answer was: ${item.o[item.a]}`;
    els.feedback.classList.add('bad');
  }
  els.next.disabled = false;
  els.next.focus();
}

function nextQuestion(){
  index++;
  if (index < QUESTIONS.length) renderQuestion();
  else showResult();
}

// ---------- Results ----------
function showResult(){
  clearInterval(timerId);
  show('result');
  const pct = Math.round(score / QUESTIONS.length * 100);
  els.finalScore.textContent = `${score} / ${QUESTIONS.length}`;
  els.verdict.textContent =
    pct === 100 ? 'Perfect score. Nicely done.' :
    pct >= 70   ? `${pct}% - solid work.` :
    pct >= 40   ? `${pct}% - good start, review the misses below.` :
                  `${pct}% - try again and read each question carefully.`;

  els.review.innerHTML = '';
  answers.forEach((a, i) => {
    const item = QUESTIONS[i];
    const chosen = a.chosen === -1 ? 'No answer (time ran out)' : item.o[a.chosen];
    const li = document.createElement('li');
    li.className = a.ok ? 'ok' : 'no';
    const title = document.createElement('strong');
    title.textContent = `${i + 1}. ${item.q}`;
    const detail = document.createElement('small');
    detail.textContent = a.ok
      ? `Your answer: ${chosen}`
      : `Your answer: ${chosen} | Correct: ${item.o[item.a]}`;
    li.append(title, detail);
    els.review.appendChild(li);
  });
}

// ---------- Events ----------
els.options.addEventListener('click', e => {
  const btn = e.target.closest('.opt');
  if (btn) handleAnswer(Number(btn.dataset.i));
});
$('startBtn').addEventListener('click', startQuiz);
$('restartBtn').addEventListener('click', startQuiz);
els.next.addEventListener('click', nextQuestion);

document.addEventListener('keydown', e => {
  if (els.quiz.classList.contains('hidden')) return;
  const n = Number(e.key);
  if (!locked && n >= 1 && n <= 4) handleAnswer(n - 1);
  else if (locked && e.key === 'Enter' && document.activeElement !== els.next) nextQuestion();
});
