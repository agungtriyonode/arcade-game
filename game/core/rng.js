// TASK: seeded RNG streams (deterministic; the sim never uses unseeded randomness).
// mulberry32, one stream per purpose so fx never disturbs spawns.

function makeRng(seed) {
  let a = seed >>> 0;
  return function nextRandom() {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashTag(tag) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < tag.length; i += 1) {
    h = Math.imul(h ^ tag.charCodeAt(i), 16777619);
  }
  return h >>> 0;
}

function makeStreamRng(seed, tag) {
  return makeRng((seed ^ hashTag(tag)) >>> 0);
}
