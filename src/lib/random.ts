/**
 * Deterministic pseudo-random generator.
 *
 * Scene geometry is generated during render, so using Math.random() there
 * makes components impure and violates React's render rules. A seeded PRNG
 * keeps the scene stable across re-renders while still looking organic.
 */
export function createSeededRandom(seed = 1337): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}
