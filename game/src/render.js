// render.js — one frame of Mara and the Last Letter: the painted scene, the
// characters, the dialogue bar with its typewriter line, the inventory
// strip, the hint, the cursor's answer, and the title and dawn screens.
import { DIALOGUE_BOX, INVENTORY_SLOT, PALETTE, VIEW_H, VIEW_W } from './config.js';
import { drawCharacters } from './characters.js';
import { drawScene } from './scene.js';
import { elapsedSeconds, starCount } from './world.js';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawDialogue(ctx, world) {
  const d = world.dialogue;
  if (!d) return;
  const b = DIALOGUE_BOX;
  ctx.fillStyle = PALETTE.dialogueBg;
  roundRect(ctx, b.x, b.y, b.w, b.h, 12);
  ctx.fill();
  ctx.strokeStyle = PALETTE.dialogueBorder;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = PALETTE.accent;
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(d.who, b.x + 24, b.y + 28);
  ctx.fillStyle = PALETTE.text;
  ctx.font = '19px Georgia, serif';
  wrapText(ctx, d.text.slice(0, Math.floor(d.shown)), b.x + 24, b.y + 58, b.w - 48, 26);
  if (d.shown >= d.text.length) {
    ctx.fillStyle = PALETTE.textDim;
    ctx.font = '13px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText('click to continue ▸', b.x + b.w - 18, b.y + b.h - 12);
  }
}

function wrapText(ctx, text, x, y, maxW, lineH) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, yy);
      line = word;
      yy += lineH;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, yy);
}

function drawInventory(ctx, world, hoverSlot) {
  const s = INVENTORY_SLOT;
  ctx.fillStyle = PALETTE.inventoryBg;
  roundRect(ctx, 330, 640, 620, 72, 12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(201,168,106,0.5)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = 'bold 12px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('SATCHEL', 352, 664);
  ctx.font = '13px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('click an item, then click the world', 930, 682);
  world.inventory.forEach((item, i) => {
    const x = s.x0 + i * (s.w + s.gap);
    const y = s.y;
    const selected = world.selected === item.id;
    ctx.fillStyle = selected ? 'rgba(232,201,122,0.35)' : 'rgba(255,255,255,0.08)';
    roundRect(ctx, x, y, s.w, s.h, 8);
    ctx.fill();
    ctx.strokeStyle = selected ? PALETTE.accent : 'rgba(201,168,106,0.6)';
    ctx.lineWidth = selected ? 3 : 1;
    ctx.stroke();
    ctx.fillStyle = item.color;
    ctx.font = '26px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(item.glyph, x + s.w / 2, y + 34);
    ctx.fillStyle = PALETTE.text;
    ctx.font = '10px Georgia, serif';
    ctx.fillText(item.name, x + s.w / 2, y + 50);
    if (hoverSlot === i) {
      ctx.strokeStyle = PALETTE.accent;
      ctx.lineWidth = 1;
      roundRect(ctx, x - 2, y - 2, s.w + 4, s.h + 4, 10);
      ctx.stroke();
    }
  });
  if (world.inventory.length === 0) {
    ctx.fillStyle = PALETTE.textDim;
    ctx.font = '13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('(empty — the satchel is light)', s.x0 + 120, s.y + 32);
  }
}

function drawHint(ctx, world) {
  if (!world.hint || world.phase !== 'play') return;
  ctx.fillStyle = 'rgba(16,12,28,0.7)';
  roundRect(ctx, 60, 14, 560, 30, 15);
  ctx.fill();
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = 'italic 14px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(`✦ ${world.hint}`, 76, 34);
}

function drawCursorLabel(ctx, hover) {
  if (!hover || !hover.label) return;
  ctx.font = 'bold 14px Georgia, serif';
  const w = ctx.measureText(hover.label).width + 24;
  const x = Math.max(8, Math.min(VIEW_W - w - 8, hover.mouseX + 16));
  const y = Math.max(8, hover.mouseY - 34);
  ctx.fillStyle = 'rgba(16,12,28,0.92)';
  roundRect(ctx, x, y, w, 26, 13);
  ctx.fill();
  ctx.strokeStyle = PALETTE.accent;
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = PALETTE.accent;
  ctx.textAlign = 'left';
  ctx.fillText(hover.label, x + 12, y + 18);
}

function drawTitle(ctx, t) {
  ctx.fillStyle = 'rgba(10,7,20,0.55)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.fillStyle = PALETTE.accent;
  ctx.font = 'italic 22px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('a point-and-click tale in one night', VIEW_W / 2, 218);
  ctx.fillStyle = PALETTE.text;
  ctx.font = 'bold 64px Georgia, serif';
  ctx.fillText('Mara and the', VIEW_W / 2, 300);
  ctx.fillText('Last Letter', VIEW_W / 2, 372);
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = '18px Georgia, serif';
  ctx.fillText('One letter. One stamp. One crab with opinions. Post the letter to the Moon before dawn.', VIEW_W / 2, 420);
  const pulse = 0.55 + 0.45 * Math.sin(t * 2.5);
  ctx.fillStyle = `rgba(232,201,122,${pulse})`;
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText('— click anywhere to begin —', VIEW_W / 2, 480);
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = '14px Georgia, serif';
  ctx.fillText('Mouse to walk and use · Click an item, then the world, to use it · H for a hint · M to mute', VIEW_W / 2, 660);
}

function drawWin(ctx, world) {
  ctx.fillStyle = 'rgba(20,14,34,0.45)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.fillStyle = PALETTE.text;
  ctx.font = 'bold 52px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('The Letter Is On Its Way', VIEW_W / 2, 250);
  const stars = starCount(world);
  ctx.font = '40px Georgia, serif';
  ctx.fillStyle = PALETTE.accent;
  ctx.fillText('★'.repeat(stars) + '☆'.repeat(3 - stars), VIEW_W / 2, 310);
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = '19px Georgia, serif';
  ctx.fillText(`Posted in ${world.moves} moves and ${elapsedSeconds(world)} seconds. The Moon writes back in silver ink.`, VIEW_W / 2, 350);
  ctx.fillStyle = PALETTE.accent;
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('— press R to play again —', VIEW_W / 2, 400);
}

export function renderFrame(ctx, world, t, hover, hoverSlot) {
  ctx.clearRect(0, 0, VIEW_W, VIEW_H);
  drawScene(ctx, world, t);
  drawCharacters(ctx, world, t);
  if (world.phase === 'play' || world.phase === 'won') {
    drawHint(ctx, world);
    drawInventory(ctx, world, hoverSlot);
    drawDialogue(ctx, world);
    drawCursorLabel(ctx, hover);
  }
  if (world.phase === 'title') drawTitle(ctx, t);
  if (world.phase === 'won' && !world.dialogue) drawWin(ctx, world);
}

