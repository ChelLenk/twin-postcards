# twin-postcards

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ChelLenk/twin-postcards/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ChelLenk/twin-postcards/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Twin Postcards** — a spot-the-difference album. Six hand-painted postcard
scenes, each with a twin that is not quite identical: **Harbor at Dawn**
(7 differences), **The Night Market** (8), **Alpine Cabin** (9),
**Desert Observatory** (10), **Rainy Bookshop** (11) and the
**Festival Finale** (12). The differences are hidden by design — a lantern
changes colour, a gull goes missing, a shop sign's moon becomes a star,
a cat quietly acquires a hat — never a random pixel.

Both postcards sit side by side with a big **differences-left counter**,
progress pips and a found-list that names each difference as you catch it.
Found spots get a gold ring and a check on **both** panels. Quick finds in
a row build a **combo** worth extra points; a wrong click costs **5 seconds**
and breaks the combo; **hints** pulse around one unfound difference for
−40 points. Every scene is timed, and clearing one pays a time bonus and
unlocks the next postcard in the album. Hovering raises a **2× magnifier
mirrored on both twins at once**, so the zoomed original and zoomed twin
compare pixel for pixel. Each solved postcard earns a **1–3 star rating**
(mistakes, hints and time left all count), stars are kept per scene in the
album (**★ /18** total), and finishing the album awards an **S–D grade**
plus achievement badges (combo, flawless, star collector).

Play with the mouse (click either postcard) or entirely by keyboard: the
arrow keys steer a cursor that is **mirrored on both panels at once**, and
Enter marks the spot. Generated WebAudio chimes, no assets, no network —
every scene is drawn in code, and shared detail is seeded so the two panels
match perfectly except for the listed differences.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Hand in / dossier: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`

Controls: click either postcard · **Arrows/WASD + Enter** mirrored cursor ·
**H** hint · **Z** magnifier on/off · **R** restart scene · **M** mute · **Esc** album.

Source layout: `game/src/config.js` (the six scenes and their differences),
`paint.js` (reusable canvas painters), `scenes.js` (the six postcard
paintings), `render.js` (header, panels, markers, overlays), `audio.js`
(generated sound), `shots.js` (posed screenshot states), `main.js`
(timer, scoring, combo, input).

---

<sub>Entered on [make.fun](https://make.fun/?ref=vy39te9w&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
