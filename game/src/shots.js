// The screenshot scenes behind ?shot=start|play|end. Each one stages a real
// game state (title over the cove, mid-puzzle with Bram talking, lamp lit
// with the win screen) at a fixed time so the same seed always gives the
// same frame.
import { LINES } from './dialogue.js';

/** Stage `name` on the live game object. `api` carries main.js's helpers. */
export function stageShot(name, game, api) {
  const { resetGame, dialogue, inventory, flags } = api;
  game.time = 2.5;
  game.beamAngle = 0.35;
  if (name === 'start') {
    resetGame();
    game.screen = 'title';
    game.mira.x = 560;
    game.mira.dir = 1;
    dialogue.show(LINES.intro);
    return;
  }
  if (name === 'play') {
    resetGame();
    game.screen = 'play';
    // Mid-puzzle: the pipe is returned, Bram has given the flint and the
    // shed has given kerosene and a spare wick; the door is still locked.
    flags.pipeFound = true;
    flags.pipeGiven = true;
    flags.shedLooted = true;
    inventory.add('flint');
    inventory.add('kerosene');
    inventory.add('wick');
    game.mira.x = 690;
    game.mira.dir = -1;
    dialogue.show(LINES.bramPipe);
    return;
  }
  // end: the lamp is lit, the beam sweeps, the win screen is up.
  resetGame();
  game.scene = 'lamp';
  game.screen = 'win';
  flags.pipeFound = true;
  flags.pipeGiven = true;
  flags.shedLooted = true;
  flags.doorUnlocked = true;
  flags.lampWick = true;
  flags.lampFuel = true;
  flags.lampLit = true;
  flags.won = true;
  inventory.remove('flint');
  inventory.remove('kerosene');
  inventory.remove('wick');
  game.mira.x = 560;
  game.mira.dir = 1;
  dialogue.show(LINES.lampLit);
}
