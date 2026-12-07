// The puzzle chain, solved from the story, not by combining everything:
// rowboat hides Bram's pipe -> pipe to Bram earns the flint and the tip
// about the oil shed -> shed gives kerosene and a spare wick -> brass key
// opens the lighthouse door -> in the lamp room, in order, wick, kerosene,
// flint lights the lamp. Wrong orders get a sensible Mira line, never a
// dead end. Bram remembers what Mira has done.
import { LINES } from './dialogue.js';

export function createPuzzleFlags() {
  return {
    pipeFound: false,
    pipeGiven: false,
    shedLooted: false,
    doorUnlocked: false,
    lampWick: false,
    lampFuel: false,
    lampLit: false,
    won: false,
  };
}

/**
 * Run a hotspot interaction after Mira arrives. `game` is the live state
 * object main.js owns: { flags, inventory, dialogue, audio, scene, screen }.
 * Returns nothing; it sets dialogue lines, items and flags.
 */
export function interactHotspot(game, hotspotId, usedItem) {
  const { flags, inventory, dialogue, audio } = game;
  const say = (line) => {
    dialogue.show(line);
    audio.talk();
  };

  // --- Using an item on a hotspot ---------------------------------------
  if (usedItem) {
    if (hotspotId === 'door' && usedItem === 'key') {
      if (!flags.doorUnlocked) {
        flags.doorUnlocked = true;
        audio.unlockDoor();
        say(LINES.doorUnlocked);
        game.enterLampRoomSoon = true;
        return;
      }
      game.scene = 'lamp';
      game.mira.x = 200;
      game.mira.tx = null;
      return;
    }
    if (hotspotId === 'lamp') {
      if (usedItem === 'wick' && !flags.lampWick) {
        flags.lampWick = true;
        inventory.remove('wick');
        audio.pickup();
        say(LINES.lampWickFitted);
        return;
      }
      if (usedItem === 'wick' && flags.lampWick) {
        say(LINES.lampNoFuel);
        audio.denied();
        return;
      }
      if (usedItem === 'kerosene') {
        if (!flags.lampWick) {
          say(LINES.lampNoWick);
          audio.denied();
          return;
        }
        if (!flags.lampFuel) {
          flags.lampFuel = true;
          inventory.remove('kerosene');
          audio.pickup();
          say(LINES.lampFuelled);
          return;
        }
      }
      if (usedItem === 'flint') {
        if (!flags.lampWick) {
          say(LINES.lampNoWick);
          audio.denied();
          return;
        }
        if (!flags.lampFuel) {
          say(LINES.lampNoFuel);
          audio.denied();
          return;
        }
        flags.lampLit = true;
        flags.won = true;
        inventory.remove('flint');
        audio.lit();
        say(LINES.lampLit);
        game.winSoon = true;
        return;
      }
      if (usedItem === 'key') {
        say(LINES.lampWrongKey);
        audio.denied();
        return;
      }
      if (usedItem === 'watch') {
        say(LINES.lampWrongWatch);
        audio.denied();
        return;
      }
      if (usedItem === 'pipe') {
        say(LINES.lampWrongPipe);
        audio.denied();
        return;
      }
    }
    if (hotspotId === 'bram' && usedItem === 'pipe') {
      givePipeToBram(game);
      return;
    }
    say(LINES.genericUse);
    audio.denied();
    return;
  }

  // --- Plain clicks (no item in hand) ------------------------------------
  switch (hotspotId) {
    case 'rowboat': {
      if (!flags.pipeFound) {
        flags.pipeFound = true;
        inventory.add('pipe');
        audio.pickup();
        say(LINES.rowboatPipe);
      } else {
        say(LINES.rowboatEmpty);
      }
      break;
    }
    case 'bram': {
      if (flags.lampLit) {
        say(LINES.bramLit);
      } else if (flags.pipeGiven) {
        say(LINES.bramAfter);
      } else if (inventory.has('pipe')) {
        givePipeToBram(game);
      } else {
        say(LINES.bramFirst);
      }
      break;
    }
    case 'shed': {
      if (!flags.shedLooted) {
        flags.shedLooted = true;
        inventory.add('kerosene');
        inventory.add('wick');
        audio.pickup();
        say(LINES.shedFirst);
      } else {
        say(LINES.shedEmpty);
      }
      break;
    }
    case 'board': {
      say(LINES.board);
      break;
    }
    case 'door': {
      if (flags.doorUnlocked) {
        game.scene = 'lamp';
        game.mira.x = 200;
        game.mira.tx = null;
        audio.click();
      } else {
        say(LINES.doorLocked);
      }
      break;
    }
    case 'lamp': {
      if (flags.lampLit) {
        say(LINES.lampLit);
      } else if (!flags.lampWick) {
        say(LINES.lampCold);
      } else if (!flags.lampFuel) {
        say(LINES.lampNoFuel);
      } else {
        say({ speaker: 'Mira', text: 'Wick trimmed, tank full. One strike of the flint and she\u2019ll burn.' });
      }
      break;
    }
    case 'window': {
      say(LINES.windowLook);
      break;
    }
    case 'stairs': {
      game.scene = 'cove';
      game.mira.x = 950;
      game.mira.tx = null;
      audio.click();
      break;
    }
    default: {
      break;
    }
  }
}

function givePipeToBram(game) {
  const { flags, inventory, dialogue, audio } = game;
  flags.pipeGiven = true;
  inventory.remove('pipe');
  inventory.add('flint');
  audio.pickup();
  dialogue.show(LINES.bramPipe);
}

/** The pocket watch's own line, used from the inventory strip. */
export function checkWatch(game) {
  game.dialogue.show(LINES.watchCheck);
  game.audio.talk();
}
