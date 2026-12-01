// TASK: world event queue (sim -> main: sounds, shot staging, tests).
// Events are plain data; render never reads them, only drains them.

function pushWorldEvent(world, type, data) {
  const ev = { type: type, frame: world.frame };
  const keys = Object.keys(data || {});
  for (let i = 0; i < keys.length; i += 1) ev[keys[i]] = data[keys[i]];
  world.events.push(ev);
}

function drainWorldEvents(world) {
  const out = world.events;
  world.events = [];
  return out;
}
