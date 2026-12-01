// TASK: fixed 60 Hz loop driven by rAF timestamps (max 5 steps per frame).
// The timestamp comes only from the rAF argument; a long stall is dropped.

function startFixedLoop(stepFn, renderFn) {
  let last = 0;
  let acc = 0;
  function frame(now) {
    if (last === 0) last = now;
    let dt = (now - last) / 1000;
    last = now;
    if (dt > 0.25) dt = 0.25;
    acc += dt;
    let n = 0;
    while (acc >= STEP && n < 5) {
      stepFn();
      acc -= STEP;
      n += 1;
    }
    if (n === 5) acc = 0;
    renderFn();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
