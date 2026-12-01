// TASK: shatter (distance band -> multiplier -> score + shards + fx).
// Also owns burst particles + popups: the visible/audible payoff of a shatter.

function distanceBand(d2) {
  if (d2 < BAND_NEAR2) return 5;
  if (d2 < BAND_MID2) return 3;
  if (d2 < BAND_FAR2) return 2;
  return 1;
}

function spawnBurstParts(world, x, y, color, n) {
  for (let i = 0; i < n; i += 1) {
    const a = world.rngFx() * Math.PI * 2;
    const sp = 1 + world.rngFx() * 3.5;
    world.parts.push({
      x: x, y: y,
      vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
      ttl: 18 + Math.floor(world.rngFx() * 14), age: 0,
      color: color, size: 2 + world.rngFx() * 3,
    });
  }
}

function advanceWorldFx(world) {
  for (let i = world.parts.length - 1; i >= 0; i -= 1) {
    const p = world.parts[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vx *= 0.94;
    p.vy *= 0.94;
    p.age += 1;
    if (p.age >= p.ttl) world.parts.splice(i, 1);
  }
  for (let i = world.popups.length - 1; i >= 0; i -= 1) {
    const p = world.popups[i];
    p.y -= 0.7;
    p.ttl -= 1;
    if (p.ttl <= 0) world.popups.splice(i, 1);
  }
}

function shatterCrystal(world, crystal) {
  const d2 = dist2(crystal.x, crystal.y, world.player.x, world.player.y);
  const band = distanceBand(d2);
  const gained = CRYSTAL_BASE_SCORE * bandMultiplier(band);
  addScore(world, gained, band);
  world.kills += 1;
  const popupColor = band === 5 ? PALETTE.popupX5 : band === 3 ? PALETTE.popupX3 : band === 2 ? PALETTE.popupX2 : PALETTE.popupX1;
  const label = band === 5 ? 'x5 POINT BLANK +' + gained : 'x' + band + ' +' + gained;
  world.popups.push({ x: crystal.x, y: crystal.y - 10, text: label, ttl: 55, color: popupColor });
  spawnBurstParts(world, crystal.x, crystal.y, crystal.color, band >= 3 ? 14 : 8);
  spawnShardBurst(world, crystal.x, crystal.y, band, crystal.type);
  if (band >= 3) world.hitstop = 3;
  world.shake = Math.max(world.shake, band >= 5 ? 8 : band >= 3 ? 5 : 2);
  pushWorldEvent(world, 'shatter', { band: band, gained: gained, x: crystal.x, y: crystal.y });
}
