// scene.js — the painted cliffside: night sky, the Moon, the sea, the old
// post-office hut, the pier, the tide pool and the letter box. All canvas
// primitives, no images, so the scene is the game's own art.
import { FLOOR_Y, PALETTE, VIEW_H, VIEW_W } from './config.js';

const STARS = [
  [80, 60], [150, 130], [230, 50], [320, 110], [410, 60], [480, 140], [560, 70],
  [640, 120], [720, 55], [800, 130], [880, 70], [960, 120], [1010, 200], [240, 190],
  [560, 190], [700, 210], [90, 210], [1150, 220], [420, 230], [60, 300],
];

function sky(ctx, t, dawn) {
  const g = ctx.createLinearGradient(0, 0, 0, 340);
  if (dawn > 0) {
    g.addColorStop(0, '#3a2b5e');
    g.addColorStop(0.55, '#c97e6a');
    g.addColorStop(1, '#f2c98a');
  } else {
    g.addColorStop(0, PALETTE.skyTop);
    g.addColorStop(0.55, PALETTE.skyMid);
    g.addColorStop(1, PALETTE.skyLow);
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW_W, 340);
  if (dawn <= 0) {
    ctx.fillStyle = '#fff';
    for (const [x, y] of STARS) {
      const tw = 0.5 + 0.5 * Math.sin(t * 1.7 + x);
      ctx.globalAlpha = 0.35 + 0.55 * tw;
      ctx.fillRect(x, y, 2, 2);
    }
    ctx.globalAlpha = 1;
  }
}

function moon(ctx, dawn) {
  const x = 1135;
  const y = 115;
  const r = 58;
  const glow = ctx.createRadialGradient(x, y, r * 0.4, x, y, r * 2.4);
  glow.addColorStop(0, dawn > 0 ? 'rgba(255,220,150,0.25)' : PALETTE.moonGlow);
  glow.addColorStop(1, 'rgba(246,231,184,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - r * 2.5, y - r * 2.5, r * 5, r * 5);
  ctx.fillStyle = PALETTE.moon;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(190,170,120,0.35)';
  ctx.beginPath();
  ctx.arc(x - 26, y + 4, 7, 0, Math.PI * 2);
  ctx.arc(x + 6, y + 22, 9, 0, Math.PI * 2);
  ctx.arc(x + 26, y - 18, 5, 0, Math.PI * 2);
  ctx.fill();
}

function sea(ctx, t, dawn) {
  const g = ctx.createLinearGradient(0, 340, 0, 470);
  g.addColorStop(0, dawn > 0 ? '#5a6a8a' : '#1d3550');
  g.addColorStop(1, PALETTE.seaDeep);
  ctx.fillStyle = g;
  ctx.fillRect(0, 340, VIEW_W, 130);
  // Moonlight path on the water: a few soft glints under the Moon.
  ctx.fillStyle = dawn > 0 ? 'rgba(255,220,150,0.30)' : 'rgba(232,201,122,0.22)';
  for (let i = 0; i < 5; i += 1) {
    const w = 22 + (i % 3) * 12;
    const y = 358 + i * 18;
    const wob = Math.sin(t * 1.2 + i * 1.7) * 12;
    ctx.fillRect(1135 - w / 2 + wob, y, w, 3);
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i += 1) {
    ctx.beginPath();
    const y = 360 + i * 22;
    for (let x = 0; x <= VIEW_W; x += 40) {
      const yy = y + Math.sin(t * 0.9 + x * 0.02 + i) * 3;
      if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
}

function cliff(ctx) {
  const g = ctx.createLinearGradient(0, 460, 0, VIEW_H);
  g.addColorStop(0, PALETTE.cliffTop);
  g.addColorStop(1, PALETTE.cliff);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, 470);
  ctx.quadraticCurveTo(300, 440, 640, 468);
  ctx.quadraticCurveTo(980, 492, VIEW_W, 462);
  ctx.lineTo(VIEW_W, VIEW_H);
  ctx.lineTo(0, VIEW_H);
  ctx.closePath();
  ctx.fill();
  // Rocks and tufts.
  ctx.fillStyle = '#241a2e';
  const rocks = [[60, 640, 26], [240, 690, 18], [700, 660, 22], [1180, 640, 30], [980, 700, 16], [420, 700, 14]];
  for (const [x, y, r] of rocks) {
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#3a2c44';
  ctx.lineWidth = 2;
  for (const [x, y] of [[150, 600], [560, 620], [880, 600], [1120, 590]]) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 6, y - 14);
    ctx.moveTo(x, y);
    ctx.lineTo(x + 6, y - 12);
    ctx.stroke();
  }
}

function hut(ctx, world) {
  const dawn = world.phase === 'won' ? 1 : 0;
  // Walls.
  ctx.fillStyle = PALETTE.hutWood;
  ctx.fillRect(90, 330, 260, 190);
  ctx.fillStyle = PALETTE.hutDark;
  ctx.fillRect(90, 330, 260, 10);
  // Planks.
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let y = 360; y < 520; y += 26) {
    ctx.beginPath();
    ctx.moveTo(90, y);
    ctx.lineTo(350, y);
    ctx.stroke();
  }
  // Roof.
  ctx.fillStyle = PALETTE.hutRoof;
  ctx.beginPath();
  ctx.moveTo(70, 335);
  ctx.lineTo(220, 258);
  ctx.lineTo(370, 335);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#241722';
  ctx.fillRect(208, 236, 24, 40);
  // Warm window.
  ctx.fillStyle = dawn > 0 ? '#ffe9b0' : '#f7c96a';
  ctx.fillRect(120, 380, 64, 64);
  ctx.strokeStyle = PALETTE.hutDark;
  ctx.lineWidth = 5;
  ctx.strokeRect(120, 380, 64, 64);
  ctx.beginPath();
  ctx.moveTo(152, 380);
  ctx.lineTo(152, 444);
  ctx.moveTo(120, 412);
  ctx.lineTo(184, 412);
  ctx.stroke();
  // Door.
  ctx.fillStyle = '#3d2718';
  ctx.fillRect(268, 400, 56, 120);
  ctx.fillStyle = PALETTE.accent;
  ctx.beginPath();
  ctx.arc(314, 462, 4, 0, Math.PI * 2);
  ctx.fill();
  // Sign.
  ctx.fillStyle = '#efe6c8';
  ctx.fillRect(196, 352, 128, 26);
  ctx.fillStyle = '#3d2718';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('POST OFFICE', 260, 370);
  // Biscuit tin on the porch shelf.
  ctx.fillStyle = '#8a2f2f';
  ctx.fillRect(118, 500, 54, 34);
  ctx.fillStyle = '#c9a86a';
  ctx.fillRect(118, 500, 54, 8);
  ctx.fillStyle = '#f3ead2';
  ctx.font = 'bold 10px Georgia, serif';
  ctx.fillText('BISCUITS', 145, 528);
}

function tidepool(ctx, world, t) {
  const x = 430;
  const y = 585;
  const g = ctx.createRadialGradient(x + 95, y + 45, 8, x + 95, y + 45, 110);
  g.addColorStop(0, '#2a5a6e');
  g.addColorStop(1, '#12283a');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(x + 95, y + 45, 105, 48, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(x + 95, y + 45, 88, 36, 0, 0, Math.PI * 2);
  ctx.stroke();
  // The glinting key, while it is still there.
  if (!world.flags.hasKey) {
    const glint = 0.5 + 0.5 * Math.sin(t * 2.4);
    ctx.fillStyle = `rgba(216,178,90,${0.55 + 0.45 * glint})`;
    ctx.beginPath();
    ctx.arc(x + 95, y + 42, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d8b25a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + 95, y + 42);
    ctx.lineTo(x + 118, y + 52);
    ctx.stroke();
  }
}

function letterbox(ctx) {
  ctx.fillStyle = '#274b63';
  ctx.beginPath();
  ctx.ellipse(835, 478, 46, 18, 0, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(789, 478, 92, 96);
  ctx.fillStyle = '#1c3648';
  ctx.fillRect(806, 512, 58, 10);
  ctx.fillStyle = '#c9a86a';
  ctx.font = 'bold 11px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('MOON POST', 835, 560);
  ctx.fillStyle = '#274b63';
  ctx.fillRect(828, 574, 14, 26);
}

function pier(ctx, t) {
  ctx.fillStyle = '#4a2f21';
  ctx.fillRect(1000, 470, 220, 16);
  ctx.fillStyle = '#3a2418';
  for (const x of [1010, 1070, 1130, 1190]) ctx.fillRect(x, 486, 12, 60);
  ctx.fillStyle = '#6b4630';
  ctx.beginPath();
  ctx.arc(1210, 470, 7, 0, Math.PI * 2);
  ctx.fill();
  // A lantern on the pier post, swaying gently.
  const sway = Math.sin(t * 0.8) * 3;
  ctx.strokeStyle = '#2c1c12';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(1210, 470);
  ctx.lineTo(1210 + sway, 438);
  ctx.stroke();
  ctx.fillStyle = '#f7c96a';
  ctx.beginPath();
  ctx.arc(1210 + sway, 430, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(247,201,106,0.25)';
  ctx.beginPath();
  ctx.arc(1210 + sway, 430, 22, 0, Math.PI * 2);
  ctx.fill();
}

function gull(ctx, t) {
  const bob = Math.sin(t * 1.4) * 2;
  const x = 375;
  const y = 262 + bob;
  ctx.fillStyle = '#f3ead2';
  ctx.beginPath();
  ctx.ellipse(x, y, 26, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 22, y - 10, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8a33d';
  ctx.beginPath();
  ctx.moveTo(x + 30, y - 12);
  ctx.lineTo(x + 42, y - 8);
  ctx.lineTo(x + 30, y - 6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#222';
  ctx.beginPath();
  ctx.arc(x + 25, y - 12, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#f3ead2';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 8, y + 12);
  ctx.lineTo(x - 16, y + 26);
  ctx.moveTo(x + 6, y + 12);
  ctx.lineTo(x + 12, y + 26);
  ctx.stroke();
}

function seaChest(ctx, world) {
  const x = 250;
  const y = 480;
  ctx.fillStyle = '#5a3a22';
  ctx.fillRect(x, y, 130, 62);
  ctx.beginPath();
  ctx.ellipse(x + 65, y, 65, 26, 0, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#7a5230';
  ctx.fillRect(x, y + 26, 130, 10);
  ctx.fillStyle = world.flags.chestOpen ? '#f7c96a' : '#c9a86a';
  ctx.fillRect(x + 56, y + 22, 18, 20);
  if (world.flags.chestOpen) {
    const glow = ctx.createRadialGradient(x + 65, y - 10, 4, x + 65, y - 10, 70);
    glow.addColorStop(0, 'rgba(247,201,106,0.5)');
    glow.addColorStop(1, 'rgba(247,201,106,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x + 65, y - 10, 70, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawScene(ctx, world, t) {
  const dawn = world.phase === 'won' ? 1 : 0;
  sky(ctx, t, dawn);
  moon(ctx, dawn);
  sea(ctx, t, dawn);
  cliff(ctx);
  pier(ctx, t);
  hut(ctx, world);
  seaChest(ctx, world);
  tidepool(ctx, world, t);
  letterbox(ctx);
  gull(ctx, t);
}
