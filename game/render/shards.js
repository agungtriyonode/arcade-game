// TASK: draw shards (glint ray while arming, flying triangle after).

function drawShards(ctx, world) {
  for (let i = 0; i < world.shards.length; i += 1) {
    const s = world.shards[i];
    const dx = Math.cos(s.angle);
    const dy = Math.sin(s.angle);
    if (s.age <= SHARD_GLINT_FRAMES) {
      const pulse = 0.45 + 0.4 * Math.sin(s.age * 1.2);
      ctx.globalAlpha = pulse;
      ctx.strokeStyle = PALETTE.shardGlint;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x + dx * 30, s.y + dy * 30);
      ctx.stroke();
      ctx.fillStyle = PALETTE.shardGlint;
      ctx.beginPath();
      ctx.arc(s.x, s.y, 3, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.globalAlpha = 1;
      ctx.fillStyle = PALETTE.shard;
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.angle);
      ctx.beginPath();
      ctx.moveTo(9, 0);
      ctx.lineTo(-6, -5);
      ctx.lineTo(-3, 0);
      ctx.lineTo(-6, 5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }
  ctx.globalAlpha = 1;
}
