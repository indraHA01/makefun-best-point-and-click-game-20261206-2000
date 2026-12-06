// input.js — mouse and keyboard for Mara and the Last Letter: hover picks
// the hotspot and the cursor's answer, clicks walk Mara there and use, the
// inventory selects items, and Tab / Enter / H / M / R cover the keyboard.
import { DIALOGUE_BOX, HOTSPOTS, INVENTORY_SLOT, VIEW_H, VIEW_W } from './config.js';
import { advanceDialogue, clickHotspot, startGame, useItemOnItem, walkTo } from './world.js';
import { playClick, playThud, toggleMute } from './audio.js';

export function makeInput(canvas, world, hooks) {
  const state = {
    mouseX: -1,
    mouseY: -1,
    hover: null, // { label, hotspotId, mouseX, mouseY }
    hoverSlot: -1,
    hotspotOrder: ['captain', 'tidepool', 'chest', 'biscuitTin', 'letterbox', 'moon', 'gull', 'poster'],
    tabIndex: -1,
  };

  function toGameCoords(ev) {
    const rect = canvas.getBoundingClientRect();
    const scale = Math.min(rect.width / VIEW_W, rect.height / VIEW_H);
    const ox = (rect.width - VIEW_W * scale) / 2;
    const oy = (rect.height - VIEW_H * scale) / 2;
    return {
      x: (ev.clientX - rect.left - ox) / scale,
      y: (ev.clientY - rect.top - oy) / scale,
    };
  }

  function hotspotAt(x, y) {
    for (const id of state.hotspotOrder) {
      const h = HOTSPOTS[id];
      if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return id;
    }
    return null;
  }

  function slotAt(x, y) {
    const s = INVENTORY_SLOT;
    for (let i = 0; i < world.inventory.length; i += 1) {
      const sx = s.x0 + i * (s.w + s.gap);
      if (x >= sx && x <= sx + s.w && y >= s.y && y <= s.y + s.h) return i;
    }
    return -1;
  }

  function hotspotLabel(id) {
    const h = HOTSPOTS[id];
    const f = world.flags;
    if (world.selected) {
      const item = world.inventory.find((it) => it.id === world.selected);
      if (!item) return null;
      if (id === 'tidepool' && item.id === 'biscuit' && !f.crabFed) return `Give the Biscuit to the crab`;
      if (id === 'chest' && item.id === 'key') return 'Unlock the sea-chest';
      if (id === 'letterbox' && item.id === 'stamped') return 'Post the Moon-Stamped Letter';
      return `Use ${item.name} on ${h.label}`;
    }
    switch (id) {
      case 'captain': return 'Talk to Captain Brine';
      case 'tidepool': return f.hasKey ? 'Look at the tide pool' : 'Look at the tide pool';
      case 'chest': return f.chestOpen ? 'Look at the open chest' : 'Open the sea-chest';
      case 'biscuitTin': return 'Take a biscuit';
      case 'letterbox': return 'Post the letter';
      case 'moon': return 'Look at the Moon';
      case 'gull': return 'Look at the gull';
      case 'poster': return 'Read the poster';
      default: return h.label;
    }
  }

  function refreshHover() {
    const { mouseX, mouseY } = state;
    state.hoverSlot = slotAt(mouseX, mouseY);
    if (state.hoverSlot >= 0) {
      const item = world.inventory[state.hoverSlot];
      state.hover = { label: item ? `${item.name} — click to select` : null, mouseX, mouseY };
      canvas.style.cursor = 'pointer';
      return;
    }
    const id = hotspotAt(mouseX, mouseY);
    if (id && world.phase === 'play' && !world.dialogue) {
      state.hover = { label: hotspotLabel(id), hotspotId: id, mouseX, mouseY };
      canvas.style.cursor = 'pointer';
    } else {
      state.hover = null;
      canvas.style.cursor = world.phase === 'play' ? 'default' : 'pointer';
    }
  }

  canvas.addEventListener('mousemove', (ev) => {
    const p = toGameCoords(ev);
    state.mouseX = p.x;
    state.mouseY = p.y;
    refreshHover();
  });

  canvas.addEventListener('mouseleave', () => {
    state.mouseX = -1;
    state.mouseY = -1;
    state.hover = null;
    state.hoverSlot = -1;
  });

  canvas.addEventListener('contextmenu', (ev) => {
    ev.preventDefault();
    world.selected = null;
    refreshHover();
  });

  canvas.addEventListener('click', (ev) => {
    const p = toGameCoords(ev);
    if (world.phase === 'title') {
      startGame(world);
      hooks.onStart();
      return;
    }
    if (world.phase === 'won') return;
    // Dialogue showing: click advances it (typewriter first, then next line).
    if (world.dialogue) {
      if (world.dialogue.shown < world.dialogue.text.length) {
        world.dialogue.shown = world.dialogue.text.length;
      } else {
        advanceDialogue(world);
        playClick();
      }
      return;
    }
    const slot = slotAt(p.x, p.y);
    if (slot >= 0) {
      const item = world.inventory[slot];
      if (world.selected && world.selected !== item.id) {
        if (useItemOnItem(world, world.selected, item.id)) playClick();
        else { playThud(); world.selected = item.id; }
      } else {
        world.selected = world.selected === item.id ? null : item.id;
        playClick();
      }
      refreshHover();
      return;
    }
    const id = hotspotAt(p.x, p.y);
    if (id) {
      const itemId = world.selected;
      world.selected = null;
      clickHotspot(world, id, itemId);
      playClick();
      refreshHover();
      return;
    }
    // Clicking open ground: just walk there.
    if (p.y >= 470 && p.y <= 700 && p.x >= 60 && p.x <= 1220) {
      world.moves += 1;
      world.pendingAction = null;
      walkTo(world, p.x);
      playClick();
    }
  });

  window.addEventListener('keydown', (ev) => {
    if (ev.key === 'm' || ev.key === 'M') {
      const muted = toggleMute();
      hooks.onMute(muted);
      return;
    }
    if (world.phase === 'title' && (ev.key === 'Enter' || ev.key === ' ')) {
      startGame(world);
      hooks.onStart();
      return;
    }
    if (world.phase === 'won' && (ev.key === 'r' || ev.key === 'R')) {
      hooks.onRestart();
      return;
    }
    if (world.phase !== 'play') return;
    if (ev.key === 'Escape') {
      world.selected = null;
      refreshHover();
      return;
    }
    if (ev.key === 'h' || ev.key === 'H') {
      hooks.onHint();
      return;
    }
    if (ev.key === 'Tab') {
      ev.preventDefault();
      state.tabIndex = (state.tabIndex + 1) % state.hotspotOrder.length;
      const id = state.hotspotOrder[state.tabIndex];
      const h = HOTSPOTS[id];
      state.mouseX = h.x + h.w / 2;
      state.mouseY = h.y + h.h / 2;
      refreshHover();
      return;
    }
    if ((ev.key === 'Enter' || ev.key === ' ') && state.hover?.hotspotId) {
      const id = state.hover.hotspotId;
      const itemId = world.selected;
      world.selected = null;
      clickHotspot(world, id, itemId);
      playClick();
      return;
    }
    const num = Number.parseInt(ev.key, 10);
    if (num >= 1 && num <= world.inventory.length) {
      const item = world.inventory[num - 1];
      world.selected = world.selected === item.id ? null : item.id;
      playClick();
    }
  });

  return state;
}
