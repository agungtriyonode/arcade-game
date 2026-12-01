// TASK: title / death / game-over overlays.

function drawTitleOverlay(ctx, world) {
  ctx.fillStyle = 'rgba(7,11,22,0.62)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  drawBitmapText(ctx, 'GLASSJAW', VIEW_W / 2, 118, 7, PALETTE.text, 'center');
  drawBitmapText(ctx, 'BREAK THE PATTERN', VIEW_W / 2, 178, 2, PALETTE.playerGlow, 'center');
  const lines = titleRuleLines();
  for (let i = 0; i < lines.length; i += 1) {
    drawBitmapText(ctx, lines[i], VIEW_W / 2, 232 + i * 30, 2, PALETTE.text, 'center');
  }
  if (world.best > 0) drawBitmapText(ctx, 'BEST ' + world.best, VIEW_W / 2, 340, 2, PALETTE.popupX3, 'center');
  if (world.frame % 60 < 40) {
    drawBitmapText(ctx, 'PRESS SPACE TO START', VIEW_W / 2, 392, 2, PALETTE.text, 'center');
  }
  drawBitmapText(ctx, 'WASD MOVE - MOUSE AIM - SPACE FIRE', VIEW_W / 2, 452, 1, PALETTE.dim, 'center');
}

function drawDeadBanner(ctx, world) {
  const label = world.deathCause === 'SHARD' ? 'SHATTERED BY A SHARD' : 'SHATTERED BY A CRYSTAL';
  ctx.fillStyle = 'rgba(7,11,22,0.45)';
  ctx.fillRect(0, VIEW_H / 2 - 52, VIEW_W, 76);
  drawBitmapText(ctx, label, VIEW_W / 2, VIEW_H / 2 - 38, 3, PALETTE.danger, 'center');
  drawBitmapText(ctx, world.lives > 0 ? 'LIVES LEFT ' + world.lives : 'NO LIVES LEFT', VIEW_W / 2, VIEW_H / 2 + 2, 2, PALETTE.text, 'center');
}

function drawGameOverOverlay(ctx, world) {
  ctx.fillStyle = 'rgba(7,11,22,0.72)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  drawBitmapText(ctx, 'GAME OVER', VIEW_W / 2, 108, 6, PALETTE.danger, 'center');
  drawBitmapText(ctx, 'FINAL SCORE', VIEW_W / 2, 196, 2, PALETTE.dim, 'center');
  drawBitmapText(ctx, String(world.score), VIEW_W / 2, 222, 6, PALETTE.text, 'center');
  drawBitmapText(ctx, 'BEST WAVE ' + padWave(Math.max(1, world.bestWave)), VIEW_W / 2, 306, 2, PALETTE.text, 'center');
  drawBitmapText(ctx, 'KILLED BY ' + (world.deathCause || 'THE ARENA'), VIEW_W / 2, 340, 2, PALETTE.popupX3, 'center');
  if (world.best > 0) drawBitmapText(ctx, 'BEST ' + world.best, VIEW_W / 2, 374, 2, PALETTE.dim, 'center');
  if (world.overT % 60 < 40) {
    drawBitmapText(ctx, 'PRESS SPACE TO RETRY', VIEW_W / 2, 424, 2, PALETTE.text, 'center');
  }
}
