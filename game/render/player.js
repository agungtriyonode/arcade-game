// TASK: draw the player core (glow + aim tick) and pulses.

function drawPlayerCore(ctx, world) {
  const p = world.player;
  if (p.invuln > 0 && world.frame % 8 < 4) return;
  const glow = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, 34);
  glow.addColorStop(0, 'rgba(110,231,255,0.55)');
  glow.addColorStop(1, 'rgba(110,231,255,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(p.x, p.y, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.player;
  ctx.beginPath();
  ctx.arc(p.x, p.y, PLAYER_CFG.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.playerGlow;
  ctx.beginPath();
  ctx.arc(p.x, p.y, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.player;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(p.x + Math.cos(p.aim) * (PLAYER_CFG.radius + 2), p.y + Math.sin(p.aim) * (PLAYER_CFG.radius + 2));
  ctx.lineTo(p.x + Math.cos(p.aim) * (PLAYER_CFG.radius + 12), p.y + Math.sin(p.aim) * (PLAYER_CFG.radius + 12));
  ctx.stroke();
}

function drawPulses(ctx, world) {
  ctx.fillStyle = PALETTE.pulse;
  for (let i = 0; i < world.pulses.length; i += 1) {
    const p = world.pulses[i];
    ctx.beginPath();
    ctx.arc(p.x, p.y, PULSE_CFG.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 0.4;
    ctx.beginPath();
    ctx.arc(p.x - p.vx * 1.2, p.y - p.vy * 1.2, PULSE_CFG.radius * 0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}
