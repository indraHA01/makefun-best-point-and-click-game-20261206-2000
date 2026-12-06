// main.js — boot and the game loop for Mara and the Last Letter: size the
// canvas, wire input and audio, step the walk and the typewriter, and paint
// every frame. The game runs from static files with no network request.
import { VIEW_H, VIEW_W } from './config.js';
import { makeInput } from './input.js';
import { renderFrame } from './render.js';
import { applyShot } from './shots.js';
import { advanceDialogue, newWorld, say, startGame, updateMara } from './world.js';
import { HINT_LINES } from './story.js';
import { ensureAudio, playClick, playTalk, playWin, startWaves } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

const world = newWorld();
let lastTime = performance.now();
let lastDialogueId = null;

const input = makeInput(canvas, world, {
  onStart() {
    ensureAudio();
    startWaves();
    playClick();
  },
  onMute(muted) {
    status.textContent = muted ? 'Sound off.' : 'Sound on.';
  },
  onHint() {
    say(world, [{ who: 'Mara', text: world.hint || 'The letter is posted. The night is done.' }]);
    playTalk();
  },
  onRestart() {
    const fresh = newWorld();
    Object.assign(world, fresh);
    startGame(world);
  },
});

function resizeCanvas() {
  const scale = Math.min(window.innerWidth / VIEW_W, window.innerHeight / VIEW_H);
  canvas.width = Math.floor(VIEW_W * scale * window.devicePixelRatio);
  canvas.height = Math.floor(VIEW_H * scale * window.devicePixelRatio);
  canvas.style.width = `${Math.floor(VIEW_W * scale)}px`;
  canvas.style.height = `${Math.floor(VIEW_H * scale)}px`;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// A screenshot preset (?shot=start|play|end) puts the game in that moment;
// otherwise the title screen waits for the player's first click.
const shotMode = applyShot(world, window.location.search);
if (shotMode) {
  ensureAudio();
}

function frame(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  const t = now / 1000;

  if (world.phase === 'play') updateMara(world, dt);

  // Typewriter: reveal the dialogue line a little at a time.
  const d = world.dialogue;
  if (d && d.shown < d.text.length) {
    d.shown = Math.min(d.text.length, d.shown + dt * 55);
    if (Math.floor(d.shown) % 7 === 0) playTalk();
  }
  if (d && lastDialogueId !== d.text) {
    lastDialogueId = d.text;
    status.textContent = `${d.who}: ${d.text}`;
  }
  if (!d) lastDialogueId = null;

  const scale = Math.min(window.innerWidth / VIEW_W, window.innerHeight / VIEW_H);
  ctx.setTransform(window.devicePixelRatio * scale, 0, 0, window.devicePixelRatio * scale, 0, 0);
  renderFrame(ctx, world, t, input.hover, input.hoverSlot);
  if (world.phase === 'won' && !world._winPlayed) {
    world._winPlayed = true;
    playWin();
  }
  requestAnimationFrame(frame);
}

// The dialogue line on a screenshot is fully typed before the shot is taken.
function finishTypingForShot() {
  if (world.dialogue) world.dialogue.shown = world.dialogue.text.length;
}

if (shotMode) {
  finishTypingForShot();
  // Two painted frames, then the screenshot tool may capture.
  requestAnimationFrame(() => requestAnimationFrame(() => {
    window.__shotReady = true;
  }));
}

requestAnimationFrame(frame);

// Keep the hint honest about where the night stands.
setInterval(() => {
  if (world.phase === 'play' && !world.dialogue) {
    const f = world.flags;
    world.hint = f.posted ? '' : f.letterStamped ? HINT_LINES.stamped
      : f.hasStamp ? HINT_LINES.hasStamp
      : f.hasKey ? HINT_LINES.hasKey
      : f.talked ? HINT_LINES.talked : HINT_LINES.start;
  }
}, 500);

export { world };
// Debug/test handle so an automated playthrough can read the game state.
window.__maraWorld = world;

