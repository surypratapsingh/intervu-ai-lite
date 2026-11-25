import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ROLES, pickQuestions } from './questions.js';

const texts = (qs) => qs.map((q) => q.q);

test('pickQuestions: rand=0 always swaps with the first slot (fixed Fisher-Yates order)', () => {
  const pool = ROLES.sales.questions;
  const expected = [...pool];
  for (let i = expected.length - 1; i > 0; i--) [expected[i], expected[0]] = [expected[0], expected[i]];
  assert.deepEqual(texts(pickQuestions('sales', pool.length, () => 0)), texts(expected));
});

test('pickQuestions: rand just under 1 keeps the original order (j = i)', () => {
  const pool = ROLES.software.questions;
  assert.deepEqual(texts(pickQuestions('software', pool.length, () => 0.999999)), texts(pool));
});

test('pickQuestions: any question can come first', () => {
  const pool = ROLES.analyst.questions;
  const firsts = new Set();
  for (let k = 0; k < pool.length; k++) firsts.add(pickQuestions('analyst', pool.length, () => k / pool.length)[0].q);
  assert.ok(firsts.size > 1);
});

test('pickQuestions: returns n distinct questions, caps at the pool size and never mutates the bank', () => {
  const before = texts(ROLES.marketing.questions);
  const six = pickQuestions('marketing', 6);
  assert.equal(new Set(texts(six)).size, 6);
  assert.equal(pickQuestions('marketing', 99).length, before.length);
  assert.equal(pickQuestions('marketing', 0).length, 0);
  assert.deepEqual(texts(ROLES.marketing.questions), before);
});

test('pickQuestions: every pick is a question of that role', () => {
  for (const id of Object.keys(ROLES)) {
    for (const q of pickQuestions(id, 5)) assert.ok(ROLES[id].questions.includes(q));
  }
});

test('pickQuestions: unknown role throws', () => {
  assert.throws(() => pickQuestions('astronaut'));
});

test('question bank: keywords are unique lowercase words, questions are unique within a role', () => {
  for (const [id, role] of Object.entries(ROLES)) {
    assert.ok(role.label, id);
    assert.equal(new Set(texts(role.questions)).size, role.questions.length, `${id} repeats a question`);
    for (const q of role.questions) {
      assert.equal(new Set(q.keywords).size, q.keywords.length, `${q.q} repeats a keyword`);
      for (const k of q.keywords) assert.match(k, /^[a-z]+$/, `${id}: keyword ${k}`);
    }
  }
});
