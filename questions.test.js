// Round 10 role checks: each role listed in ROLE_ITEMS has 10 questions, 5+ keywords each,
// and a sample answer that scores above an empty one. No question text repeats in any role.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ROLES } from './questions.js';
import { scoreAnswer } from './scoring.js';

const ROLE_ITEMS = ['analyst', 'frontend', 'backend'];

for (const id of ROLE_ITEMS) {
  test(`role ${id}: label, 10 questions, at least 5 keywords each`, () => {
    const role = ROLES[id];
    assert.ok(role && typeof role.label === 'string' && role.label.length > 0);
    assert.equal(role.questions.length, 10);
    for (const q of role.questions) {
      assert.equal(typeof q.q, 'string');
      assert.ok(q.keywords.length >= 5, `${id}: "${q.q}" has ${q.keywords.length} keywords`);
    }
  });

  test(`role ${id}: a sample answer scores above an empty one`, () => {
    for (const q of ROLES[id].questions) {
      const sample = `In my work I checked ${q.keywords.slice(0, 5).join(', ')} and explained the result with an example.`;
      const good = scoreAnswer({ text: sample, keywords: q.keywords });
      const empty = scoreAnswer({ text: '', keywords: q.keywords });
      assert.ok(good.overall > empty.overall, `${id}: "${q.q}" sample ${good.overall} not above empty ${empty.overall}`);
    }
  });
}

test('no question text is repeated in any role', () => {
  const seen = new Map();
  for (const [roleId, role] of Object.entries(ROLES)) {
    for (const q of role.questions) {
      assert.ok(!seen.has(q.q), `"${q.q}" appears in ${seen.get(q.q)} and ${roleId}`);
      seen.set(q.q, roleId);
    }
  }
});
