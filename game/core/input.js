// TASK: keyboard + mouse input, sampled once per fixed step.
// Keys are edge-triggered for confirm/restart; movement and fire are held state.

function bindKeyboardInput() {
  const state = { down: {}, pressed: {} };
  function onKeyDown(e) {
    if (e.repeat) return;
    state.down[e.code] = true;
    state.pressed[e.code] = true;
    if (e.code === 'Space' || e.code.indexOf('Arrow') === 0) e.preventDefault();
  }
  function onKeyUp(e) {
    state.down[e.code] = false;
  }
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  return state;
}

function bindMouseInput(canvas) {
  const mouse = { x: VIEW_W / 2, y: VIEW_H / 2, down: false, clicked: false, moved: false };
  function toCanvas(e) {
    const r = canvas.getBoundingClientRect();
    mouse.x = (e.clientX - r.left) * (VIEW_W / r.width);
    mouse.y = (e.clientY - r.top) * (VIEW_H / r.height);
  }
  canvas.addEventListener('mousemove', function (e) { toCanvas(e); mouse.moved = true; });
  canvas.addEventListener('mousedown', function (e) { toCanvas(e); mouse.down = true; mouse.clicked = true; });
  window.addEventListener('mouseup', function () { mouse.down = false; });
  return mouse;
}

function clearInputOnBlur(kb, mouse) {
  window.addEventListener('blur', function () {
    const codes = Object.keys(kb.down);
    for (let i = 0; i < codes.length; i += 1) kb.down[codes[i]] = false;
    mouse.down = false;
  });
}

function keyHeld(kb, action) {
  const codes = KEYMAP[action];
  for (let i = 0; i < codes.length; i += 1) {
    if (kb.down[codes[i]]) return true;
  }
  return false;
}

function keyPressed(kb, action) {
  const codes = KEYMAP[action];
  for (let i = 0; i < codes.length; i += 1) {
    if (kb.pressed[codes[i]]) return true;
  }
  return false;
}

function consumePressed(kb) {
  kb.pressed = {};
}

// One sampled frame of input. confirm/restart are edge-triggered and consumed here.
function sampleGameInput(kb, mouse) {
  let mx = 0;
  let my = 0;
  if (keyHeld(kb, 'left')) mx -= 1;
  if (keyHeld(kb, 'right')) mx += 1;
  if (keyHeld(kb, 'up')) my -= 1;
  if (keyHeld(kb, 'down')) my += 1;
  const input = {
    moveX: mx,
    moveY: my,
    fire: keyHeld(kb, 'fire') || mouse.down,
    confirm: keyPressed(kb, 'fire') || mouse.clicked,
    restart: keyPressed(kb, 'restart'),
    pause: keyPressed(kb, 'pause'),
    mute: keyPressed(kb, 'mute'),
    mouseX: mouse.x,
    mouseY: mouse.y,
    mouseMoved: mouse.moved,
  };
  consumePressed(kb);
  mouse.clicked = false;
  return input;
}
