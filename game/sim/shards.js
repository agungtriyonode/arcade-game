// TASK: shards (the dangerous fragments of a shatter).
// Glint 10 frames with a direction ray, then fly up to SHARD_RANGE and fade.
// Shards are hazards, never new crystals: they cannot be shot.

function spawnShardBurst(world, x, y, band, type) {
  const count = type === 'geode' ? 5 : band >= 3 ? 4 : 2;
  const base = world.rngShard() * Math.PI * 2;
  for (let i = 0; i < count; i += 1) {
    const a = base + (i / count) * Math.PI * 2 + (world.rngShard() - 0.5) * 0.5;
    world.shards.push({
      x: x, y: y,
      angle: a,
      speed: SHARD_SPEED,
      age: 0,
      traveled: 0,
      range: SHARD_RANGE,
    });
  }
}

function advanceShards(world) {
  for (let i = world.shards.length - 1; i >= 0; i -= 1) {
    const s = world.shards[i];
    s.age += 1;
    if (s.age <= SHARD_GLINT_FRAMES) continue;
    s.x += Math.cos(s.angle) * s.speed;
    s.y += Math.sin(s.angle) * s.speed;
    s.traveled += s.speed;
    if (s.traveled >= s.range) world.shards.splice(i, 1);
  }
}
