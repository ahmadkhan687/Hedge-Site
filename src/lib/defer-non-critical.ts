export function deferNonCritical(fn: () => void, timeoutMs: number) {
  if ("requestIdleCallback" in window) {
    const idleId = window.requestIdleCallback(fn, { timeout: timeoutMs });
    return () => window.cancelIdleCallback(idleId);
  }

  const timeoutId = globalThis.setTimeout(fn, timeoutMs);
  return () => globalThis.clearTimeout(timeoutId);
}

export function onFirstUserIntent(fn: () => void) {
  const events: (keyof WindowEventMap)[] = [
    "pointerdown",
    "touchstart",
    "wheel",
    "keydown",
  ];

  const onIntent = () => {
    cleanup();
    fn();
  };
  const cleanup = () => {
    for (const event of events) {
      window.removeEventListener(event, onIntent);
    }
  };

  for (const event of events) {
    window.addEventListener(event, onIntent, { passive: true });
  }

  return cleanup;
}
