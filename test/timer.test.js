import { test } from 'node:test';
import assert from 'node:assert/strict';
import { emptyTimer, parseTimer, remainingTime, isPaused, startTimer, pauseTimer, resumeTimer } from '../public/timer.js';

test('pause and resume preserve remaining milliseconds and original duration', () => {
  const running = startTimer(600000, 1000);
  const paused = pauseTimer(running, 111250);
  assert.equal(paused.durationMs, 600000);
  assert.equal(paused.remainingMs, 489750);
  assert.equal(remainingTime(paused, 1000000), 489750);
  assert.equal(isPaused(paused), true);
  const resumed = resumeTimer(paused, 1000000);
  assert.equal(resumed.endAt, 1489750);
  assert.equal(remainingTime(resumed, 1000000), 489750);
  assert.equal(remainingTime(resumed, 1001000), 488750);
  assert.equal(remainingTime(resumed, 1489750), 0);
});
test('a paused timer survives storage and multiple pauses', () => {
  let timer = startTimer(60000, 0);
  timer = pauseTimer(timer, 10500);
  timer = parseTimer(JSON.stringify(timer));
  timer = resumeTimer(timer, 90000);
  timer = pauseTimer(timer, 100000);
  assert.equal(remainingTime(timer, 200000), 39500);
  timer = resumeTimer(timer, 200000);
  assert.equal(timer.endAt, 239500);
});
test('idle, expired or already-running timer is never restarted by resume', () => {
  const idle = emptyTimer();
  assert.deepEqual(resumeTimer(idle, 100), idle);
  const running = startTimer(1000, 0);
  assert.equal(resumeTimer(running, 500), running);
  const expired = pauseTimer(running, 1000);
  assert.deepEqual(expired, idle);
  assert.throws(() => startTimer(0), /больше нуля/);
});
