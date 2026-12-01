// TASK: screenshot scenes (?shot=). Each stages the real sim with an autopilot
// (aim at the nearest crystal, hold the target distance, fire in the target
// band), steps it until the wanted event, then renders one frame. Same seed
// always gives the same frame.

const SHOT_SCRIPTS = {
  cover: { seed: 7, wave: 3, score: 2450, band: 3, cap: 3600, minCrystals: 3 },
  risk: { seed: 11, wave: 4, score: 3890, band: 5, cap: 3600, minCrystals: 3 },
  wave: { seed: 5, wave: 6, score: 5210, band: 0, cap: 190, holdFireUntil: 120 },
  gameover: { seed: 3, wave: 0, score: 0, band: 0, cap: 3600 },
};

function noopShotInput(world) {
  return {
    moveX: 0, moveY: 0, fire: false, confirm: false, restart: false,
    pause: false, mute: false,
    mouseX: world.player.x, mouseY: world.player.y - 10, mouseMoved: false,
  };
}

// Autopilot: hold `target` px from the nearest crystal, fire in the wanted band.
// holdFire (wave shot) stages the arena full before opening fire.
function shotAutopilot(world, name, holdFire) {
  const p = world.player;
  const target = name === 'risk' ? 60 : name === 'cover' ? 120 : 165;
  let best = null;
  let bd = Infinity;
  for (let i = 0; i < world.crystals.length; i += 1) {
    const c = world.crystals[i];
    const d = dist2(c.x, c.y, p.x, p.y);
    if (d < bd) { bd = d; best = c; }
  }
  const idle = {
    moveX: 0, moveY: 0, fire: false, confirm: false, restart: false,
    pause: false, mute: false, mouseX: p.x, mouseY: p.y - 10, mouseMoved: true,
  };
  if (!best) return idle;
  const d = Math.sqrt(bd);
  const dx = best.x - p.x;
  const dy = best.y - p.y;
  const dl = Math.max(1, d);
  let mx = 0;
  let my = 0;
  if (d > target + 6) { mx = dx / dl; my = dy / dl; }
  else if (d < target - 6) { mx = -dx / dl; my = -dy / dl; }
  // Sidestep live shards (same read a human makes from the glint ray).
  let threat = null;
  let td = Infinity;
  for (let i = 0; i < world.shards.length; i += 1) {
    const s = world.shards[i];
    if (s.age <= SHARD_GLINT_FRAMES) continue;
    const dd = Math.sqrt(dist2(s.x, s.y, p.x, p.y));
    if (dd < 120 && dd < td) { td = dd; threat = s; }
  }
  if (threat) {
    const tx = Math.cos(threat.angle);
    const ty = Math.sin(threat.angle);
    const px = -ty;
    const py = tx;
    const side = (p.x - threat.x) * px + (p.y - threat.y) * py >= 0 ? 1 : -1;
    mx = px * side * 1.6;
    my = py * side * 1.6;
    mx += ((p.x - threat.x) / Math.max(1, td)) * 0.6;
    my += ((p.y - threat.y) / Math.max(1, td)) * 0.6;
  }
  for (let i = 0; i < world.crystals.length; i += 1) {
    const c = world.crystals[i];
    if (c === best) continue;
    const dd = Math.sqrt(dist2(c.x, c.y, p.x, p.y));
    if (dd < 55) {
      mx += ((p.x - c.x) / Math.max(1, dd)) * 0.8;
      my += ((p.y - c.y) / Math.max(1, dd)) * 0.8;
    }
  }
  const ml = Math.sqrt(mx * mx + my * my);
  if (ml > 0) { mx /= ml; my /= ml; }
  const band = distanceBand(bd);
  const wantBand = name === 'risk' ? 5 : name === 'cover' ? 3 : 0;
  const fire = holdFire ? false : name === 'wave' ? d < 420 : band === wantBand;
  return {
    moveX: mx, moveY: my, fire: fire, confirm: false, restart: false,
    pause: false, mute: false, mouseX: best.x, mouseY: best.y, mouseMoved: true,
  };
}

function runShotScene(name, world, renderOnce) {
  const spec = SHOT_SCRIPTS[name] || SHOT_SCRIPTS.cover;
  if (name === 'gameover') {
    startRun(world);
    world.lives = 1;
    world.score = 1870;
    world.directorHold = true;
    world.waveQueue.length = 0;
    spawnCrystal(world, 'drifter', world.player.x, world.player.y - 60);
    let frames = 0;
    while (world.mode !== 'GAMEOVER' && frames < spec.cap) {
      stepWorld(world, noopShotInput(world));
      frames += 1;
    }
    for (let i = 0; i < 30; i += 1) stepWorld(world, noopShotInput(world));
    renderOnce();
    return { frames: frames, met: world.mode === 'GAMEOVER' };
  }
  startRun(world);
  startWave(world, spec.wave);
  world.score = spec.score;
  if (name === 'cover' || name === 'risk') {
    // Pre-place three extra crystals so the wanted shatter lands in a busy arena.
    spawnCrystal(world, 'drifter', ARENA.x + 120, ARENA.y + 60);
    spawnCrystal(world, 'bouncer', ARENA.x + ARENA.w - 120, ARENA.y + 80);
    spawnCrystal(world, 'dart', ARENA.x + 140, ARENA.y + ARENA.h - 70);
  }
  if (name === 'wave') {
    // Stage the wave-6 mix by hand: no director spawns, seven crystals spread
    // out, converge for 120 frames, then open fire for the last stretch.
    world.directorHold = true;
    spawnCrystal(world, 'drifter', ARENA.x + 140, ARENA.y + 46);
    spawnCrystal(world, 'bouncer', ARENA.x + ARENA.w - 140, ARENA.y + 46);
    spawnCrystal(world, 'dart', ARENA.x + 140, ARENA.y + ARENA.h - 46);
    spawnCrystal(world, 'geode', ARENA.x + ARENA.w - 140, ARENA.y + ARENA.h - 46);
    spawnCrystal(world, 'drifter', ARENA.x + ARENA.w / 2, ARENA.y + 46);
    spawnCrystal(world, 'bouncer', ARENA.x + 190, ARENA.y + ARENA.h / 2);
    spawnCrystal(world, 'dart', ARENA.x + ARENA.w - 190, ARENA.y + ARENA.h / 2);
  }
  let frames = 0;
  let met = false;
  while (frames < spec.cap) {
    const holdFire = name === 'wave' && frames < (spec.holdFireUntil || 0);
    stepWorld(world, shotAutopilot(world, name, holdFire));
    frames += 1;
    const evs = drainWorldEvents(world);
    for (let i = 0; i < evs.length; i += 1) {
      // Cover/risk want a busy frame: the wanted shatter plus more crystals alive.
      if (evs[i].type === 'shatter' && evs[i].band === spec.band && world.crystals.length >= (spec.minCrystals || 0)) met = true;
    }
    if (name === 'wave' && frames >= spec.cap) break;
    if (met) {
      for (let i = 0; i < 4; i += 1) stepWorld(world, shotAutopilot(world, name));
      frames += 4;
      break;
    }
    if (world.mode === 'GAMEOVER') break;
  }
  renderOnce();
  return { frames: frames, met: met };
}
