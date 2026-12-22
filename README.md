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
