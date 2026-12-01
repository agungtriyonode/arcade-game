// TASK: one frame (arena, entities, fx, HUD, overlays) in draw order.

function renderFrame(ctx, world) {
  ctx.save();
  ctx.fillStyle = PALETTE.bg;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  if (world.shake > 0) {
    const s = world.shake;
    ctx.translate(Math.sin(world.frame * 1.7) * s * 0.5, Math.cos(world.frame * 1.3) * s * 0.5);
  }
  drawArenaFloor(ctx);
  drawArenaCracks(ctx, world);
  if (world.mode === 'PLAY' || world.mode === 'DEAD') drawDistanceRings(ctx, world);
  drawCrystals(ctx, world);
  drawShards(ctx, world);
  if (world.mode !== 'TITLE') drawPlayerCore(ctx, world);
  drawPulses(ctx, world);
  drawParticles(ctx, world);
  drawPopups(ctx, world);
  ctx.restore();
  if (world.mode !== 'TITLE') drawHud(ctx, world);
  if (world.mode === 'TITLE') drawTitleOverlay(ctx, world);
  if (world.mode === 'DEAD') drawDeadBanner(ctx, world);
  if (world.mode === 'GAMEOVER') drawGameOverOverlay(ctx, world);
}
