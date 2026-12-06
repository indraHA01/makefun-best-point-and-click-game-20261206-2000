// characters.js — the people of the cliff: Mara in her red coat, Captain
// Brine with his white beard, and the biscuit-guarding crab. Each reads by
// silhouette: coat, beard, claws.
export const MARA = { coat: '#b83a2e', scarf: '#e8c97a', hair: '#2c1c12', skin: '#e8b98a' };
export const CAPTAIN = { coat: '#274b63', beard: '#f3ead2', cap: '#1c3648', skin: '#d8a878' };

function drawMara(ctx, x, y, facing, walking, t) {
  const bob = walking ? Math.abs(Math.sin(t * 9)) * 3 : Math.sin(t * 1.6) * 1.5;
  const legSwing = walking ? Math.sin(t * 9) * 7 : 0;
  ctx.save();
  ctx.translate(x, y - bob);
  ctx.scale(facing, 1);
  // Legs.
  ctx.strokeStyle = '#2c1c12';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.lineTo(-6 + legSwing, 0);
  ctx.moveTo(0, -34);
  ctx.lineTo(6 - legSwing, 0);
  ctx.stroke();
  // Red coat.
  ctx.fillStyle = MARA.coat;
  ctx.beginPath();
  ctx.moveTo(-13, -30);
  ctx.quadraticCurveTo(-17, -72, 0, -74);
  ctx.quadraticCurveTo(17, -72, 13, -30);
  ctx.closePath();
  ctx.fill();
  // Yellow scarf, fluttering.
  ctx.fillStyle = MARA.scarf;
  ctx.fillRect(-9, -72, 18, 7);
  const flutter = Math.sin(t * 3) * 4;
  ctx.beginPath();
  ctx.moveTo(-8, -68);
  ctx.quadraticCurveTo(-24, -62 + flutter, -30, -50 + flutter);
  ctx.lineTo(-22, -46 + flutter);
  ctx.quadraticCurveTo(-12, -58, -4, -66);
  ctx.closePath();
  ctx.fill();
  // Head and hair.
  ctx.fillStyle = MARA.skin;
  ctx.beginPath();
  ctx.arc(0, -84, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = MARA.hair;
  ctx.beginPath();
  ctx.arc(0, -87, 11, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-11, -88, 5, 18);
  // Satchel — the post bag.
  ctx.fillStyle = '#6b4630';
  ctx.fillRect(-16, -58, 10, 14);
  ctx.restore();
}

function drawCaptain(ctx, x, y, t) {
  const bob = Math.sin(t * 1.2) * 1.5;
  ctx.save();
  ctx.translate(x, y - bob);
  // Legs and boots.
  ctx.fillStyle = '#1c2c3a';
  ctx.fillRect(-10, -34, 8, 34);
  ctx.fillRect(2, -34, 8, 34);
  // Navy coat.
  ctx.fillStyle = CAPTAIN.coat;
  ctx.beginPath();
  ctx.moveTo(-16, -32);
  ctx.quadraticCurveTo(-20, -78, 0, -80);
  ctx.quadraticCurveTo(20, -78, 16, -32);
  ctx.closePath();
  ctx.fill();
  // Brass buttons.
  ctx.fillStyle = '#c9a86a';
  for (const by of [-66, -54, -42]) {
    ctx.beginPath();
    ctx.arc(0, by, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  // White beard.
  ctx.fillStyle = CAPTAIN.beard;
  ctx.beginPath();
  ctx.moveTo(-10, -92);
  ctx.quadraticCurveTo(0, -58, 10, -92);
  ctx.quadraticCurveTo(0, -84, -10, -92);
  ctx.closePath();
  ctx.fill();
  // Head and cap.
  ctx.fillStyle = CAPTAIN.skin;
  ctx.beginPath();
  ctx.arc(0, -92, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = CAPTAIN.cap;
  ctx.beginPath();
  ctx.arc(0, -96, 11, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-13, -98, 26, 4);
  // Pipe, with a curl of smoke.
  ctx.strokeStyle = '#3a2418';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(10, -82);
  ctx.lineTo(20, -78);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(20, -78);
  ctx.quadraticCurveTo(24 + Math.sin(t * 2) * 3, -88, 20, -96);
  ctx.stroke();
  ctx.restore();
}

function drawCrab(ctx, x, y, t, fed) {
  if (fed) return; // scuttled off with the biscuit
  const scuttle = Math.sin(t * 2.2) * 2;
  ctx.save();
  ctx.translate(x + scuttle, y);
  ctx.fillStyle = '#d86a3a';
  // Legs.
  ctx.strokeStyle = '#b34a26';
  ctx.lineWidth = 3;
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath();
      ctx.moveTo(s * 12, -4);
      ctx.lineTo(s * (20 + i * 3), -12 + i * 4);
      ctx.stroke();
    }
  }
  // Body and claws.
  ctx.beginPath();
  ctx.ellipse(0, -8, 16, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-20, -14, 7, 0, Math.PI * 2);
  ctx.arc(20, -14, 7, 0, Math.PI * 2);
  ctx.fill();
  // Eyes on stalks.
  ctx.strokeStyle = '#d86a3a';
  ctx.beginPath();
  ctx.moveTo(-6, -16);
  ctx.lineTo(-6, -24);
  ctx.moveTo(6, -16);
  ctx.lineTo(6, -24);
  ctx.stroke();
  ctx.fillStyle = '#222';
  ctx.beginPath();
  ctx.arc(-6, -25, 2.5, 0, Math.PI * 2);
  ctx.arc(6, -25, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawCharacters(ctx, world, t) {
  drawCaptain(ctx, 1070, 560, t);
  drawCrab(ctx, 525, 632, t, world.flags.crabFed);
  const m = world.mara;
  drawMara(ctx, m.x, m.y, m.facing, m.walking, t);
}
