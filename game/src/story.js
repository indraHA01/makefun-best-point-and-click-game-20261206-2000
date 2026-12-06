// story.js — every word in Mara and the Last Letter: the opening, the
// Captain's memory (he answers differently after each thing you do), the
// look-at lines, and the puzzle chain the story itself hands you.
export const INTRO_LINES = [
  { who: 'Mara', text: 'Last night at the cliff post office. One letter left — addressed to the Moon, blank, and with no stamp.' },
  { who: 'Mara', text: 'The tide takes this old office at dawn. If the letter is not posted by then, it never goes anywhere at all.' },
];

export const CAPTAIN_LINES = {
  first: [
    { who: 'Captain Brine', text: 'Aye. The Moon Stamp? Locked in my sea-chest, and the key with it.' },
    { who: 'Captain Brine', text: 'Lost the key in the tide pool, I did. A crab guards it now — and that crab only moves for a biscuit.' },
    { who: 'Mara', text: 'A biscuit. Right. There is a tin of them on the porch, if the gull has not eaten them all.' },
  ],
  afterKey: [
    { who: 'Captain Brine', text: 'You found my key! The chest is by the hut door. Mind the hinges — they bite.' },
  ],
  afterStamp: [
    { who: 'Captain Brine', text: 'The Moon Stamp itself. Stamp the letter, lass, and post it before the tide turns.' },
  ],
  afterPost: [
    { who: 'Captain Brine', text: 'Posted. The Moon will get it by morning. You did a fine night\'s work, Mara.' },
  ],
  repeat: [
    { who: 'Captain Brine', text: 'The chest, the key, the crab. That is the whole of it. The Moon waits for no one, lass.' },
  ],
};

export const LOOK_LINES = {
  moon: [
    { who: 'Mara', text: 'The Moon, big and patient. Somewhere up there, someone is waiting for a letter that was never sent.' },
  ],
  gull: [
    { who: 'Mara', text: 'The gull guards the biscuit tin like it pays rent. It has never once paid rent.' },
  ],
  poster: [
    { who: 'Mara', text: '"POST TO THE MOON — one stamp, one wish, no refunds." The poster is older than I am.' },
  ],
  tidepoolLocked: [
    { who: 'Mara', text: 'Something brass glints under the water. A crab sits on it, daring me to try.' },
  ],
  tidepoolEmpty: [
    { who: 'Mara', text: 'Just water and weed now. The crab has gone off to tell the other crabs about the biscuit.' },
  ],
  chestLocked: [
    { who: 'Mara', text: 'Locked tight. The Captain\'s sea-chest — the Moon Stamp is inside, if he is to be believed.' },
  ],
  letterboxEmpty: [
    { who: 'Mara', text: 'The letter box. It only takes letters the Moon has stamped. Anything else comes straight back.' },
  ],
  letterboxDone: [
    { who: 'Mara', text: 'Posted. The box is empty again — and somehow lighter than before.' },
  ],
};

export const PUZZLE_LINES = {
  takeBiscuit: { who: 'Mara', text: 'One biscuit, slightly stale, entirely perfect.' },
  biscuitCrab: { who: 'Mara', text: 'The crab takes the biscuit and scuttles off sideways, like a tiny landlord collecting rent.' },
  takeKey: { who: 'Mara', text: 'The Brass Key — cold, barnacled, and exactly the right shape.' },
  unlockChest: { who: 'Mara', text: 'The chest clicks open. Inside: the Moon Stamp, glowing faintly, like a small captured moonrise.' },
  stampLetter: { who: 'Mara', text: 'Stamped! The letter shivers, and the Moon\'s own seal blooms across it in silver ink.' },
  postLetter: { who: 'Mara', text: 'In it goes. The box hums — and somewhere far above, the Moon leans a little closer.' },
  needStamped: { who: 'Mara', text: 'The box spits it back out. "Unstamped," it seems to say. The Moon Stamp is what it wants.' },
  needBiscuit: { who: 'Mara', text: 'The crab snaps its claw. No biscuit, no key. That is the deal, and the crab wrote the deal.' },
  needKey: { who: 'Mara', text: 'Locked. I need the Captain\'s key first — and the key is in the tide pool.' },
  alreadyHave: { who: 'Mara', text: 'I already have that. No need to carry two of anything tonight.' },
};

export const WIN_LINES = [
  { who: 'Mara', text: 'Dawn breaks over the cliff. The office is still standing — and the Moon has its letter at last.' },
];

export const HINT_LINES = {
  start: 'Talk to Captain Brine — he knows where the Moon Stamp is.',
  talked: 'The key is in the tide pool. The crab there wants a biscuit.',
  hasBiscuit: 'Use the biscuit on the tide pool to move the crab.',
  hasKey: 'Unlock the sea-chest by the hut door with the Brass Key.',
  hasStamp: 'Use the Moon Stamp on the Unsent Letter, then post it.',
  stamped: 'Post the Moon-Stamped Letter in the letter box.',
};
