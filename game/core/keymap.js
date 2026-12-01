// TASK: the key map (one binding per action; validated at boot).

const KEYMAP = {
  up: ['KeyW', 'ArrowUp'],
  down: ['KeyS', 'ArrowDown'],
  left: ['KeyA', 'ArrowLeft'],
  right: ['KeyD', 'ArrowRight'],
  fire: ['Space'],
  restart: ['KeyR'],
  pause: ['KeyP'],
  mute: ['KeyM'],
};

function validateKeymap() {
  const seen = {};
  const actions = Object.keys(KEYMAP);
  for (let i = 0; i < actions.length; i += 1) {
    const codes = KEYMAP[actions[i]];
    for (let j = 0; j < codes.length; j += 1) {
      if (seen[codes[j]]) return 'duplicate key ' + codes[j] + ' in ' + seen[codes[j]] + ' and ' + actions[i];
      seen[codes[j]] = actions[i];
    }
  }
  return '';
}
