// The dialogue box and every line in the game. Lines live here so the
// puzzles only name a key and the box renders speaker + text. Bram remembers
// what Mira has done: his lines change after the pipe is returned, and again
// after the lamp is lit.
import { PALETTE, STAGE_HEIGHT, STAGE_WIDTH } from './config.js';

export const LINES = {
  intro: {
    speaker: 'Mira',
    text: 'Dusk already. The Kestrel makes the rocks by nightfall — and the lamp is cold. I have to relight it before dark.',
  },
  board: {
    speaker: 'Notice board',
    text: '\u201cKESTREL DUE BEFORE NIGHTFALL. Keeper\u2019s orders: lamp lit by dusk, no exceptions. — The Harbourmaster\u201d',
  },
  bramFirst: {
    speaker: 'Old Bram',
    text: 'Evening, Mira. Ship\u2019s coming and the light\u2019s out, eh? I\u2019d help, but I lost my pipe in the rowboat and a man can\u2019t think without his pipe.',
  },
  bramPipe: {
    speaker: 'Old Bram',
    text: 'My pipe! You found her! Here — take my flint, lass. And the spare wick\u2019s in the oil shed, with the kerosene. Now go light that lamp!',
  },
  bramAfter: {
    speaker: 'Old Bram',
    text: 'The wick\u2019s in the shed, the kerosene beside it. And mind the door — that brass key of yours turns it, sure as sunrise.',
  },
  bramLit: {
    speaker: 'Old Bram',
    text: 'There she burns! Look at her go, Mira. The Kestrel\u2019ll see that light ten miles off. Your father would be proud.',
  },
  rowboatPipe: {
    speaker: 'Mira',
    text: 'Something wedged under the thwart — Bram\u2019s pipe! It smells of his pipeweed. He\u2019ll be glad to see this again.',
  },
  rowboatEmpty: {
    speaker: 'Mira',
    text: 'Just oars and a bailer now. The tide rocks her gentle as a cradle.',
  },
  shedFirst: {
    speaker: 'Mira',
    text: 'Kerosene can — full, good — and a spare wick, coiled neat. Bram keeps everything shipshape. These are coming with me.',
  },
  shedEmpty: {
    speaker: 'Mira',
    text: 'Nothing left but rags and the smell of oil. I have what I need.',
  },
  doorLocked: {
    speaker: 'Mira',
    text: 'Locked tight. The brass key in my pocket should turn it — I need to use the key on the door.',
  },
  doorUnlocked: {
    speaker: 'Mira',
    text: 'The brass key turns with a clunk. Up the stairs — the lamp room is waiting.',
  },
  lampCold: {
    speaker: 'Mira',
    text: 'The great lamp, cold and dark. No wick in the burner, no oil in the tank. I need a wick first, then kerosene, then a spark.',
  },
  lampNoWick: {
    speaker: 'Mira',
    text: 'No wick in the burner — a spark would have nothing to catch. I should fit the spare wick first.',
  },
  lampNoFuel: {
    speaker: 'Mira',
    text: 'The wick is trimmed and waiting, but the tank is dry. Kerosene first, then the flint.',
  },
  lampWickFitted: {
    speaker: 'Mira',
    text: 'Wick fitted and trimmed, neat as a sailor\u2019s knot. Now the kerosene.',
  },
  lampFuelled: {
    speaker: 'Mira',
    text: 'Kerosene glugs into the tank. The wick drinks it up, dark and ready. One spark and we\u2019re alight.',
  },
  lampLit: {
    speaker: 'Mira',
    text: 'It catches! The flame blooms gold behind the glass — the light is back!',
  },
  lampWrongKey: {
    speaker: 'Mira',
    text: 'The key won\u2019t help here. The lamp needs a wick, kerosene, and a spark — in that order.',
  },
  lampWrongWatch: {
    speaker: 'Mira',
    text: 'No time to check the hour now. The lamp first — the Kestrel is counting on it.',
  },
  lampWrongPipe: {
    speaker: 'Mira',
    text: 'Bram\u2019s pipe belongs with Bram, not the lamp. The flint is what makes the spark.',
  },
  watchCheck: {
    speaker: 'Mira',
    text: 'Half past five. The Kestrel rounds the point by seven. Two hours of dusk — if I hurry.',
  },
  stairsDown: {
    speaker: 'Mira',
    text: 'Down the winding stair, back to the cove. The lamp is waiting.',
  },
  windowLook: {
    speaker: 'Mira',
    text: 'Through the glass: the cove below, the sea turning to ink. The Kestrel\u2019s lantern winks out there, waiting for mine.',
  },
  doorAfterLit: {
    speaker: 'Old Bram',
    text: 'There she burns! Look at her go, Mira. The Kestrel\u2019ll see that light ten miles off.',
  },
  genericUse: {
    speaker: 'Mira',
    text: 'That doesn\u2019t belong there.',
  },
};

/** A small stateful box: one line at a time, speaker name above the text. */
export function createDialogueBox() {
  let current = null;
  return {
    get current() {
      return current;
    },
    show(line) {
      current = { speaker: line.speaker, text: line.text };
    },
    showText(speaker, text) {
      current = { speaker, text };
    },
    clear() {
      current = null;
    },
    draw(ctx) {
      if (!current) return;
      const boxW = 880;
      const boxH = 96;
      const x = (STAGE_WIDTH - boxW) / 2;
      const y = 28;
      ctx.fillStyle = PALETTE.dialogueBg;
      ctx.strokeStyle = PALETTE.accent;
      ctx.lineWidth = 2;
      roundRect(ctx, x, y, boxW, boxH, 10);
      ctx.fill();
      ctx.stroke();
      // Speaker tab, tucked over the box's top-left corner.
      ctx.font = 'bold 17px Georgia, serif';
      ctx.fillStyle = PALETTE.accent;
      roundRect(ctx, x + 14, y - 12, ctx.measureText(current.speaker).width + 28, 26, 6);
      ctx.fill();
      ctx.fillStyle = PALETTE.ink;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(current.speaker, x + 28, y + 1);
      // Wrapped line.
      ctx.fillStyle = PALETTE.parchment;
      ctx.font = '18px Georgia, serif';
      wrapText(ctx, current.text, x + 24, y + 22, boxW - 48, 24);
      // "click to continue" hint.
      ctx.fillStyle = 'rgba(246, 236, 212, 0.6)';
      ctx.font = '13px Georgia, serif';
      ctx.textAlign = 'right';
      ctx.fillText('click to continue', x + boxW - 16, y + boxH - 12);
      ctx.textAlign = 'left';
    },
    hitTest(px, py) {
      if (!current) return false;
      const boxW = 880;
      const boxH = 96;
      const x = (STAGE_WIDTH - boxW) / 2;
      const y = 28;
      return px >= x && px <= x + boxW && py >= y - 12 && py <= y + boxH;
    },
  };
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, yy);
      line = word;
      yy += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, yy);
}
