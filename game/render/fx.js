// TASK: draw burst particles and floating score popups.

function drawParticles(ctx, world) {
  for (let i = 0; i < world.parts.length; i += 1) {
    const p = world.parts[i];
    ctx.globalAlpha = Math.max(0, 1 - p.age / p.ttl);
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
  }
  ctx.globalAlpha = 1;
}

function drawPopups(ctx, world) {
  for (let i = 0; i < world.popups.length; i += 1) {
    const p = world.popups[i];
    const a = p.ttl < 15 ? p.ttl / 15 : 1;
    ctx.globalAlpha = a;
    drawBitmapText(ctx, p.text, p.x, p.y, 2, p.color, 'center');
  }
  ctx.globalAlpha = 1;
}
