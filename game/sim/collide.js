// TASK: collisions (pulse vs crystal, crystal vs core, shard vs core).

function pulseHitsCrystal(world) {
  for (let i = world.pulses.length - 1; i >= 0; i -= 1) {
    const pulse = world.pulses[i];
    let hit = -1;
    for (let j = 0; j < world.crystals.length; j += 1) {
      const c = world.crystals[j];
      const rr = c.r + PULSE_CFG.radius;
      if (dist2(pulse.x, pulse.y, c.x, c.y) < rr * rr) { hit = j; break; }
    }
    if (hit >= 0) {
      const c = world.crystals[hit];
      world.crystals.splice(hit, 1);
      world.pulses.splice(i, 1);
      shatterCrystal(world, c);
    }
  }
}

function crystalTouchesCore(world) {
  const p = world.player;
  for (let i = world.crystals.length - 1; i >= 0; i -= 1) {
    const c = world.crystals[i];
    const rr = c.r + PLAYER_CFG.radius - 2;
    if (dist2(c.x, c.y, p.x, p.y) < rr * rr) {
      spawnBurstParts(world, c.x, c.y, c.color, 8);
      world.crystals.splice(i, 1);
      damagePlayer(world, 'CRYSTAL');
      return;
    }
  }
}

function shardHitsCore(world) {
  const p = world.player;
  for (let i = world.shards.length - 1; i >= 0; i -= 1) {
    const s = world.shards[i];
    if (s.age <= SHARD_GLINT_FRAMES) continue;
    const rr = 10 + PLAYER_CFG.radius - 2;
    if (dist2(s.x, s.y, p.x, p.y) < rr * rr) {
      world.shards.splice(i, 1);
      damagePlayer(world, 'SHARD');
      return;
    }
  }
}

function checkCollisions(world) {
  if (world.mode !== 'PLAY') return;
  pulseHitsCrystal(world);
  if (world.mode !== 'PLAY') return;
  crystalTouchesCore(world);
  if (world.mode !== 'PLAY') return;
  shardHitsCore(world);
}
