// TASK: arena floor, distance rings, and glass-jaw cracks.

function drawArenaFloor(ctx) {
  ctx.fillStyle = PALETTE.floor;
  ctx.fillRect(ARENA.x, ARENA.y, ARENA.w, ARENA.h);
  ctx.strokeStyle = PALETTE.grid;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = ARENA.x + 40; x < ARENA.x + ARENA.w; x += 40) {
    ctx.moveTo(x, ARENA.y);
    ctx.lineTo(x, ARENA.y + ARENA.h);
  }
  for (let y = ARENA.y + 40; y < ARENA.y + ARENA.h; y += 40) {
    ctx.moveTo(ARENA.x, y);
    ctx.lineTo(ARENA.x + ARENA.w, y);
  }
  ctx.stroke();
  ctx.strokeStyle = PALETTE.frame;
  ctx.lineWidth = 2;
  ctx.strokeRect(ARENA.x, ARENA.y, ARENA.w, ARENA.h);
}

// Concentric rings around the core: 90 px (x5), 150 px (x3, warning), 240 px (x2).
function drawDistanceRings(ctx, world) {
  const p = world.player;
  const rings = [
    { r: 240, color: PALETTE.ringFar, alpha: 0.07, label: 'x2' },
    { r: 150, color: PALETTE.ringMid, alpha: 0.14, label: 'x3' },
    { r: 90, color: PALETTE.ringNear, alpha: 0.10, label: 'x5' },
  ];
  for (let i = 0; i < rings.length; i += 1) {
    const ring = rings[i];
    ctx.globalAlpha = ring.alpha;
    ctx.strokeStyle = ring.color;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(p.x, p.y, ring.r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 0.8;
    ctx.fillStyle = ring.color;
    drawBitmapText(ctx, ring.label, p.x, p.y - ring.r - 12, 1, ring.color, 'center');
  }
  ctx.globalAlpha = 1;
}

function drawArenaCracks(ctx, world) {
  ctx.strokeStyle = '#9fb4dd';
  ctx.globalAlpha = 0.85;
  ctx.lineWidth = 2;
  for (let i = 0; i < world.cracks.length; i += 1) {
    const pts = world.cracks[i];
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let j = 1; j < pts.length; j += 1) ctx.lineTo(pts[j].x, pts[j].y);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}
