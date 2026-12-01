// TASK: draw crystals (faceted polygons; geode has a bright inner core).

function drawCrystals(ctx, world) {
  for (let i = 0; i < world.crystals.length; i += 1) {
    const c = world.crystals[i];
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(c.rot);
    ctx.beginPath();
    for (let k = 0; k < c.sides; k += 1) {
      const a = (k / c.sides) * Math.PI * 2;
      const rr = c.r * c.verts[k];
      const px = Math.cos(a) * rr;
      const py = Math.sin(a) * rr;
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = c.color;
    ctx.fill();
    ctx.globalAlpha = 0.55;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.globalAlpha = 0.25;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    for (let k = 0; k < c.sides; k += 2) {
      const a = (k / c.sides) * Math.PI * 2;
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * c.r * c.verts[k], Math.sin(a) * c.r * c.verts[k]);
    }
    ctx.stroke();
    if (c.type === 'geode') {
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = '#fff3c4';
      ctx.beginPath();
      ctx.arc(0, 0, c.r * 0.32, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}
