// TASK: scripted wave director (4 crystal types, escalation by table).

const WAVES = [
  null,
  { drift: 6, boun: 0, dart: 0, geode: 0, interval: 90, speed: 1.0 },
  { drift: 5, boun: 4, dart: 0, geode: 0, interval: 75, speed: 1.05 },
  { drift: 6, boun: 4, dart: 3, geode: 0, interval: 65, speed: 1.1 },
  { drift: 4, boun: 4, dart: 3, geode: 2, interval: 60, speed: 1.15 },
  { drift: 6, boun: 5, dart: 5, geode: 3, interval: 55, speed: 1.2 },
  { drift: 8, boun: 6, dart: 6, geode: 4, interval: 50, speed: 1.25 },
];

function waveSpec(n) {
  if (n >= 1 && n <= 6) return WAVES[n];
  const b = WAVES[6];
  const extra = n - 6;
  return {
    drift: b.drift + extra,
    boun: b.boun + extra,
    dart: b.dart + extra,
    geode: b.geode + Math.floor(extra / 2),
    interval: 45,
    speed: 1.25 + 0.03 * extra,
  };
}

// Build the spawn queue for wave n: shuffled type list, one delay per crystal.
function startWave(world, n) {
  const spec = waveSpec(n);
  world.wave = n;
  if (n > world.bestWave) world.bestWave = n;
  const list = [];
  let i;
  for (i = 0; i < spec.drift; i += 1) list.push('drifter');
  for (i = 0; i < spec.boun; i += 1) list.push('bouncer');
  for (i = 0; i < spec.dart; i += 1) list.push('dart');
  for (i = 0; i < spec.geode; i += 1) list.push('geode');
  for (i = list.length - 1; i > 0; i -= 1) {
    const j = Math.floor(world.rngSpawn() * (i + 1));
    const t = list[i];
    list[i] = list[j];
    list[j] = t;
  }
  world.waveQueue = [];
  for (i = 0; i < list.length; i += 1) {
    world.waveQueue.push({ type: list[i], delay: i === 0 ? 30 : spec.interval });
  }
  world.waveSpawnT = 0;
  world.waveClearT = 0;
  world.waveSpeed = spec.speed;
  pushWorldEvent(world, 'wave', { wave: n });
}

// Pick an arena-edge point at least 220 px from the player.
function pickSpawnPoint(world) {
  for (let tries = 0; tries < 8; tries += 1) {
    const side = Math.floor(world.rngSpawn() * 4);
    let x = ARENA.x;
    let y = ARENA.y;
    if (side === 0) { x = ARENA.x + world.rngSpawn() * ARENA.w; y = ARENA.y + 4; }
    if (side === 1) { x = ARENA.x + world.rngSpawn() * ARENA.w; y = ARENA.y + ARENA.h - 4; }
    if (side === 2) { x = ARENA.x + 4; y = ARENA.y + world.rngSpawn() * ARENA.h; }
    if (side === 3) { x = ARENA.x + ARENA.w - 4; y = ARENA.y + world.rngSpawn() * ARENA.h; }
    if (dist2(x, y, world.player.x, world.player.y) >= 220 * 220) return { x: x, y: y };
  }
  return { x: ARENA.x + 20, y: ARENA.y + 20 };
}

function advanceWaveDirector(world) {
  if (world.directorHold || world.mode !== 'PLAY') return;
  if (world.waveQueue.length > 0) {
    world.waveSpawnT += 1;
    const next = world.waveQueue[0];
    if (world.waveSpawnT >= next.delay) {
      world.waveQueue.shift();
      world.waveSpawnT = 0;
      const p = pickSpawnPoint(world);
      spawnCrystal(world, next.type, p.x, p.y);
    }
    return;
  }
  if (world.wave > 0 && world.crystals.length === 0) {
    world.waveClearT += 1;
    if (world.waveClearT === 90) {
      const bonus = 25 * world.wave;
      world.score += bonus;
      pushWorldEvent(world, 'waveclear', { wave: world.wave, bonus: bonus });
      world.popups.push({ x: VIEW_W / 2, y: VIEW_H / 2 - 40, text: 'WAVE CLEAR +' + bonus, ttl: 90, color: PALETTE.popupX3 });
      startWave(world, world.wave + 1);
    }
  }
}
