// world.js — the game's memory: where Mara stands, what she carries, what
// the Captain remembers, and the rules that turn a click into a puzzle step.
import { FLOOR_Y, WALK_MAX_X, WALK_MIN_X, WALK_SPEED } from './config.js';
import { CAPTAIN_LINES, HINT_LINES, INTRO_LINES, LOOK_LINES, PUZZLE_LINES, WIN_LINES } from './story.js';

export const ITEMS = {
  letter: { id: 'letter', name: 'Unsent Letter', color: '#efe6c8', glyph: '✉' },
  biscuit: { id: 'biscuit', name: 'Biscuit', color: '#c98f4e', glyph: '◉' },
  key: { id: 'key', name: 'Brass Key', color: '#d8b25a', glyph: '⚿' },
  stamp: { id: 'stamp', name: 'Moon Stamp', color: '#b9c8ff', glyph: '☾' },
  stamped: { id: 'stamped', name: 'Moon-Stamped Letter', color: '#dfe6ff', glyph: '✉' },
};

export function newWorld() {
  return {
    phase: 'title', // title | play | won
    mara: { x: 620, y: FLOOR_Y, facing: -1, walking: false, targetX: null },
    inventory: [ITEMS.letter],
    selected: null, // inventory id, or null
    flags: {
      talked: false,
      crabFed: false,
      hasKey: false,
      chestOpen: false,
      hasStamp: false,
      letterStamped: false,
      posted: false,
    },
    dialogue: null, // { who, text, shown } or null
    dialogueQueue: [],
    moves: 0,
    startedAt: 0,
    wonAt: 0,
    hint: HINT_LINES.start,
    pendingAction: null, // { hotspot, itemId } to run when Mara arrives
  };
}

export function hasItem(world, id) {
  return world.inventory.some((it) => it.id === id);
}

export function giveItem(world, item) {
  if (!hasItem(world, item.id)) world.inventory.push(item);
}

export function takeItem(world, id) {
  world.inventory = world.inventory.filter((it) => it.id !== id);
  if (world.selected === id) world.selected = null;
}

export function say(world, lines) {
  world.dialogueQueue.push(...lines);
  advanceDialogue(world);
}

export function advanceDialogue(world) {
  if (world.dialogueQueue.length === 0) { world.dialogue = null; return; }
  const next = world.dialogueQueue.shift();
  world.dialogue = { who: next.who, text: next.text, shown: 0 };
}

export function startGame(world) {
  world.phase = 'play';
  world.startedAt = performance.now();
  say(world, INTRO_LINES);
}

export function updateHint(world) {
  const f = world.flags;
  if (f.posted) world.hint = '';
  else if (f.letterStamped) world.hint = HINT_LINES.stamped;
  else if (f.hasStamp) world.hint = HINT_LINES.hasStamp;
  else if (f.hasKey) world.hint = HINT_LINES.hasKey;
  else if (f.crabFed) world.hint = HINT_LINES.hasKey;
  else if (f.talked) world.hint = HINT_LINES.talked;
  else world.hint = HINT_LINES.start;
}

export function updateMara(world, dt) {
  const m = world.mara;
  if (m.targetX === null) { m.walking = false; return; }
  const dx = m.targetX - m.x;
  const step = WALK_SPEED * dt;
  if (Math.abs(dx) <= step) {
    m.x = m.targetX;
    m.targetX = null;
    m.walking = false;
    const action = world.pendingAction;
    world.pendingAction = null;
    if (action) runHotspotAction(world, action.hotspot, action.itemId);
    return;
  }
  m.x += Math.sign(dx) * step;
  m.facing = Math.sign(dx);
  m.walking = true;
}

export function walkTo(world, x) {
  world.mara.targetX = Math.max(WALK_MIN_X, Math.min(WALK_MAX_X, x));
}

// The click on a hotspot: walk there first, then act on arrival — walking and
// using answer at once, never a wait with nothing happening.
export function clickHotspot(world, hotspotId, itemId) {
  if (world.phase !== 'play') return;
  const spots = {
    captain: 1010, tidepool: 520, chest: 315, biscuitTin: 165,
    letterbox: 835, moon: 620, gull: 375, poster: 220,
  };
  world.moves += 1;
  walkTo(world, spots[hotspotId] ?? 620);
  world.pendingAction = { hotspot: hotspotId, itemId: itemId ?? null };
}

export function runHotspotAction(world, hotspotId, itemId) {
  const f = world.flags;
  switch (hotspotId) {
    case 'captain': {
      if (f.posted) say(world, CAPTAIN_LINES.afterPost);
      else if (f.hasStamp || f.letterStamped) say(world, CAPTAIN_LINES.afterStamp);
      else if (f.hasKey) say(world, CAPTAIN_LINES.afterKey);
      else if (f.talked) say(world, CAPTAIN_LINES.repeat);
      else { f.talked = true; say(world, CAPTAIN_LINES.first); }
      break;
    }
    case 'moon': say(world, LOOK_LINES.moon); break;
    case 'gull': say(world, LOOK_LINES.gull); break;
    case 'poster': say(world, LOOK_LINES.poster); break;
    case 'biscuitTin': {
      if (hasItem(world, 'biscuit') || f.crabFed) say(world, [PUZZLE_LINES.alreadyHave]);
      else { giveItem(world, ITEMS.biscuit); say(world, [PUZZLE_LINES.takeBiscuit]); }
      break;
    }
    case 'tidepool': {
      if (f.hasKey) { say(world, LOOK_LINES.tidepoolEmpty); break; }
      if (itemId === 'biscuit') {
        takeItem(world, 'biscuit');
        f.crabFed = true;
        say(world, [PUZZLE_LINES.biscuitCrab]);
      } else if (f.crabFed) {
        f.hasKey = true;
        giveItem(world, ITEMS.key);
        say(world, [PUZZLE_LINES.takeKey]);
      } else if (hasItem(world, 'biscuit')) {
        say(world, [PUZZLE_LINES.needBiscuit]);
      } else {
        say(world, LOOK_LINES.tidepoolLocked);
      }
      break;
    }
    case 'chest': {
      if (f.hasStamp) { say(world, [PUZZLE_LINES.alreadyHave]); break; }
      if (itemId === 'key' || f.hasKey) {
        if (!f.chestOpen) {
          f.chestOpen = true;
          takeItem(world, 'key');
          f.hasStamp = true;
          giveItem(world, ITEMS.stamp);
          say(world, [PUZZLE_LINES.unlockChest]);
        }
      } else {
        say(world, f.chestOpen ? LOOK_LINES.chestLocked : LOOK_LINES.chestLocked);
        if (!f.hasKey) say(world, [PUZZLE_LINES.needKey]);
      }
      break;
    }
    case 'letterbox': {
      if (f.posted) { say(world, LOOK_LINES.letterboxDone); break; }
      if (itemId === 'stamped' || f.letterStamped) {
        takeItem(world, 'stamped');
        f.posted = true;
        world.wonAt = performance.now();
        world.phase = 'won';
        say(world, [PUZZLE_LINES.postLetter, ...WIN_LINES]);
      } else if (hasItem(world, 'stamped')) {
        say(world, [PUZZLE_LINES.needStamped]);
      } else {
        say(world, LOOK_LINES.letterboxEmpty);
      }
      break;
    }
    default: break;
  }
  updateHint(world);
}

// Using one inventory item on another (the stamp on the letter).
export function useItemOnItem(world, fromId, toId) {
  if (world.phase !== 'play') return false;
  if (fromId === 'stamp' && toId === 'letter') {
    takeItem(world, 'stamp');
    takeItem(world, 'letter');
    giveItem(world, ITEMS.stamped);
    world.flags.letterStamped = true;
    world.moves += 1;
    say(world, [PUZZLE_LINES.stampLetter]);
    updateHint(world);
    return true;
  }
  return false;
}

export function elapsedSeconds(world) {
  if (!world.startedAt) return 0;
  const end = world.wonAt || performance.now();
  return Math.max(0, Math.round((end - world.startedAt) / 1000));
}

export function starCount(world) {
  if (world.moves <= 12) return 3;
  if (world.moves <= 18) return 2;
  return 1;
}
