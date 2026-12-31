# Season's greetings

One animated page, fourteen winter scenes, a pop-up message.

- Test page: `python3 build.py` writes `dist/index.html` with a small frame-rate readout.
- Real site: write the messages in `friends.txt`, then `python3 build.py --release`. It writes `docs/index.html` for GitHub Pages and everyone's link to `links.txt`. It also writes `dist/preview.html`, a private page for looking through every card. Needs `python3-cryptography`.
- Optional lines per friend: `headline:` (default Merry Christmas), `salutation:` (default Dear Name, or `none` to leave it out) and `from:`.
- On the real site each link shows only that friend's scene. The arrows for changing scene are only on the test page.
- Messages are encrypted in the page. Each key is only in that friend's link. `friends.txt`, `links.txt` and `keys.json` are private and ignored by git. Keep `keys.json`: without it, a rebuild makes new links and the old ones stop showing the message.
- `engine/shell.html`: page, buttons and the message card (plain HTML, so it opens even without WebGL).
- `engine/p2.js` shaders, `p3h.js` painting helpers, `actors.js` characters, `p4.js` snow physics, `p5a.js` setup, `p5b.js` quality levels, drawing and touch.
- `scenes/*.js`: one scene each. `THEME` holds colours and the sample message; `paintScene()` returns the painted layers, lights and characters.
- Open one scene directly by name, for example `index.html#sprouts`.

The engine and five of the scenes started in the `xmas` repo (`multi/`).

## New Year cards
A second, separate set of cards made with the same engine: `python build.py --newyear` for the test page (`dist/newyear/index.html`), and `python build.py --newyear --release` for the real one.
- The friends list is `newyear/friends.txt`, with its own `links.txt` and `keys.json` beside it, all private. The page goes to `docs/newyear/`, so the Christmas page and links are left alone.
- `newyear/scenes/`: `london` (tap the sky to launch a firework) `sparkler` (writes 2027, or whatever a finger draws), `hogmanay` (Highland cows, a piper and Edinburgh Castle), `lanterns` (tap the sky to send one up), `japan` (first sunrise at Mount Fuji, tap the sky for a firework, or ring the temple bell), `china` (a dragon that chases your finger) and `srilanka` (full moon over a white stupa, tap the sky for a firework. It is kept respectful: no image of the Buddha, no jokes, and the fireworks burst behind the stupa). `newyear/words.json` swaps the Christmas wording in the page for New Year wording.
- `engine/fx.js`: fireworks and the sparkler. `engine/auld.js`: Auld Lang Syne and, for `hogmanay`, the Skye Boat Song, for `japan` Sakura Sakura and for `china` Mo Li Hua (all traditional airs), and a short original tune for `srilanka`, arranged for the same recorded piano.

## Sound and music
Sound starts at the first tap. The button beside "Open your message" turns it off and on, and an iPhone on silent stays silent.
For silent cards, set `sound=False` in `build.py` and rebuild.

| Scene | Music |
|---|---|
| penguins | Original disco tune, written for this page |
| santa | Bach, Jesu, Joy of Man's Desiring (BWV 147) |
| sprouts | Bach, Gavotte from French Suite No. 5 (BWV 816) |
| hottub | Bach, Air on the G String (BWV 1068) |
| cats | Bach, Prelude in C major, Well-Tempered Clavier Book 1 (BWV 846) |
| woodland | Bach, Siciliano (BWV 1031) |
| british | Bach, Allemande from French Suite No. 5 (BWV 816) |
| alpine | Bach, Sheep May Safely Graze (BWV 208) |
| german | Bach, Wachet auf / Sleepers, Wake (BWV 645) |
| grumpy | Bach, Prelude in C minor (BWV 999) |
| comrade | Bach, Bourree in E minor (BWV 996) |
| zen | No melody, only singing bowls |
| french | Gustav Holst, In the Bleak Midwinter |
| bangalore | Bach, Aria from the Goldberg Variations (BWV 988) |

### Credits
Piano: ten notes from the Salamander Grand Piano by Alexander Holm (CC BY 3.0), in `engine/piano/`.
Pieces: J.S. Bach, from scores typeset by the Mutopia Project; French card: "In the Bleak Midwinter" by Gustav Holst (1906), setting from the Open Hymnal Project.
Cats: five public domain (CC0) recordings by peridactyloptrix, Oneirophile and philsapphire on Freesound, by way of the ESC-50 collection, in `engine/cats/`.
`tools/tunes.py` turned the scores into `engine/tunes.js`.
