# gull-rock-light

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/akhsma/gull-rock-light/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/akhsma/gull-rock-light/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

The Last Light of Gull Rock — a point-and-click adventure. All art is drawn in canvas code and all sound is generated with WebAudio — no external assets, no network requests.

**The story:** Mira, apprentice keeper of the Gull Rock lighthouse, must relight the lamp before the supply ship *Kestrel* reaches the rocks at nightfall. The lamp is cold: no wick, no oil, no spark.

**How to play:** Click a hotspot to walk to it and interact. Click an item in the inventory strip, then click a hotspot, to use the item there. Esc closes dialogue. Arrow keys / WASD nudge Mira.

**The puzzle chain:** find Bram's lost pipe in the rowboat → return it to Old Bram for his flint and the tip about the oil shed → take kerosene and a spare wick from the shed → use the brass key on the lighthouse door → in the lamp room, fit the wick, fill the kerosene, strike the flint. Bram remembers what you did; his dialogue changes as the evening goes on.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a desktop browser.

## Hand it in

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

---

<sub>Entered on [make.fun](https://make.fun/?ref=vxe4s4ah&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
