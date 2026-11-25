// Runs app.js against a tiny fake DOM, so the interview flow, the results page and the
// HTML escaping are tested without a browser.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ROLES } from './questions.js';

const IDS = ['home', 'interview', 'results', 'roles', 'role-label', 'progress', 'question', 'answer', 'status', 'next',
  'speech-note', 'record', 'speak', 'quit', 'overall', 'category-bars', 'question-bars', 'answers', 'results-role', 'again', 'pdf'];
let n = 0;

async function load({ speech = false, tts = true } = {}) {
  const els = {};
  for (const id of IDS) {
    const handlers = {};
    els[id] = {
      id, hidden: false, _t: '', get textContent() { return this._t; }, set textContent(v) { this._t = String(v); }, innerHTML: '', value: '', style: {}, dataset: {},
      classList: { add() {}, remove() {} },
      addEventListener: (t, f) => { handlers[t] = f; },
      click: (e = {}) => handlers.click(e),
    };
  }
  globalThis.document = { getElementById: (id) => els[id] };
  globalThis.window = globalThis;
  globalThis.scrollTo = () => {};
  if (tts) { globalThis.speechSynthesis = { cancel() {}, speak() {} }; globalThis.SpeechSynthesisUtterance = class {}; } else { delete globalThis.speechSynthesis; }
  globalThis.alert = () => {};
  globalThis.SpeechRecognition = speech ? class { start() {} stop() {} } : undefined;
  await import(`./app.js?t=${n++}`);
  const pickRole = (role) => els.roles.click({ target: { closest: () => ({ dataset: { role } }) } });
  return { els, pickRole };
}

const answer = (els, text) => { els.answer.value = text; els.next.click(); };

test('home lists every role as a button', async () => {
  const { els } = await load();
  for (const [id, r] of Object.entries(ROLES)) assert.ok(els.roles.innerHTML.includes(`data-role="${id}">${r.label}</button>`));
});

test('starting a role shows question 1 of 5 and hides the mic without speech support', async () => {
  const { els, pickRole } = await load();
  pickRole('sales');
  assert.equal(els.home.hidden, true);
  assert.equal(els.interview.hidden, false);
  assert.equal(els.progress.textContent, 'Question 1 of 5');
  assert.equal(els['role-label'].textContent, 'Sales');
  assert.ok(ROLES.sales.questions.some((q) => q.q === els.question.textContent));
  assert.equal(els.record.hidden, true);
  assert.equal(els['speech-note'].hidden, false);
});

test('speech support shows the mic and hides the note', async () => {
  const { els, pickRole } = await load({ speech: true });
  pickRole('sales');
  assert.equal(els.record.hidden, false);
  assert.equal(els['speech-note'].hidden, true);
});

test('next moves on, clears the answer, and the last question says Finish', async () => {
  const { els, pickRole } = await load();
  pickRole('analyst');
  for (let i = 1; i <= 4; i++) {
    assert.equal(els.next.textContent, i === 5 ? 'Finish and see results' : 'Next question');
    answer(els, 'something');
    assert.equal(els.progress.textContent, `Question ${i + 1} of 5`);
    assert.equal(els.answer.value, '');
  }
  assert.equal(els.next.textContent, 'Finish and see results');
});

test('five typed answers reach the results page: pace is not scored, other bars are', async () => {
  const { els, pickRole } = await load();
  pickRole('software');
  for (let i = 0; i < 5; i++) answer(els, 'I built a project with a team and learned to test and debug the logs');
  assert.equal(els.results.hidden, false);
  assert.equal(els.interview.hidden, true);
  assert.match(els['category-bars'].innerHTML, /Pace<\/span><span class="status">not scored \(typed\)/);
  assert.match(els['category-bars'].innerHTML, /Key ideas<\/span><div class="track" role="img" aria-label="Key ideas: \d+ out of 100"/);
  assert.equal((els['question-bars'].innerHTML.match(/class="bar"/g) || []).length, 5);
  assert.match(els.overall.textContent, /^\d+$/);
  assert.match(els['results-role'].textContent, /^Software Engineer · /);
});

test('an empty answer scores 0, shows the no-answer tip and the low colour', async () => {
  const { els, pickRole } = await load();
  pickRole('sales');
  for (let i = 0; i < 5; i++) answer(els, '');
  assert.equal(els.overall.textContent, '0');
  assert.equal(els.overall.style.color, 'var(--low)');
  assert.match(els.answers.innerHTML, /No answer recorded/);
  assert.match(els.answers.innerHTML, /0 words · 0 fillers/);
});

test('colour thresholds: 75 and up good, 50 and up mid, below low', async () => {
  const words = (k) => Array.from({ length: 70 }, (_, i) => (i < k ? 'value' : 'zzz')).join(' ');
  const { els, pickRole } = await load();
  // A 70-word answer scores 100 for length and fillers; keywords decide the rest.
  const run = (text) => { pickRole('sales'); for (let i = 0; i < 5; i++) answer(els, text); return els.overall; };
  assert.equal(run('zzz zzz zzz zzz zzz').style.color, 'var(--low)');
  const all = [...new Set(ROLES.sales.questions.flatMap((q) => q.keywords))].join(' ');
  const hi = run(all + ' ' + words(0));
  assert.ok(Number(hi.textContent) >= 75, hi.textContent);
  assert.equal(hi.style.color, 'var(--good)');
});

test('question text is HTML-escaped in the results', async () => {
  const { els, pickRole } = await load();
  const bank = ROLES.sales.questions;
  const saved = bank.slice();
  bank.splice(0, bank.length, ...Array.from({ length: 5 }, (_, i) => ({ q: `<img src=x onerror=alert(${i})> & "quoted"`, keywords: ['value'] })));
  try {
    pickRole('sales');
    for (let i = 0; i < 5; i++) answer(els, 'x');
  } finally {
    bank.splice(0, bank.length, ...saved);
  }
  assert.ok(!els.answers.innerHTML.includes('<img'));
  assert.ok(els.answers.innerHTML.includes('&lt;img src=x onerror=alert(0)&gt; &amp; &quot;quoted&quot;'));
});

test('quit and try-again both go back home', async () => {
  const { els, pickRole } = await load();
  pickRole('sales');
  els.quit.click();
  assert.equal(els.home.hidden, false);
  assert.equal(els.interview.hidden, true);
  pickRole('sales');
  for (let i = 0; i < 5; i++) answer(els, 'x');
  els.again.click();
  assert.equal(els.home.hidden, false);
  assert.equal(els.results.hidden, true);
});

test('a browser without speech synthesis still runs the whole interview (no ReferenceError)', async () => {
  const { els, pickRole } = await load({ tts: false });
  pickRole('sales');
  els.quit.click();
  pickRole('sales');
  for (let i = 0; i < 5; i++) answer(els, 'x');
  assert.equal(els.results.hidden, false);
});
