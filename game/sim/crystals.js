// TASK: crystal types + movement (drifter, bouncer, dart, geode).

const CRYSTAL_TYPES = {
  drifter: { r: 16, speed: 0.9, color: '#6ee7ff', sides: 6 },
  bouncer: { r: 14, speed: 1.5, color: '#b78cff', sides: 5 },
  dart: { r: 10, speed: 2.6, color: '#ff5d7a', sides: 3 },
  geode: { r: 26, speed: 0.6, color: '#ffd166', sides: 8 },
};

function spawnCrystal(world, type, x, y) {
  const t = CRYSTAL_TYPES[type];
  const p = world.player;
  const dir = normalizeVec(p.x - x, p.y - y);
  const speed = t.speed * (world.waveSpeed || 1);
  let vx = dir.x * speed;
  let vy = dir.y * speed;
  if (type === 'bouncer') {
    const a = world.rngSpawn() * Math.PI * 2;
    vx = Math.cos(a) * speed;
    vy = Math.sin(a) * speed;
  }
  const verts = [];
  for (let i = 0; i < t.sides; i += 1) {
    verts.push(0.78 + world.rngSpawn() * 0.3);
  }
  world.crystals.push({
    id: world.frame * 1000 + world.crystals.length,
    type: type,
    x: x,
    y: y,
    vx: vx,
    vy: vy,
    r: t.r,
    speed: speed,
    color: t.color,
    sides: t.sides,
    rot: world.rngSpawn() * Math.PI * 2,
    rotV: (world.rngSpawn() - 0.5) * 0.05,
    verts: verts,
  });
}

function advanceCrystals(world) {
  const p = world.player;
  for (let i = 0; i < world.crystals.length; i += 1) {
    const c = world.crystals[i];
    c.rot += c.rotV;
    if (c.type === 'dart') {
      const want = angleToPoint(c.x, c.y, p.x, p.y);
      let cur = Math.atan2(c.vy, c.vx);
      let d = want - cur;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      cur += clampNum(d, -0.06, 0.06);
      c.vx = Math.cos(cur) * c.speed;
      c.vy = Math.sin(cur) * c.speed;
    }
    if (c.type === 'bouncer') {
      const dir = normalizeVec(p.x - c.x, p.y - c.y);
      c.vx += dir.x * 0.012;
      c.vy += dir.y * 0.012;
      const sp = Math.sqrt(c.vx * c.vx + c.vy * c.vy);
      const cap = c.speed * 1.4;
      if (sp > cap) { c.vx = (c.vx / sp) * cap; c.vy = (c.vy / sp) * cap; }
    }
    c.x += c.vx;
    c.y += c.vy;
    if (c.type === 'bouncer') {
      if (c.x < ARENA.x + c.r) { c.x = ARENA.x + c.r; c.vx = Math.abs(c.vx); }
      if (c.x > ARENA.x + ARENA.w - c.r) { c.x = ARENA.x + ARENA.w - c.r; c.vx = -Math.abs(c.vx); }
      if (c.y < ARENA.y + c.r) { c.y = ARENA.y + c.r; c.vy = Math.abs(c.vy); }
      if (c.y > ARENA.y + ARENA.h - c.r) { c.y = ARENA.y + ARENA.h - c.r; c.vy = -Math.abs(c.vy); }
    } else {
      if (c.x < ARENA.x - 40) c.x = ARENA.x - 40;
      if (c.x > ARENA.x + ARENA.w + 40) c.x = ARENA.x + ARENA.w + 40;
      if (c.y < ARENA.y - 40) c.y = ARENA.y - 40;
      if (c.y > ARENA.y + ARENA.h + 40) c.y = ARENA.y + ARENA.h + 40;
    }
  }
}
