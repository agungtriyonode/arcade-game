// TASK: HUD (score big on top, lives in a corner, wave number).

function padWave(n) {
  return n < 10 ? '0' + n : String(n);
}

function drawHud(ctx, world) {
  ctx.fillStyle = 'rgba(7,11,22,0.85)';
  ctx.fillRect(0, 0, VIEW_W, 64);
  ctx.fillStyle = PALETTE.frame;
  ctx.fillRect(0, 64, VIEW_W, 2);
  drawBitmapText(ctx, 'SCORE', VIEW_W / 2, 6, 1, PALETTE.dim, 'center');
  drawBitmapText(ctx, String(world.score), VIEW_W / 2, 16, 4, PALETTE.text, 'center');
  drawBitmapText(ctx, 'LIVES', 24, 10, 1, PALETTE.dim, 'left');
  for (let i = 0; i < world.lives; i += 1) {
    ctx.fillStyle = PALETTE.playerGlow;
    ctx.beginPath();
    ctx.arc(34 + i * 22, 34, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.player;
    ctx.beginPath();
    ctx.arc(34 + i * 22, 34, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  drawBitmapText(ctx, 'WAVE ' + padWave(Math.max(1, world.wave)), VIEW_W - 24, 10, 2, PALETTE.text, 'right');
  drawBitmapText(ctx, 'BEST ' + world.best, VIEW_W - 24, 34, 1, PALETTE.dim, 'right');
}
