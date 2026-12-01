// TASK: boot (play loop vs ?shot= staging), input wiring, sounds from events.
// ?shot=cover|risk|wave|gameover stages that scene, paints it, sets
// window.__shotReady. ?seed=N fixes the run; without it runs count up from
// the bounty date so no two runs share a pattern.

function bootGame() {
  const keyErr = validateKeymap();
  if (keyErr) throw new Error('bad keymap: ' + keyErr);
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  const seedParam = Number.parseInt(params.get('seed') || '', 10);
  const seed = Number.isInteger(seedParam) ? seedParam : 20261202;
  const world = createWorld(seed);

  function renderOnce() {
    renderFrame(ctx, world);
  }

  if (shot) {
    runShotScene(shot, world, renderOnce);
    renderOnce();
    document.documentElement.dataset.ready = '1';
    window.__shotReady = true;
    return;
  }

  const kb = bindKeyboardInput();
  const mouse = bindMouseInput(canvas);
  clearInputOnBlur(kb, mouse);
  let runSeed = seed;
  let paused = false;

  function sfxForEvent(ev) {
    if (ev.type === 'pulse') playSfx('pulse');
    else if (ev.type === 'shatter') playSfx('shatter' + ev.band);
    else if (ev.type === 'hurt') playSfx('hurt');
    else if (ev.type === 'wave') playSfx('wave');
    else if (ev.type === 'gameover') playSfx('gameover');
  }

  function stepOnce() {
    const input = sampleGameInput(kb, mouse);
    if (input.mute) setMuted(!isMuted());
    if (input.pause) paused = !paused;
    if (paused) return;
    if (input.confirm || input.fire) unlockAudio();
    if (input.confirm && (world.mode === 'TITLE' || world.mode === 'GAMEOVER')) {
      runSeed += 1;
      reseedWorld(world, runSeed);
    }
    if (input.restart && (world.mode === 'PLAY' || world.mode === 'GAMEOVER')) {
      runSeed += 1;
      reseedWorld(world, runSeed);
      restartRun(world);
    }
    stepWorld(world, input);
    const evs = drainWorldEvents(world);
    for (let i = 0; i < evs.length; i += 1) sfxForEvent(evs[i]);
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden && world.mode === 'PLAY') paused = true;
  });

  startFixedLoop(stepOnce, renderOnce);
}

bootGame();
