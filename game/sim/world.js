// TASK: world state + fixed-step simulation (pure: no DOM, no unseeded randomness).
// Modes: TITLE (ambient demo) / PLAY / DEAD (20-frame freeze) / GAMEOVER.

function createWorld(seed) {
  return {
    seed: seed >>> 0,
    rngSpawn: makeStreamRng(seed, 'spawn'),
    rngFx: makeStreamRng(seed, 'fx'),
    rngShard: makeStreamRng(seed, 'shard'),
    frame: 0,
    mode: 'TITLE',
    player: {
      x: ARENA.x + ARENA.w / 2,
      y: ARENA.y + ARENA.h / 2,
      aim: -Math.PI / 2,
      fireCd: 0,
      invuln: 0,
    },
    pulses: [],
    crystals: [],
    shards: [],
    parts: [],
    popups: [],
    score: 0,
    best: 0,
    lives: PLAYER_CFG.lives,
    wave: 0,
    bestWave: 0,
    waveQueue: [],
    waveSpawnT: 0,
    waveClearT: 0,
    waveSpeed: 1,
    directorHold: false,
    kills: 0,
    riskShots: 0,
    safeShots: 0,
    riskScore: 0,
    safeScore: 0,
    deathCause: '',
    deathT: 0,
    overT: 0,
    shake: 0,
    hitstop: 0,
    cracks: [],
    events: [],
    titleT: 0,
  };
}

function reseedWorld(world, seed) {
  world.seed = seed >>> 0;
  world.rngSpawn = makeStreamRng(seed, 'spawn');
  world.rngFx = makeStreamRng(seed, 'fx');
  world.rngShard = makeStreamRng(seed, 'shard');
}

function stepTitleAmbient(world) {
  world.titleT += 1;
  if (world.titleT % 100 === 0 && world.crystals.length < 7) {
    const side = Math.floor(world.rngSpawn() * 4);
    let x = ARENA.x + 60;
    let y = ARENA.y + 60;
    if (side === 0) { x = ARENA.x + world.rngSpawn() * ARENA.w; y = ARENA.y + 20; }
    if (side === 1) { x = ARENA.x + world.rngSpawn() * ARENA.w; y = ARENA.y + ARENA.h - 20; }
    if (side === 2) { x = ARENA.x + 20; y = ARENA.y + world.rngSpawn() * ARENA.h; }
    if (side === 3) { x = ARENA.x + ARENA.w - 20; y = ARENA.y + world.rngSpawn() * ARENA.h; }
    const types = ['drifter', 'bouncer', 'dart', 'geode'];
    spawnCrystal(world, types[Math.floor(world.rngSpawn() * types.length)], x, y);
  }
  advanceCrystals(world);
  advanceWorldFx(world);
}

function stepWorld(world, input) {
  world.frame += 1;
  if (world.hitstop > 0) {
    world.hitstop -= 1;
    return;
  }
  if (world.shake > 0) world.shake -= 1;
  if (world.mode === 'TITLE') {
    stepTitleAmbient(world);
    if (input.confirm) startRun(world);
    return;
  }
  if (world.mode === 'DEAD') {
    world.deathT += 1;
    advanceWorldFx(world);
    if (world.deathT >= 20) beginDeathFreeze(world);
    return;
  }
  if (world.mode === 'GAMEOVER') {
    world.overT += 1;
    advanceWorldFx(world);
    if (input.confirm && world.overT > 24) restartRun(world);
    return;
  }
  // PLAY
  movePlayer(world, input);
  firePulseIfReady(world, input);
  advancePulses(world);
  advanceCrystals(world);
  advanceShards(world);
  advanceWaveDirector(world);
  checkCollisions(world);
  advanceWorldFx(world);
}
