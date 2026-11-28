// Tiny shared state between the GSAP choreography (Motion.js) and the three.js
// scene (FloatingV.js), so the two engines stay decoupled but in sync.
// intro: 0 → 1 while the hero introduces the monogram. Defaults to 1 (no intro).
export const bus = { intro: 1 };
