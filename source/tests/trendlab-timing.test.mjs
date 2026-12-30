import test from 'node:test';
import assert from 'node:assert/strict';
import { flashcardTiming } from '../app/homepage-poc/projects/trendlab-timing.ts';

test('the 30-second Knovus example uses the course scripts and reserves the logo second', () => {
  const original = flashcardTiming(30, false);
  assert.deepEqual(original.beats.map(beat => beat.start), [0, 6.1, 21.4]);
  assert.equal(original.spoken, 10.8);
  assert.equal(original.gap, 18.2);
  assert.match(original.feedback, /less than half/);
  const fit = flashcardTiming(30, true);
  assert.equal(fit.spoken, 23.6);
  assert.equal(fit.gap, 5.4);
  assert.match(fit.feedback, /fit their slots/);
  assert.equal(fit.beats.at(-1).line, 'What will you try?');
});

test('retiming preserves the draft and every sample fit stays within the available time', () => {
  assert.equal(flashcardTiming(5, false).gap, -6.8);
  // The total can fit while the middle line still runs past its cut.
  assert.match(flashcardTiming(12, false).feedback, /Shorten the line/);
  for (let length = 5; length <= 45; length++) {
    assert.equal(flashcardTiming(length, false).spoken, 10.8);
    const { beats, budget, gap } = flashcardTiming(length, true);
    assert.equal(budget, length - 1);
    assert.ok(gap >= 0);
    assert.equal(beats[0].start, 0);
    assert.ok(beats.every(({ start }, i) => start < budget && (!i || start > beats[i - 1].start)));
  }
});
