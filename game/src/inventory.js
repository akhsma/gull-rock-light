// The inventory strip: always visible at the bottom of the screen. Items
// are drawn in canvas code, click one to pick it up (it glows), click a
// hotspot to use it there, click it again to put it back down.
import { ITEMS, PALETTE, STAGE_HEIGHT, STAGE_WIDTH } from './config.js';

const STRIP_H = 84;
const SLOT = 64;
const GAP = 10;

export function createInventory() {
  const items = ['key', 'watch'];
  let selected = null;
  return {
    get items() {
      return items;
    },
    get selected() {
      return selected;
    },
    has(id) {
      return items.includes(id);
    },
    add(id) {
      if (!items.includes(id)) items.push(id);
    },
    remove(id) {
      const i = items.indexOf(id);
      if (i !== -1) items.splice(i, 1);
      if (selected === id) selected = null;
    },
    toggleSelect(id) {
      selected = selected === id ? null : id;
    },
    deselect() {
      selected = null;
    },
    slotAt(px, py) {
      if (py < STAGE_HEIGHT - STRIP_H) return null;
      const total = items.length * (SLOT + GAP) - GAP;
      const x0 = (STAGE_WIDTH - total) / 2;
      for (let i = 0; i < items.length; i += 1) {
        const sx = x0 + i * (SLOT + GAP);
        if (px >= sx && px <= sx + SLOT && py >= STAGE_HEIGHT - STRIP_H + 8 && py <= STAGE_HEIGHT - 8) return items[i];
      }
      return null;
    },
    draw(ctx, hoverItem) {
      const y0 = STAGE_HEIGHT - STRIP_H;
      ctx.fillStyle = PALETTE.stripBg;
      ctx.fillRect(0, y0, STAGE_WIDTH, STRIP_H);
      ctx.fillStyle = PALETTE.accent;
      ctx.fillRect(0, y0, STAGE_WIDTH, 2);
      ctx.fillStyle = 'rgba(246, 236, 212, 0.75)';
      ctx.font = 'bold 13px Georgia, serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('Satchel — click an item, then click where to use it', 18, y0 + 18);
      const total = items.length * (SLOT + GAP) - GAP;
      const x0 = (STAGE_WIDTH - total) / 2;
      for (let i = 0; i < items.length; i += 1) {
        const id = items[i];
        const sx = x0 + i * (SLOT + GAP);
        const sy = y0 + 10;
        const isSel = selected === id;
        const isHover = hoverItem === id;
        ctx.fillStyle = isSel ? 'rgba(255, 217, 119, 0.25)' : 'rgba(246, 236, 212, 0.08)';
        ctx.strokeStyle = isSel ? PALETTE.accent : isHover ? '#f6ecd4' : 'rgba(246, 236, 212, 0.4)';
        ctx.lineWidth = isSel ? 3 : 1.5;
        ctx.beginPath();
        ctx.rect(sx, sy, SLOT, SLOT);
        ctx.fill();
        ctx.stroke();
        drawItemIcon(ctx, id, sx + SLOT / 2, sy + SLOT / 2 - 4);
        ctx.fillStyle = '#f6ecd4';
        ctx.font = '11px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText(ITEMS[id].name, sx + SLOT / 2, sy + SLOT - 8);
      }
      ctx.textAlign = 'left';
      if (selected) {
        ctx.fillStyle = PALETTE.accent;
        ctx.font = 'italic 14px Georgia, serif';
        ctx.fillText(`Using: ${ITEMS[selected].name} — click a hotspot, or click the item again to put it away.`, 18, y0 + STRIP_H - 12);
      }
    },
  };
}

/** Each item's little portrait, drawn in code: key, watch, pipe, flint, can, wick. */
export function drawItemIcon(ctx, id, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = '#ffd977';
  ctx.fillStyle = '#ffd977';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  if (id === 'key') {
    ctx.beginPath();
    ctx.arc(-8, -4, 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-1, -4);
    ctx.lineTo(12, -4);
    ctx.moveTo(8, -4);
    ctx.lineTo(8, 2);
    ctx.moveTo(12, -4);
    ctx.lineTo(12, 2);
    ctx.stroke();
  } else if (id === 'watch') {
    ctx.beginPath();
    ctx.arc(0, 0, 11, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -7);
    ctx.moveTo(0, 0);
    ctx.lineTo(6, 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -13, 2, 0, Math.PI * 2);
    ctx.stroke();
  } else if (id === 'pipe') {
    ctx.beginPath();
    ctx.moveTo(-12, 6);
    ctx.quadraticCurveTo(-2, 10, 10, 2);
    ctx.stroke();
    ctx.fillStyle = '#c98a4a';
    ctx.fillRect(8, -8, 8, 12);
    ctx.strokeStyle = '#ffd977';
    ctx.strokeRect(8, -8, 8, 12);
  } else if (id === 'flint') {
    ctx.fillStyle = '#8a8f96';
    ctx.beginPath();
    ctx.moveTo(-10, 6);
    ctx.lineTo(-4, -8);
    ctx.lineTo(8, -6);
    ctx.lineTo(12, 4);
    ctx.lineTo(2, 10);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#e8e4da';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-4, -8);
    ctx.lineTo(2, 2);
    ctx.stroke();
  } else if (id === 'kerosene') {
    ctx.fillStyle = '#7a6a4a';
    ctx.fillRect(-10, -6, 20, 16);
    ctx.strokeStyle = '#ffd977';
    ctx.strokeRect(-10, -6, 20, 16);
    ctx.beginPath();
    ctx.moveTo(2, -6);
    ctx.lineTo(8, -12);
    ctx.lineTo(12, -12);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-10, -2);
    ctx.lineTo(10, -2);
    ctx.stroke();
  } else if (id === 'wick') {
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(8, -6);
    ctx.quadraticCurveTo(14, -12, 12, -16);
    ctx.stroke();
  }
  ctx.restore();
}
