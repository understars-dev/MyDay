// Pure timer transitions. A pause preserves the original duration and exact remaining time.
export function emptyTimer() {
  return { durationMs: 0, remainingMs: 0, running: false, endAt: 0 };
}
export function parseTimer(value) {
  try { return { ...emptyTimer(), ...(value ? JSON.parse(value) : {}) }; }
  catch { return emptyTimer(); }
}
export function remainingTime(timer, now = Date.now()) {
  return Math.max(0, timer.running ? timer.endAt - now : timer.remainingMs);
}
export function isPaused(timer) {
  return !timer.running && timer.remainingMs > 0;
}
export function startTimer(durationMs, now = Date.now()) {
  if (!Number.isFinite(durationMs) || durationMs <= 0) throw Error("Укажите продолжительность больше нуля");
  return { durationMs, remainingMs: durationMs, running: true, endAt: now + durationMs };
}
export function pauseTimer(timer, now = Date.now()) {
  if (!timer.running) return timer;
  const remainingMs = remainingTime(timer, now);
  return remainingMs > 0 ? { ...timer, remainingMs, running: false, endAt: 0 } : emptyTimer();
}
export function resumeTimer(timer, now = Date.now()) {
  if (!isPaused(timer)) return timer;
  return { ...timer, running: true, endAt: now + timer.remainingMs };
}
