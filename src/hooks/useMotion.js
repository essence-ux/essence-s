export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Publishes an element's height as --h so CSS can keep tall sticky blocks fully scrollable.
export function watchHeight(el) {
  if (!el) return;
  const ro = new ResizeObserver(() => el.style.setProperty('--h', `${el.offsetHeight}px`));
  ro.observe(el);
  return () => ro.disconnect();
}
