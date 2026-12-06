[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/indraHA01/makefun-best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/indraHA01/makefun-best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

# ✉️ Mara and the Last Letter — a point-and-click tale in one night

**Mara and the Last Letter** is an original point-and-click adventure built for the [make.fun](https://make.fun/c/best-point-and-click-game-20261206-2000) **best-point-and-click-game-20261206-2000** bounty ("Make the best point and click game"). It plays offline in a desktop browser from static files — no build step, no network request, no library. Every picture is drawn in code (canvas primitives only): no borrowed art, no copied levels, no commercial characters.

Mara runs the cliffside post office at the edge of the world. Tonight is its last night — the tide takes the old office at dawn — and one letter remains: addressed to the Moon, blank, and with no stamp. Post it before sunrise, or it never goes anywhere at all.

## How to play

- **Click the ground to walk.** Mara walks there, then does what you asked — walking and using answer at once, never a wait with nothing happening.
- **The cursor tells you what answers back.** Hover anything usable and a label appears: *Talk to Captain Brine*, *Take a biscuit*, *Open the sea-chest*.
- **Puzzles come from the story, not from combining everything with everything.** Captain Brine lost the Moon Stamp's key in the tide pool; a crab guards it, and the crab only moves for a biscuit. The chain is: talk → biscuit → key → chest → stamp → letter → post box.
- **The Captain remembers you.** His dialogue changes after every step — after you find the key, after you open the chest, after you post the letter. He never repeats his first hello.
- **Inventory with a purpose.** Click an item to select it, then click the world to use it there; click one item on another to combine them (the Moon Stamp on the Unsent Letter). Right-click or Esc deselects.
- **Keyboard play:** Tab cycles hotspots, Enter uses the hovered one, 1–4 select inventory items, H asks Mara for a hint, M mutes, R restarts after the dawn.
- **A scene worth re-reading.** The Moon, the gull, the old poster and the tide pool all have something to say if you look at them.
- **Sound, synthesized live.** Clicks, chimes and the night sea are all WebAudio — no audio files, nothing downloaded.

## The night in three moves

1. **Talk to Captain Brine** on the pier — he knows where the Moon Stamp is.
2. **Feed the crab a biscuit** from the tin on the porch, take the Brass Key from the tide pool, unlock the sea-chest by the hut door.
3. **Stamp the Unsent Letter** with the Moon Stamp and post it in the letter box before dawn breaks.

Finish in 12 moves or fewer for three stars.

## Play it

```sh
node serve.ts
# open http://localhost:8080
```

## Layout

- `game/index.html` — the page shell (canvas + status line)
- `game/src/main.js` — boot and the game loop
- `game/src/config.js` — canvas size, palette, hotspot places
- `game/src/story.js` — every dialogue line and the puzzle chain
- `game/src/world.js` — game state, inventory, puzzle rules
- `game/src/scene.js` — the painted cliffside (sky, Moon, sea, hut, pier)
- `game/src/characters.js` — Mara, Captain Brine, and the crab
- `game/src/render.js` — one frame: scene, dialogue bar, inventory strip
- `game/src/input.js` — mouse, keyboard, cursor labels
- `game/src/audio.js` — synthesized sound (WebAudio, no files)
- `game/src/shots.js` — the three staged moments for the screenshots
- `main.ts` — the hand-in program (copies `game/` + `screenshots/`, writes `dossier.json`)
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged
- `screenshots/` — three real renders of the game's own code

## License

MIT — see [LICENSE](LICENSE).
