// shots.js — the three staged moments the screenshots are taken from, set up
// from the URL (?shot=start, ?shot=play, ?shot=end) so each render is the
// game's own code in a real state. Nothing here is shown to the player.
import { ITEMS, newWorld, say } from './world.js';
import { CAPTAIN_LINES } from './story.js';

export function applyShot(world, search) {
  const shot = new URLSearchParams(search).get('shot');
  if (!shot) return false;
  world.phase = 'play';
  world.startedAt = performance.now() - 45000;
  if (shot === 'start') {
    world.mara.x = 200;
    world.mara.facing = 1;
    world.inventory = [ITEMS.letter, ITEMS.biscuit];
    world.moves = 1;
    say(world, [{ who: 'Mara', text: 'One biscuit, slightly stale, entirely perfect.' }]);
  } else if (shot === 'play') {
    world.flags.talked = true;
    world.flags.crabFed = true;
    world.flags.hasKey = true;
    world.flags.chestOpen = true;
    world.flags.hasStamp = true;
    world.inventory = [ITEMS.letter, ITEMS.stamp];
    world.mara.x = 420;
    world.mara.facing = 1;
    world.moves = 7;
    say(world, CAPTAIN_LINES.afterStamp);
  } else if (shot === 'end') {
    world.flags.talked = true;
    world.flags.crabFed = true;
    world.flags.hasKey = true;
    world.flags.chestOpen = true;
    world.flags.hasStamp = true;
    world.flags.letterStamped = true;
    world.flags.posted = true;
    world.inventory = [];
    world.mara.x = 835;
    world.mara.facing = -1;
    world.moves = 11;
    world.wonAt = performance.now();
    world.phase = 'won';
    world.dialogue = null;
    world.dialogueQueue = [];
  } else {
    return false;
  }
  return true;
}
