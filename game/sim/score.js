// TASK: scoring (band multiplier + risk/safe stats for the x5 test).

function bandMultiplier(band) {
  return band;
}

function addScore(world, gained, band) {
  world.score += gained;
  if (band >= 3) {
    world.riskShots += 1;
    world.riskScore += gained;
  } else {
    world.safeShots += 1;
    world.safeScore += gained;
  }
}

function trackBestScore(world) {
  if (world.score > world.best) world.best = world.score;
}
