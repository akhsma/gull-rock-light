// Shared constants for The Last Light of Gull Rock: stage size, palette,
// inventory items and the hotspot layout of both scenes.
export const STAGE_WIDTH = 1280;
export const STAGE_HEIGHT = 720;
export const GROUND_Y = 560;
export const LAMP_FLOOR_Y = 600;
export const WALK_SPEED = 260;

export const PALETTE = {
  duskTop: '#2b3a67',
  duskMid: '#7a5a8a',
  duskLow: '#e08a5a',
  seaDeep: '#1d3a52',
  seaLight: '#3f6d8a',
  sand: '#c9a86a',
  rock: '#5c5460',
  rockDark: '#453f4a',
  towerWhite: '#f2ead8',
  towerRed: '#b8452f',
  roof: '#7a3b2e',
  wood: '#8a5a34',
  woodDark: '#6b4225',
  lampGold: '#ffd977',
  lampGlow: '#ffe9a8',
  ink: '#1c1a26',
  parchment: '#f6ecd4',
  dialogueBg: 'rgba(24, 20, 36, 0.92)',
  stripBg: 'rgba(20, 16, 30, 0.88)',
  accent: '#ffd977',
};

export const ITEMS = {
  key: { name: 'Brass Key', blurb: 'Heavy and warm from Mira\u2019s pocket. It opens the lighthouse door.' },
  watch: { name: 'Pocket Watch', blurb: 'Her father\u2019s watch. The Kestrel is due before nightfall.' },
  pipe: { name: 'Bram\u2019s Pipe', blurb: 'Carved briar, still smelling of pipeweed. Bram lost it in the rowboat.' },
  flint: { name: 'Flint', blurb: 'A good sharp flint. It throws sparks like angry fireflies.' },
  kerosene: { name: 'Kerosene Can', blurb: 'Sloshes, full. Enough to keep the lamp burning all night.' },
  wick: { name: 'Spare Wick', blurb: 'Clean cotton wick, neatly coiled. Just what the lamp needs.' },
};

/** Hotspots per scene: id, centre, radius, label, and where Mira stands to use it. */
export const HOTSPOTS = {
  cove: [
    { id: 'door', x: 1012, y: 448, r: 52, standX: 950, label: 'Lighthouse door' },
    { id: 'bram', x: 606, y: 492, r: 54, standX: 660, label: 'Old Bram' },
    { id: 'rowboat', x: 792, y: 606, r: 48, standX: 760, label: 'Rowboat' },
    { id: 'shed', x: 332, y: 478, r: 52, standX: 396, label: 'Oil shed' },
    { id: 'board', x: 452, y: 496, r: 38, standX: 500, label: 'Notice board' },
  ],
  lamp: [
    { id: 'lamp', x: 640, y: 300, r: 110, standX: 640, label: 'The great lamp' },
    { id: 'window', x: 1130, y: 300, r: 56, standX: 1060, label: 'Window' },
    { id: 'stairs', x: 148, y: 596, r: 46, standX: 200, label: 'Stairs down' },
  ],
};

/** Where the two scenes put their people and props (logical coordinates). */
export const LAYOUT = {
  cove: {
    lighthouse: { x: 1012, baseY: 560, topY: 120 },
    cottage: { x: 150, y: 560 },
    shed: { x: 332, y: 560 },
    board: { x: 452, y: 560 },
    dock: { x0: 520, x1: 700, y: 560 },
    rowboat: { x: 792, y: 612 },
    bram: { x: 606, y: 560 },
    seaTop: 596,
  },
  lamp: {
    lamp: { x: 640, y: 330 },
    window: { x: 1130, y: 300 },
    stairs: { x: 148, y: 600 },
  },
};
