// Boot and the one loop for The Last Light of Gull Rock: input is read
// every frame, Mira walks to where she was sent, the sea and gulls move,
// and the renderer paints the cove or the lamp room, the dialogue box and
// the inventory strip. ?seed=N fixes the gulls; ?shot=start|play|end stages
// that scene instead of running the loop and sets window.__shotReady.
import { GROUND_Y, HOTSPOTS, LAMP_FLOOR_Y, PALETTE, STAGE_HEIGHT, STAGE_WIDTH, WALK_SPEED } from './config.js';
import { createRandom } from './random.js';
import { createAudio } from './audio.js';
import { createInput } from './input.js';
import { createDialogueBox, LINES, roundRect } from './dialogue.js';
import { createInventory } from './inventory.js';
import { createPuzzleFlags, checkWatch, interactHotspot } from './puzzles.js';
import { drawCove } from './scene.js';
import { drawLampRoom } from './lamproom.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');
const rng = createRandom(seed);

const audio = createAudio();
const dialogue = createDialogueBox();
const inventory = createInventory();
const flags = createPuzzleFlags();

const game = {
  scene: 'cove',
  screen: 'title',
  mira: { x: 560, y: GROUND_Y, tx: null, dir: 1, phase: 0, walking: false },
  flags,
  inventory,
  dialogue,
  audio,
  time: 0,
  beamAngle: 0.35,
  hover: null,
  hoverItem: null,
  pending: null,
  enterLampRoomSoon: false,
  winSoon: false,
  started: false,
};

function resetGame() {
  game.scene = 'cove';
  game.screen = 'play';
  game.mira.x = 560;
  game.mira.tx = null;
  game.mira.dir = 1;
  game.mira.walking = false;
  game.time = 0;
  game.beamAngle = 0.35;
  game.pending = null;
  game.enterLampRoomSoon = false;
  game.winSoon = false;
  game.started = true;
  Object.assign(flags, createPuzzleFlags());
  while (inventory.items.length > 0) inventory.remove(inventory.items[0]);
  inventory.add('key');
  inventory.add('watch');
  inventory.deselect();
  dialogue.show(LINES.intro);
}

function fitCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = STAGE_WIDTH * dpr;
  canvas.height = STAGE_HEIGHT * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function hotspotAt(px, py) {
  const list = HOTSPOTS[game.scene];
  for (const h of list) {
    const dx = px - h.x;
    const dy = py - h.y;
    if (dx * dx + dy * dy <= h.r * h.r) return h;
  }
  return null;
}

function walkTo(x, then) {
  const floor = game.scene === 'cove' ? GROUND_Y : LAMP_FLOOR_Y;
  game.mira.tx = Math.max(40, Math.min(STAGE_WIDTH - 40, x));
  game.mira.y = floor;
  game.pending = then || null;
}

function arrive() {
  game.mira.tx = null;
  game.mira.walking = false;
  const then = game.pending;
  game.pending = null;
  if (then) then();
}

function onClick(p) {
  audio.unlock();
  if (game.screen === 'title') {
    audio.click();
    game.screen = 'play';
    game.started = true;
    dialogue.show(LINES.intro);
    return;
  }
  if (game.screen === 'win') {
    // Play again button.
    if (p.x >= 540 && p.x <= 740 && p.y >= 470 && p.y <= 522) {
      audio.click();
      resetGame();
    }
    return;
  }
  // A dialogue line is showing: the click dismisses it first.
  if (dialogue.current) {
    dialogue.clear();
    if (game.enterLampRoomSoon) {
      game.enterLampRoomSoon = false;
      game.scene = 'lamp';
      game.mira.x = 200;
      game.mira.tx = null;
    }
    if (game.winSoon) {
      game.winSoon = false;
      game.screen = 'win';
    }
    return;
  }
  if (game.enterLampRoomSoon) {
    game.enterLampRoomSoon = false;
    game.scene = 'lamp';
    game.mira.x = 200;
    game.mira.tx = null;
    return;
  }
  // Inventory strip: pick up / put down an item.
  const item = inventory.slotAt(p.x, p.y);
  if (item) {
    if (item === 'watch' && inventory.selected !== 'watch') {
      checkWatch(game);
      return;
    }
    inventory.toggleSelect(item);
    audio.click();
    return;
  }
  // Hotspot: use the selected item there, or walk over and interact.
  const hotspot = hotspotAt(p.x, p.y);
  if (hotspot) {
    const used = inventory.selected;
    inventory.deselect();
    if (used) {
      audio.click();
      interactHotspot(game, hotspot.id, used);
      return;
    }
    audio.click();
    game.mira.dir = hotspot.standX >= game.mira.x ? 1 : -1;
    walkTo(hotspot.standX, () => interactHotspot(game, hotspot.id, null));
    return;
  }
  // Open ground: just walk there.
  if (p.y < STAGE_HEIGHT - 84) {
    game.mira.dir = p.x >= game.mira.x ? 1 : -1;
    walkTo(p.x, null);
  }
}

function onKey(code) {
  if (code === 'Escape') {
    if (dialogue.current) {
      dialogue.clear();
      return;
    }
    inventory.deselect();
    return;
  }
  if (game.screen !== 'play' || dialogue.current) return;
  const step = 34;
  if (code === 'ArrowLeft' || code === 'KeyA') {
    game.mira.dir = -1;
    game.mira.tx = null;
    game.mira.x = Math.max(40, game.mira.x - step);
    game.mira.phase += 0.8;
  } else if (code === 'ArrowRight' || code === 'KeyD') {
    game.mira.dir = 1;
    game.mira.tx = null;
    game.mira.x = Math.min(STAGE_WIDTH - 40, game.mira.x + step);
    game.mira.phase += 0.8;
  } else if (code === 'Enter' || code === 'Space') {
    if (game.screen === 'title') onClick({ x: STAGE_WIDTH / 2, y: STAGE_HEIGHT / 2 });
  }
}

function update(dt) {
  game.time += dt;
  if (flags.lampLit) {
    game.beamAngle = 0.35 + Math.sin(game.time * 0.45) * 0.85;
  }
  const m = game.mira;
  if (m.tx !== null) {
    const dx = m.tx - m.x;
    const step = WALK_SPEED * dt;
    if (Math.abs(dx) <= step) {
      m.x = m.tx;
      arrive();
    } else {
      m.x += Math.sign(dx) * step;
      m.dir = Math.sign(dx);
      m.walking = true;
      m.phase += dt * 11;
    }
  } else {
    m.walking = false;
  }
  // Hover tracking for cursor + tooltips.
  const mouse = input.mouse;
  game.hover = mouse.inside && game.screen === 'play' && !dialogue.current ? hotspotAt(mouse.x, mouse.y) : null;
  game.hoverItem = mouse.inside && mouse.y >= STAGE_HEIGHT - 84 ? inventory.slotAt(mouse.x, mouse.y) : null;
  canvas.style.cursor = game.hover || game.hoverItem ? 'pointer' : 'default';
}

function drawHotspotMarkers(t) {
  const list = HOTSPOTS[game.scene];
  const pulse = 1 + Math.sin(t * 3) * 0.12;
  for (const h of list) {
    const isHover = game.hover && game.hover.id === h.id;
    ctx.save();
    ctx.strokeStyle = isHover ? '#ffe9a8' : 'rgba(255, 217, 119, 0.85)';
    ctx.lineWidth = isHover ? 3.5 : 2;
    ctx.beginPath();
    ctx.arc(h.x, h.y, h.r * 0.32 * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = isHover ? '#ffe9a8' : 'rgba(255, 217, 119, 0.9)';
    ctx.beginPath();
    ctx.arc(h.x, h.y, 4, 0, Math.PI * 2);
    ctx.fill();
    // Label chip under the marker.
    ctx.font = 'bold 14px Georgia, serif';
    const w = ctx.measureText(h.label).width + 18;
    const lx = Math.max(8, Math.min(STAGE_WIDTH - w - 8, h.x - w / 2));
    const ly = h.y + h.r * 0.32 + 10;
    ctx.fillStyle = 'rgba(24, 20, 36, 0.82)';
    roundRect(ctx, lx, ly, w, 22, 6);
    ctx.fill();
    ctx.fillStyle = '#f6ecd4';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(h.label, lx + w / 2, ly + 12);
    ctx.textAlign = 'left';
    ctx.restore();
  }
}

function drawTitle(t) {
  ctx.fillStyle = 'rgba(20, 16, 32, 0.55)';
  ctx.fillRect(0, 0, STAGE_WIDTH, STAGE_HEIGHT);
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.accent;
  ctx.font = 'bold 64px Georgia, serif';
  ctx.fillText('The Last Light', STAGE_WIDTH / 2, 190);
  ctx.fillText('of Gull Rock', STAGE_WIDTH / 2, 262);
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillText('A point-and-click tale of one lamp, one ship, and the dusk in between.', STAGE_WIDTH / 2, 312);
  const blink = 0.65 + Math.sin(t * 3) * 0.35;
  ctx.fillStyle = `rgba(255, 233, 168, ${blink})`;
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillText('Click anywhere to begin', STAGE_WIDTH / 2, 380);
  ctx.textAlign = 'left';
}

function drawWin(t) {
  ctx.fillStyle = 'rgba(20, 16, 32, 0.6)';
  ctx.fillRect(0, 0, STAGE_WIDTH, STAGE_HEIGHT);
  // Win text down the left, so the great lamp stays visible in the middle.
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.accent;
  ctx.font = 'bold 50px Georgia, serif';
  ctx.fillText('The Kestrel is safe', 80, 200);
  ctx.fillText('— the light is back.', 80, 262);
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = 'italic 20px Georgia, serif';
  ctx.fillText('The lamp sweeps the sea, and the ship is safe.', 80, 320);
  ctx.fillText('Mira did it. Gull Rock keeps its light.', 80, 350);
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.accent;
  roundRect(ctx, 540, 470, 200, 52, 10);
  ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText('Play again', STAGE_WIDTH / 2, 497);
  ctx.textAlign = 'left';
}

function draw() {
  const t = game.time;
  ctx.clearRect(0, 0, STAGE_WIDTH, STAGE_HEIGHT);
  if (game.scene === 'cove') drawCove(ctx, game, t);
  else drawLampRoom(ctx, game, t);
  if (game.screen !== 'win') drawHotspotMarkers(t);
  inventory.draw(ctx, game.hoverItem);
  if (game.screen === 'title') drawTitle(t);
  if (game.screen === 'win') drawWin(t);
  dialogue.draw(ctx);
  // Hover tooltip naming the hotspot under the mouse.
  if (game.hover && game.screen === 'play' && !dialogue.current) {
    const label = game.hover.label;
    ctx.font = 'italic 15px Georgia, serif';
    const w = ctx.measureText(label).width + 20;
    const lx = Math.max(8, Math.min(STAGE_WIDTH - w - 8, input.mouse.x + 14));
    const ly = Math.max(8, input.mouse.y - 30);
    ctx.fillStyle = 'rgba(24, 20, 36, 0.9)';
    roundRect(ctx, lx, ly, w, 24, 6);
    ctx.fill();
    ctx.fillStyle = '#ffe9a8';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, lx + 10, ly + 13);
  }
  if (game.hoverItem && !dialogue.current) {
    const item = game.hoverItem;
    ctx.font = 'italic 14px Georgia, serif';
    ctx.fillStyle = 'rgba(246, 236, 212, 0.9)';
    ctx.textAlign = 'center';
    ctx.fillText(item, STAGE_WIDTH / 2, STAGE_HEIGHT - 84 - 12);
    ctx.textAlign = 'left';
  }
}

const input = createInput(canvas);
input.onClick(onClick);
input.onKey(onKey);

window.addEventListener('resize', fitCanvas);
fitCanvas();

window.__gullrock = {
  get state() {
    return {
      scene: game.scene,
      screen: game.screen,
      mira: { x: Math.round(game.mira.x), walking: game.mira.walking },
      flags: { ...flags },
      inventory: [...inventory.items],
      selected: inventory.selected,
      dialogue: dialogue.current ? { ...dialogue.current } : null,
      won: flags.won,
    };
  },
  reset: resetGame,
};

if (shot) {
  stageShot(shot, game, { resetGame, dialogue, inventory, flags });
  let painted = 0;
  const paint = () => {
    draw();
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  };
  requestAnimationFrame(paint);
} else {
  let last = performance.now();
  const loop = (now) => {
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    update(dt);
    draw();
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  status.textContent = 'The Last Light of Gull Rock: click a hotspot to walk there; click an item, then a hotspot, to use it.';
}
