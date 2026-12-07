// The lamp room: the top of the lighthouse, painted in canvas code. A big
// brass-and-glass Fresnel lamp stands in the middle, ringed by windows on
// the dusk, a workbench with oil rags, and the stairs back down.
import { LAMP_FLOOR_Y, PALETTE, STAGE_HEIGHT, STAGE_WIDTH } from './config.js';
import { drawMira } from './character.js';

function roomShell(ctx, t, lit) {
  // Curved walls in warm dark wood, floorboards below.
  const g = ctx.createLinearGradient(0, 0, 0, STAGE_HEIGHT);
  g.addColorStop(0, '#3a2c22');
  g.addColorStop(0.6, '#54402e');
  g.addColorStop(1, '#2c211a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, STAGE_WIDTH, STAGE_HEIGHT);
  ctx.fillStyle = '#6b4a2e';
  ctx.fillRect(0, LAMP_FLOOR_Y, STAGE_WIDTH, STAGE_HEIGHT - LAMP_FLOOR_Y);
  ctx.fillStyle = '#54371f';
  for (let x = 0; x < STAGE_WIDTH; x += 64) ctx.fillRect(x, LAMP_FLOOR_Y, 3, STAGE_HEIGHT - LAMP_FLOOR_Y);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.fillRect(0, LAMP_FLOOR_Y - 6, STAGE_WIDTH, 6);
  // Arched windows: dusk sky, the sea far below, and the Kestrel's light.
  const windows = [
    { x: 90, y: 170, w: 120, h: 200 },
    { x: 1070, y: 170, w: 120, h: 200 },
  ];
  for (const w of windows) {
    const wg = ctx.createLinearGradient(0, w.y, 0, w.y + w.h);
    wg.addColorStop(0, '#2b3a67');
    wg.addColorStop(0.6, '#7a5a8a');
    wg.addColorStop(1, '#e08a5a');
    ctx.fillStyle = wg;
    ctx.beginPath();
    ctx.moveTo(w.x, w.y + w.h);
    ctx.lineTo(w.x, w.y + 40);
    ctx.quadraticCurveTo(w.x + w.w / 2, w.y - 30, w.x + w.w, w.y + 40);
    ctx.lineTo(w.x + w.w, w.y + w.h);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#1d3a52';
    ctx.fillRect(w.x, w.y + w.h - 46, w.w, 46);
    ctx.fillStyle = '#ffd977';
    ctx.beginPath();
    ctx.arc(w.x + w.w / 2, w.y + w.h - 24, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#2c211a';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(w.x, w.y + w.h);
    ctx.lineTo(w.x, w.y + 40);
    ctx.quadraticCurveTo(w.x + w.w / 2, w.y - 30, w.x + w.w, w.y + 40);
    ctx.lineTo(w.x + w.w, w.y + w.h);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(w.x + w.w / 2, w.y);
    ctx.lineTo(w.x + w.w / 2, w.y + w.h);
    ctx.moveTo(w.x, w.y + w.h / 2);
    ctx.lineTo(w.x + w.w, w.y + w.h / 2);
    ctx.stroke();
  }
  // Workbench with oil rags and a spare can, left of the lamp.
  ctx.fillStyle = '#6b4225';
  ctx.fillRect(300, 500, 150, 16);
  ctx.fillRect(310, 516, 10, 84);
  ctx.fillRect(430, 516, 10, 84);
  ctx.fillStyle = '#c9b896';
  ctx.beginPath();
  ctx.moveTo(320, 500);
  ctx.lineTo(350, 488);
  ctx.lineTo(370, 500);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7a6a4a';
  ctx.fillRect(400, 472, 18, 28);
  // Stairs down, a dark doorway at the left.
  ctx.fillStyle = '#1c1410';
  ctx.fillRect(96, 420, 110, 180);
  ctx.strokeStyle = '#8a5a34';
  ctx.lineWidth = 4;
  ctx.strokeRect(96, 420, 110, 180);
  ctx.fillStyle = '#3a2c22';
  for (let i = 0; i < 5; i += 1) ctx.fillRect(104, 560 - i * 24, 94, 10);
}

function greatLamp(ctx, state, t) {
  const { x, y } = { x: 640, y: 330 };
  const lit = state.flags.lampLit;
  const hasWick = state.flags.lampWick;
  const hasFuel = state.flags.lampFuel;
  // Glow behind the glass when lit.
  if (lit) {
    const glow = ctx.createRadialGradient(x, y, 20, x, y, 320);
    glow.addColorStop(0, 'rgba(255, 233, 168, 0.75)');
    glow.addColorStop(0.5, 'rgba(255, 210, 110, 0.25)');
    glow.addColorStop(1, 'rgba(255, 210, 110, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x - 320, y - 320, 640, 640);
  }
  // Brass pedestal.
  ctx.fillStyle = '#8a6a2e';
  ctx.beginPath();
  ctx.moveTo(x - 70, 600);
  ctx.lineTo(x - 46, 430);
  ctx.lineTo(x + 46, 430);
  ctx.lineTo(x + 70, 600);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#6b4f1e';
  ctx.fillRect(x - 80, 592, 160, 14);
  ctx.fillRect(x - 56, 424, 112, 12);
  // Glass housing: tall panes with brass ribs.
  ctx.fillStyle = lit ? 'rgba(255, 233, 168, 0.95)' : 'rgba(180, 200, 220, 0.22)';
  ctx.beginPath();
  ctx.moveTo(x - 52, 424);
  ctx.lineTo(x - 38, 250);
  ctx.lineTo(x + 38, 250);
  ctx.lineTo(x + 52, 424);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8a6a2e';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x - 52, 424);
  ctx.lineTo(x - 38, 250);
  ctx.lineTo(x + 38, 250);
  ctx.lineTo(x + 52, 424);
  ctx.closePath();
  ctx.stroke();
  ctx.lineWidth = 3;
  for (const dx of [-26, 0, 26]) {
    ctx.beginPath();
    ctx.moveTo(x + dx * 0.7, 424);
    ctx.lineTo(x + dx, 250);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(x - 46, 336);
  ctx.lineTo(x + 46, 336);
  ctx.stroke();
  // The burner and wick: dark and empty, then trimmed, then burning.
  ctx.fillStyle = '#3a2c1e';
  ctx.fillRect(x - 18, 400, 36, 26);
  if (hasWick) {
    ctx.fillStyle = '#f6ecd4';
    ctx.fillRect(x - 5, 372, 10, 30);
  }
  if (hasFuel) {
    ctx.fillStyle = 'rgba(220, 170, 60, 0.7)';
    ctx.beginPath();
    ctx.ellipse(x, 396, 14, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  if (lit) {
    const flick = 1 + Math.sin(t * 9) * 0.08 + Math.sin(t * 23) * 0.04;
    const flame = ctx.createRadialGradient(x, 356, 2, x, 356, 42 * flick);
    flame.addColorStop(0, '#fff6c8');
    flame.addColorStop(0.5, '#ffbf3f');
    flame.addColorStop(1, 'rgba(255, 120, 30, 0)');
    ctx.fillStyle = flame;
    ctx.beginPath();
    ctx.ellipse(x, 356, 26 * flick, 42 * flick, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff6c8';
    ctx.beginPath();
    ctx.ellipse(x, 362, 8, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Brass cap and vent.
  ctx.fillStyle = '#8a6a2e';
  ctx.beginPath();
  ctx.moveTo(x - 40, 250);
  ctx.lineTo(x, 214);
  ctx.lineTo(x + 40, 250);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(x - 6, 196, 12, 20);
  // If unlit, a small "cold" wisp of dust in the light from the windows.
  if (!lit) {
    ctx.fillStyle = 'rgba(244, 242, 234, 0.35)';
    for (let i = 0; i < 6; i += 1) {
      const dx = Math.sin(t * 0.4 + i * 2.1) * 10;
      ctx.beginPath();
      ctx.arc(x - 90 + i * 36 + dx, 300 + Math.sin(t * 0.7 + i) * 8, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

/** Paint the lamp room. `state` carries the lamp flags, time and Mira. */
export function drawLampRoom(ctx, state, t) {
  roomShell(ctx, t, state.flags.lampLit);
  greatLamp(ctx, state, t);
  drawMira(ctx, state.mira.x, LAMP_FLOOR_Y, state.mira.dir, state.mira.phase, state.mira.walking);
}
