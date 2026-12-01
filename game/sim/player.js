// TASK: player core (move, aim, fire, damage, respawn).

function movePlayer(world, input) {
  const p = world.player;
  let mx = input.moveX;
  let my = input.moveY;
  const len = Math.sqrt(mx * mx + my * my);
  if (len > 0) {
    mx /= len;
    my /= len;
    p.x += mx * PLAYER_CFG.speed;
    p.y += my * PLAYER_CFG.speed;
  }
  p.x = clampNum(p.x, ARENA.x + PLAYER_CFG.radius, ARENA.x + ARENA.w - PLAYER_CFG.radius);
  p.y = clampNum(p.y, ARENA.y + PLAYER_CFG.radius, ARENA.y + ARENA.h - PLAYER_CFG.radius);
  if (input.mouseMoved) p.aim = angleToPoint(p.x, p.y, input.mouseX, input.mouseY);
  if (p.fireCd > 0) p.fireCd -= 1;
  if (p.invuln > 0) p.invuln -= 1;
}

function firePulseIfReady(world, input) {
  const p = world.player;
  if (!input.fire || p.fireCd > 0) return;
  p.fireCd = PLAYER_CFG.fireCooldown;
  spawnPulse(world, p.x + Math.cos(p.aim) * (PLAYER_CFG.radius + 6), p.y + Math.sin(p.aim) * (PLAYER_CFG.radius + 6), p.aim);
  pushWorldEvent(world, 'pulse', {});
}

// Seeded crack polyline on the arena frame: one per lost life (the "glass jaw").
function makeArenaCrack(world) {
  const edge = Math.floor(world.rngFx() * 4);
  const pts = [];
  let x = ARENA.x;
  let y = ARENA.y;
  if (edge === 0) { x = ARENA.x + 40 + world.rngFx() * (ARENA.w - 80); y = ARENA.y; }
  if (edge === 1) { x = ARENA.x + 40 + world.rngFx() * (ARENA.w - 80); y = ARENA.y + ARENA.h; }
  if (edge === 2) { x = ARENA.x; y = ARENA.y + 40 + world.rngFx() * (ARENA.h - 80); }
  if (edge === 3) { x = ARENA.x + ARENA.w; y = ARENA.y + 40 + world.rngFx() * (ARENA.h - 80); }
  pts.push({ x: x, y: y });
  let cx = x;
  let cy = y;
  for (let i = 0; i < 5; i += 1) {
    cx += (world.rngFx() - 0.5) * 36;
    cy += (world.rngFx() - 0.5) * 36;
    if (edge === 0) cy += 8;
    if (edge === 1) cy -= 8;
    if (edge === 2) cx += 8;
    if (edge === 3) cx -= 8;
    pts.push({ x: cx, y: cy });
  }
  return pts;
}

function damagePlayer(world, cause) {
  const p = world.player;
  if (world.mode !== 'PLAY' || p.invuln > 0) return;
  world.lives -= 1;
  world.deathCause = cause;
  world.cracks.push(makeArenaCrack(world));
  // The hit bursts nearby crystals (no score) and clears shards: a fair reset.
  for (let i = world.crystals.length - 1; i >= 0; i -= 1) {
    const c = world.crystals[i];
    if (dist2(c.x, c.y, p.x, p.y) < 170 * 170) {
      spawnBurstParts(world, c.x, c.y, c.color, 8);
      world.crystals.splice(i, 1);
    }
  }
  world.shards.length = 0;
  world.shake = 14;
  world.mode = 'DEAD';
  world.deathT = 0;
  pushWorldEvent(world, 'hurt', { cause: cause, lives: world.lives });
}

function respawnPlayer(world) {
  const p = world.player;
  p.x = ARENA.x + ARENA.w / 2;
  p.y = ARENA.y + ARENA.h / 2;
  p.aim = -Math.PI / 2;
  p.fireCd = 0;
  p.invuln = PLAYER_CFG.invulnFrames;
  world.mode = 'PLAY';
  pushWorldEvent(world, 'respawn', {});
}
