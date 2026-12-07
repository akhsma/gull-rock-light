// Mira, the apprentice keeper, and Old Bram the fisherman, both drawn in
// canvas code. Mira reads by silhouette: a mustard-yellow cloak, auburn
// hair in a braid, a satchel at her hip. Bram is a squat shape in a navy
// sweater, white beard and a flat cap.
import { PALETTE } from './config.js';

function limb(ctx, x, y, len, angle, width, colour) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, len);
  ctx.stroke();
  ctx.restore();
}

/** Mira standing at (x, groundY), facing dir (-1 left, 1 right), mid-stride when walking. */
export function drawMira(ctx, x, groundY, dir, walkPhase, walking) {
  const bob = walking ? Math.abs(Math.sin(walkPhase)) * 3 : 0;
  const swing = walking ? Math.sin(walkPhase) * 0.5 : 0;
  const y = groundY - bob;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir, 1);
  // Soft shadow.
  ctx.fillStyle = 'rgba(20, 16, 30, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 20, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  // Legs.
  limb(ctx, -5, -22, 22, swing * 0.7, 6, '#4a3a2e');
  limb(ctx, 5, -22, 22, -swing * 0.7, 6, '#4a3a2e');
  // Cloak: a flared mustard shape from shoulders to knees.
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.moveTo(-13, -58);
  ctx.quadraticCurveTo(-20, -30, -15, -20);
  ctx.lineTo(15, -20);
  ctx.quadraticCurveTo(20, -30, 13, -58);
  ctx.closePath();
  ctx.fill();
  // Cloak trim and clasp.
  ctx.strokeStyle = '#8a5a1e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-14, -24);
  ctx.lineTo(14, -24);
  ctx.stroke();
  ctx.fillStyle = '#ffd977';
  ctx.beginPath();
  ctx.arc(0, -52, 3, 0, Math.PI * 2);
  ctx.fill();
  // Arms.
  limb(ctx, -11, -50, 20, 0.5 + swing * 0.4, 5, '#d9a441');
  limb(ctx, 11, -50, 20, -0.4 - swing * 0.4, 5, '#d9a441');
  // Satchel at the hip.
  ctx.fillStyle = '#7a4a26';
  ctx.fillRect(-19, -34, 9, 12);
  ctx.strokeStyle = '#5c3418';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(-19, -34, 9, 12);
  // Head and auburn braid.
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath();
  ctx.arc(0, -66, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#a34a24';
  ctx.beginPath();
  ctx.arc(0, -68, 9.5, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-9, -68, 3, 16);
  ctx.fillRect(6, -68, 3, 16);
  // Hair bun.
  ctx.beginPath();
  ctx.arc(0, -76, 4.5, 0, Math.PI * 2);
  ctx.fill();
  // Eye.
  ctx.fillStyle = '#1c1a26';
  ctx.beginPath();
  ctx.arc(4, -66, 1.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/** Old Bram, mending his net on the dock, with a gull perched on his cap. */
export function drawBram(ctx, x, groundY, t) {
  const bob = Math.sin(t * 1.4) * 1.5;
  ctx.save();
  ctx.translate(x, groundY + bob * 0.3);
  // Shadow.
  ctx.fillStyle = 'rgba(20, 16, 30, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 24, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  // Legs and boots, seated on a crate.
  ctx.fillStyle = '#3a3230';
  ctx.fillRect(-14, -16, 10, 16);
  ctx.fillRect(4, -16, 10, 16);
  ctx.fillStyle = '#2a2320';
  ctx.fillRect(-16, -2, 12, 5);
  ctx.fillRect(4, -2, 12, 5);
  // Navy sweater, round belly.
  ctx.fillStyle = '#2e4a6b';
  ctx.beginPath();
  ctx.ellipse(0, -36, 19, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#22374f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-16, -30);
  ctx.quadraticCurveTo(0, -24, 16, -30);
  ctx.stroke();
  // Arms reaching to the net.
  limb(ctx, -14, -44, 18, 0.9 + Math.sin(t * 1.4) * 0.08, 6, '#2e4a6b');
  limb(ctx, 14, -44, 18, -0.9 - Math.sin(t * 1.4) * 0.08, 6, '#2e4a6b');
  // White beard and face.
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath();
  ctx.arc(0, -62, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8e4da';
  ctx.beginPath();
  ctx.moveTo(-9, -58);
  ctx.quadraticCurveTo(0, -40, 9, -58);
  ctx.quadraticCurveTo(0, -52, -9, -58);
  ctx.fill();
  // Flat cap.
  ctx.fillStyle = '#4a3a2e';
  ctx.beginPath();
  ctx.ellipse(0, -70, 12, 5, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-12, -72, 24, 3);
  // Eyes.
  ctx.fillStyle = '#1c1a26';
  ctx.beginPath();
  ctx.arc(-4, -63, 1.3, 0, Math.PI * 2);
  ctx.arc(4, -63, 1.3, 0, Math.PI * 2);
  ctx.fill();
  // A gull on the cap, unbothered.
  ctx.fillStyle = '#f4f2ea';
  ctx.beginPath();
  ctx.ellipse(2, -78, 5, 3.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(6, -80, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/** A gull in flight: two strokes that flap with time. */
export function drawGull(ctx, x, y, t, scale = 1) {
  const flap = Math.sin(t * 6 + x * 0.05) * 0.6;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#f4f2ea';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-10, 0);
  ctx.quadraticCurveTo(-4, -6 - flap * 8, 0, 0);
  ctx.quadraticCurveTo(4, -6 - flap * 8, 10, 0);
  ctx.stroke();
  ctx.restore();
}
