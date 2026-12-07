import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { keywordScore } from './scoring.js';

const hit = (text, kw) => keywordScore(text, [kw]).matched.length === 1;

describe('short keywords match whole words with plain suffixes only', () => {
  it('"log" matches log, logs, logging but not logic or login', () => {
    assert.ok(hit('I would log it', 'log'));
    assert.ok(hit('add more logs', 'log'));
    assert.ok(hit('logging helps', 'log'));
    assert.ok(!hit('the logic was wrong', 'log'));
    assert.ok(!hit('after login it failed', 'log'));
  });
  it('"bar" and "plan" do not match unrelated longer words', () => {
    assert.ok(hit('a bar chart', 'bar'));
    assert.ok(!hit('it barely moved', 'bar'));
    assert.ok(hit('I planned the launch', 'plan'));
    assert.ok(!hit('save the planet', 'plan'));
  });
  it('long keywords still match by stem', () => {
    assert.ok(hit('we did validation first', 'validate'));
    assert.ok(hit('I isolated the module', 'isolate'));
  });
});
