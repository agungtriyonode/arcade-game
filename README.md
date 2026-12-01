# GLASSJAW — Break the Pattern

[![best-arcade-game-20261201-2000](https://make.fun/badge/best-arcade-game-20261201-2000)](https://make.fun/bounty/best-arcade-game-20261201-2000)
[![best-arcade-game-20261201-2000](https://make.fun/badge/best-arcade-game-20261201-2000/entries)](https://make.fun/bounty/best-arcade-game-20261201-2000)
[![best-arcade-game-20261201-2000](https://make.fun/badge/best-arcade-game-20261201-2000/prize)](https://make.fun/bounty/best-arcade-game-20261201-2000)

You are a core of energy in a crystal arena. Waves of crystals close in —
shatter them with pulses before they touch you.

## The signature: SHATTER DISTANCE

The closer you are when a crystal shatters, the bigger the multiplier —
but the shards bite. A close shatter sprays dangerous fragments that fly
up to 150 px, and every shard can cost you a life.

- **x1** — shatter from 240 px or further (safe)
- **x2** — 150–239 px (safe)
- **x3** — 90–149 px (inside shard range)
- **x5 POINT BLANK** — under 90 px (inside shard range, biggest payoff)

Three concentric rings around your core show the bands. Every life you lose
cracks the arena frame — the glass jaw, wearing down in plain sight.

## How to play

- **WASD / arrow keys** — move the core
- **Mouse** — aim
- **SPACE / click (hold)** — fire pulses (auto-fire while held)
- **R** — restart a run
- **P** — pause, **M** — mute

Four crystal types, scripted waves 1–6 and beyond: slow **drifters**,
diagonal **bouncers**, fast homing **darts**, and big **geodes** that burst
into six shards. Clear a wave for a bonus, climb the waves, chase the best
score. Three lives — a crystal touch or a shard hit costs one.

## Play it

```sh
node serve.ts
# open http://localhost:8080
```

No build step, no network: `game/` is plain static files, every sound is
synthesized in the browser, and the font is drawn from a bitmap table in
`game/render/text.js`. The simulation runs at a fixed 60 Hz from seeded
streams, so the same seed always plays the same game.
