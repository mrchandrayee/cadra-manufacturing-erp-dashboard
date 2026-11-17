// Extracted from the visible editor panel in the supplied video:
// src > ui.ts > slidePill
// Transcription preserves the visible 16-line excerpt.

 // the pill: a full-size layer CLIPPED to the current tab
export function slidePill(pill, box, target, animate = true) {
  const W = box.scrollWidth, H = box.scrollHeight;
  const to = { l: target.offsetLeft, t: target.offsetTop,
    r: W - (target.offsetLeft + target.offsetWidth),
    b: H - (target.offsetTop + target.offsetHeight) };
  const clip = (e) =>
    `inset(${e.t}px ${e.r}px ${e.b}px ${e.l}px round 999px)`;
  const st = pill.__st, fwd = to.l > st.l;
  const [lead, trail] = fwd ? ['r', 'l'] : ['l', 'r'];
  const draw = () => gsap.set(pill, { clipPath: clip(st) });
  // the leading edge goes first and faster; the trailing follows
  gsap.to(st, { [lead]: to[lead], duration: 0.36,
    ease: 'power3.out', onUpdate: draw });
  gsap.to(st, { [trail]: to[trail], duration: 0.55,
    ease: 'power3.inOut', onUpdate: draw });
}
