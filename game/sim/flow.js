// TASK: run flow (title -> play -> dead freeze -> game over -> restart).

function startRun(world) {
  world.score = 0;
  world.lives = PLAYER_CFG.lives;
  world.wave = 0;
  world.bestWave = 0;
  world.kills = 0;
  world.riskShots = 0;
  world.safeShots = 0;
  world.riskScore = 0;
  world.safeScore = 0;
  world.pulses.length = 0;
  world.crystals.length = 0;
  world.shards.length = 0;
  world.parts.length = 0;
  world.popups.length = 0;
  world.cracks.length = 0;
  world.events.length = 0;
  world.deathCause = '';
  world.deathT = 0;
  world.overT = 0;
  world.hitstop = 0;
  world.shake = 0;
  world.directorHold = false;
  world.player.x = ARENA.x + ARENA.w / 2;
  world.player.y = ARENA.y + ARENA.h / 2;
  world.player.aim = -Math.PI / 2;
  world.player.fireCd = 0;
  world.player.invuln = 0;
  world.mode = 'PLAY';
  startWave(world, 1);
  pushWorldEvent(world, 'start', {});
}

function restartRun(world) {
  startRun(world);
}

function beginDeathFreeze(world) {
  // Called from stepWorld when DEAD freeze ends.
  if (world.lives <= 0) {
    trackBestScore(world);
    world.mode = 'GAMEOVER';
    world.overT = 0;
    pushWorldEvent(world, 'gameover', { score: world.score, bestWave: world.bestWave, cause: world.deathCause });
  } else {
    respawnPlayer(world);
  }
}
