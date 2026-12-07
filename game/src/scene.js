// The cove at dusk: painted in canvas code — a striped lighthouse on the
// rocks, Mira's cottage, the oil shed, the notice board, the dock with Old
// Bram, the rowboat, and an animated sea with gulls. The lamp beam sweeps
// across the water once the lamp is lit.
import { GROUND_Y, LAYOUT, PALETTE, STAGE_HEIGHT, STAGE_WIDTH } from './config.js';
import { drawBram, drawGull, drawMira } from './character.js';

function sky(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, 620);
  g.addColorStop(0, PALETTE.duskTop);
  g.addColorStop(0.55, PALETTE.duskMid);
  g.addColorStop(0.85, PALETTE.duskLow);
  g.addColorStop(1, '#f2b06a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, STAGE_WIDTH, 620);
  // Low sun, half-sunk behind the headland.
  const sunX = 880;
  const sunY = 470 + Math.sin(t * 0.1) * 2;
  const glow = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 130);
  glow.addColorStop(0, 'rgba(255, 214, 130, 0.95)');
  glow.addColorStop(0.4, 'rgba(255, 170, 90, 0.45)');
  glow.addColorStop(1, 'rgba(255, 170, 90, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(sunX - 130, sunY - 130, 260, 260);
  ctx.fillStyle = '#ffe9b0';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 34, 0, Math.PI * 2);
  ctx.fill();
  // A few early stars up high.
  ctx.fillStyle = 'rgba(244, 242, 234, 0.85)';
  for (const [sx, sy, r] of [[120, 70, 1.6], [300, 44, 1.2], [520, 86, 1.5], [700, 52, 1.1], [1120, 60, 1.6], [1220, 120, 1.2]]) {
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function headland(ctx) {
  ctx.fillStyle = PALETTE.rockDark;
  ctx.beginPath();
  ctx.moveTo(0, 560);
  ctx.lineTo(0, 470);
  ctx.quadraticCurveTo(120, 430, 260, 480);
  ctx.quadraticCurveTo(360, 520, 420, 560);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.rock;
  ctx.beginPath();
  ctx.moveTo(880, 560);
  ctx.lineTo(900, 480);
  ctx.quadraticCurveTo(1010, 440, 1120, 480);
  ctx.lineTo(1280, 470);
  ctx.lineTo(1280, 560);
  ctx.closePath();
  ctx.fill();
}

function lighthouse(ctx, t, lit) {
  const { x, baseY, topY } = LAYOUT.cove.lighthouse;
  // Tower: white with two red bands, slightly tapered.
  ctx.fillStyle = PALETTE.towerWhite;
  ctx.beginPath();
  ctx.moveTo(x - 34, baseY);
  ctx.lineTo(x - 24, topY + 70);
  ctx.lineTo(x + 24, topY + 70);
  ctx.lineTo(x + 34, baseY);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.towerRed;
  ctx.beginPath();
  ctx.moveTo(x - 29, baseY - 90);
  ctx.lineTo(x - 26, baseY - 150);
  ctx.lineTo(x + 26, baseY - 150);
  ctx.lineTo(x + 29, baseY - 90);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x - 25, baseY - 220);
  ctx.lineTo(x - 24, baseY - 260);
  ctx.lineTo(x + 24, baseY - 260);
  ctx.lineTo(x + 25, baseY - 220);
  ctx.closePath();
  ctx.fill();
  // Gallery rail and lamp room.
  ctx.fillStyle = '#3a3230';
  ctx.fillRect(x - 34, topY + 58, 68, 8);
  ctx.fillStyle = lit ? PALETTE.lampGold : '#2a2530';
  ctx.fillRect(x - 22, topY + 22, 44, 38);
  ctx.strokeStyle = '#3a3230';
  ctx.lineWidth = 3;
  ctx.strokeRect(x - 22, topY + 22, 44, 38);
  ctx.beginPath();
  ctx.moveTo(x - 22, topY + 41);
  ctx.lineTo(x + 22, topY + 41);
  ctx.stroke();
  if (lit) {
    const glow = ctx.createRadialGradient(x, topY + 41, 6, x, topY + 41, 90);
    glow.addColorStop(0, 'rgba(255, 233, 168, 0.9)');
    glow.addColorStop(1, 'rgba(255, 233, 168, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x - 90, topY - 49, 180, 180);
  }
  // Roof cap.
  ctx.fillStyle = PALETTE.roof;
  ctx.beginPath();
  ctx.moveTo(x - 28, topY + 22);
  ctx.lineTo(x, topY - 6);
  ctx.lineTo(x + 28, topY + 22);
  ctx.closePath();
  ctx.fill();
  // Door, warmly lit from inside.
  ctx.fillStyle = '#5c3418';
  ctx.beginPath();
  ctx.moveTo(x - 14, baseY);
  ctx.lineTo(x - 14, baseY - 52);
  ctx.quadraticCurveTo(x, baseY - 62, x + 14, baseY - 52);
  ctx.lineTo(x + 14, baseY);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd977';
  ctx.beginPath();
  ctx.arc(x + 8, baseY - 26, 2, 0, Math.PI * 2);
  ctx.fill();
}

function cottage(ctx, t) {
  const { x, y } = LAYOUT.cove.cottage;
  // Stone walls, warm windows, a crooked chimney with smoke.
  ctx.fillStyle = '#d8cbb0';
  ctx.fillRect(x - 78, y - 96, 156, 96);
  ctx.fillStyle = PALETTE.roof;
  ctx.beginPath();
  ctx.moveTo(x - 88, y - 92);
  ctx.lineTo(x, y - 142);
  ctx.lineTo(x + 88, y - 92);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a7a68';
  ctx.fillRect(x + 44, y - 148, 20, 44);
  ctx.fillStyle = 'rgba(230, 220, 210, 0.5)';
  for (let i = 0; i < 3; i += 1) {
    const sy = y - 160 - i * 18 + Math.sin(t * 0.8 + i) * 3;
    ctx.beginPath();
    ctx.arc(x + 54 + i * 6, sy, 7 + i * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  // Windows glow amber.
  for (const wx of [x - 48, x + 34]) {
    ctx.fillStyle = '#ffd977';
    ctx.fillRect(wx - 13, y - 72, 26, 30);
    ctx.strokeStyle = '#5c3418';
    ctx.lineWidth = 2;
    ctx.strokeRect(wx - 13, y - 72, 26, 30);
    ctx.beginPath();
    ctx.moveTo(wx, y - 72);
    ctx.lineTo(wx, y - 42);
    ctx.moveTo(wx - 13, y - 57);
    ctx.lineTo(wx + 13, y - 57);
    ctx.stroke();
  }
  // Door.
  ctx.fillStyle = '#6b4225';
  ctx.fillRect(x - 14, y - 52, 28, 52);
  ctx.fillStyle = '#ffd977';
  ctx.beginPath();
  ctx.arc(x + 8, y - 26, 2, 0, Math.PI * 2);
  ctx.fill();
}

function shed(ctx) {
  const { x, y } = LAYOUT.cove.shed;
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(x - 52, y - 78, 104, 78);
  ctx.fillStyle = PALETTE.woodDark;
  for (let i = -2; i <= 2; i += 1) {
    ctx.fillRect(x + i * 21 - 1, y - 78, 2, 78);
  }
  ctx.fillStyle = '#5c4030';
  ctx.beginPath();
  ctx.moveTo(x - 60, y - 74);
  ctx.lineTo(x, y - 104);
  ctx.lineTo(x + 60, y - 74);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#3a2a1e';
  ctx.fillRect(x - 20, y - 56, 40, 56);
  ctx.strokeStyle = '#ffd977';
  ctx.lineWidth = 2;
  ctx.strokeRect(x - 20, y - 56, 40, 56);
  // Kerosene cans stacked beside it.
  ctx.fillStyle = '#7a6a4a';
  ctx.fillRect(x + 56, y - 22, 16, 22);
  ctx.fillRect(x + 56, y - 44, 16, 22);
}

function noticeBoard(ctx) {
  const { x, y } = LAYOUT.cove.board;
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(x - 4, y - 74, 8, 74);
  ctx.fillRect(x - 34, y - 108, 68, 40);
  ctx.strokeStyle = '#8a5a34';
  ctx.lineWidth = 3;
  ctx.strokeRect(x - 34, y - 108, 68, 40);
  ctx.fillStyle = PALETTE.parchment;
  ctx.fillRect(x - 28, y - 102, 56, 28);
  ctx.fillStyle = '#3a3230';
  ctx.fillRect(x - 22, y - 96, 44, 2);
  ctx.fillRect(x - 22, y - 90, 34, 2);
  ctx.fillRect(x - 22, y - 84, 40, 2);
  ctx.fillStyle = '#b8452f';
  ctx.beginPath();
  ctx.arc(x + 20, y - 96, 4, 0, Math.PI * 2);
  ctx.fill();
}

function seaAndDock(ctx, t, lit, beamAngle) {
  const seaTop = LAYOUT.cove.seaTop;
  // Sea.
  const g = ctx.createLinearGradient(0, seaTop, 0, STAGE_HEIGHT);
  g.addColorStop(0, PALETTE.seaLight);
  g.addColorStop(1, PALETTE.seaDeep);
  ctx.fillStyle = g;
  ctx.fillRect(0, seaTop, STAGE_WIDTH, STAGE_HEIGHT - seaTop);
  // Sun glitter on the water.
  ctx.fillStyle = 'rgba(255, 200, 120, 0.35)';
  for (let i = 0; i < 14; i += 1) {
    const wx = 820 + Math.sin(t * 0.7 + i * 1.7) * 60 + i * 8;
    const wy = seaTop + 12 + i * 7;
    ctx.fillRect(wx, wy, 26 - i, 2);
  }
  // Rolling wave lines.
  ctx.strokeStyle = 'rgba(244, 242, 234, 0.35)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 4; row += 1) {
    const wy = seaTop + 22 + row * 26;
    ctx.beginPath();
    for (let x = 0; x <= STAGE_WIDTH; x += 16) {
      const yy = wy + Math.sin(x * 0.02 + t * 1.6 + row * 2) * 3;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  // The Kestrel, far out at sea, waiting for the light.
  const shipX = 180 + Math.sin(t * 0.2) * 6;
  const shipY = seaTop + 18 + Math.sin(t * 0.9) * 2;
  ctx.fillStyle = '#2a2320';
  ctx.beginPath();
  ctx.moveTo(shipX - 34, shipY);
  ctx.lineTo(shipX + 34, shipY);
  ctx.lineTo(shipX + 24, shipY + 10);
  ctx.lineTo(shipX - 24, shipY + 10);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(shipX - 2, shipY - 26, 3, 26);
  ctx.fillStyle = '#f4f2ea';
  ctx.beginPath();
  ctx.moveTo(shipX + 1, shipY - 26);
  ctx.lineTo(shipX + 1, shipY - 8);
  ctx.lineTo(shipX + 18, shipY - 8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd977';
  ctx.beginPath();
  ctx.arc(shipX, shipY - 6, 2.5, 0, Math.PI * 2);
  ctx.fill();
  // Dock planks.
  const { x0, x1, y } = LAYOUT.cove.dock;
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(x0, y - 8, x1 - x0, 10);
  ctx.fillStyle = PALETTE.woodDark;
  for (let x = x0; x < x1; x += 22) ctx.fillRect(x, y - 8, 2, 10);
  ctx.fillStyle = '#4a3524';
  ctx.fillRect(x0 - 4, y - 8, 8, 34);
  ctx.fillRect(x1 - 4, y - 8, 8, 34);
  // Rowboat, bobbing.
  const { x: bx, y: by } = LAYOUT.cove.rowboat;
  const bobY = by + Math.sin(t * 1.2) * 3;
  ctx.save();
  ctx.translate(bx, bobY);
  ctx.rotate(Math.sin(t * 1.2) * 0.04);
  ctx.fillStyle = '#a34a24';
  ctx.beginPath();
  ctx.ellipse(0, 0, 42, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7a3418';
  ctx.beginPath();
  ctx.ellipse(0, -4, 38, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#5c3418';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-30, -2);
  ctx.lineTo(30, -2);
  ctx.stroke();
  ctx.restore();
  // Lamp beam sweeping the sea, once lit.
  if (lit) {
    const lx = LAYOUT.cove.lighthouse.x;
    const ly = LAYOUT.cove.lighthouse.topY + 41;
    const ang = beamAngle;
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(ang);
    const beam = ctx.createLinearGradient(0, 0, 900, 0);
    beam.addColorStop(0, 'rgba(255, 233, 168, 0.55)');
    beam.addColorStop(1, 'rgba(255, 233, 168, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -8);
    ctx.lineTo(900, -70);
    ctx.lineTo(900, 70);
    ctx.lineTo(0, 8);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

function ground(ctx) {
  ctx.fillStyle = PALETTE.sand;
  ctx.fillRect(0, GROUND_Y, STAGE_WIDTH, 40);
  ctx.fillStyle = '#b3925c';
  ctx.fillRect(0, GROUND_Y, STAGE_WIDTH, 4);
  // Tufts of grass and pebbles.
  ctx.fillStyle = '#8a7a4a';
  for (const [gx, gy] of [[80, 588], [240, 592], [470, 590], [700, 594], [880, 590], [1180, 592]]) {
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx + 3, gy - 8);
    ctx.lineTo(gx + 6, gy);
    ctx.fill();
  }
}

/** Paint the whole cove. `state` carries flags (lampLit), time and the people. */
export function drawCove(ctx, state, t) {
  sky(ctx, t);
  headland(ctx);
  cottage(ctx, t);
  shed(ctx);
  noticeBoard(ctx);
  lighthouse(ctx, t, state.flags.lampLit);
  seaAndDock(ctx, t, state.flags.lampLit, state.beamAngle);
  ground(ctx);
  drawBram(ctx, LAYOUT.cove.bram.x, LAYOUT.cove.bram.y, t);
  // Gulls wheeling over the water.
  drawGull(ctx, 300 + Math.sin(t * 0.3) * 40, 150 + Math.sin(t * 0.8) * 12, t, 1);
  drawGull(ctx, 420 + Math.cos(t * 0.25) * 50, 110 + Math.sin(t * 0.6) * 10, t + 2, 0.8);
  drawGull(ctx, 700 + Math.sin(t * 0.4) * 30, 180 + Math.cos(t * 0.7) * 8, t + 4, 0.9);
  drawMira(ctx, state.mira.x, GROUND_Y, state.mira.dir, state.mira.phase, state.mira.walking);
}
