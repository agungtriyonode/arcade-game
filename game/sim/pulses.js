// TASK: pulses (player shots: straight, fast, short-lived).

function spawnPulse(world, x, y, angle) {
  world.pulses.push({
    x: x,
    y: y,
    vx: Math.cos(angle) * PULSE_CFG.speed,
    vy: Math.sin(angle) * PULSE_CFG.speed,
    life: PULSE_CFG.lifeFrames,
  });
}

function advancePulses(world) {
  for (let i = world.pulses.length - 1; i >= 0; i -= 1) {
    const p = world.pulses[i];
    p.x += p.vx;
    p.y += p.vy;
    p.life -= 1;
    if (p.life <= 0 || p.x < ARENA.x || p.x > ARENA.x + ARENA.w || p.y < ARENA.y || p.y > ARENA.y + ARENA.h) {
      world.pulses.splice(i, 1);
    }
  }
}
