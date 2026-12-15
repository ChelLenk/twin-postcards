// Twin Postcards — scene catalogue: every postcard pair, its timer, and the
// differences hidden between the original (left) and its twin (right).
// Coordinates live in one panel's 560x420 space; scenes.js paints to them.

export const PANEL_W = 560;
export const PANEL_H = 420;

export const SCENES = [
  {
    id: "harbor", name: "Harbor at Dawn", place: "Postcard 1 · Gullwick Bay",
    time: 150, hints: 3, accent: "#ff9e6b",
    blurb: "Seven things changed overnight in the harbour.",
    diffs: [
      { x: 100, y: 178, r: 36, label: "Lighthouse band" },
      { x: 108, y: 50, r: 27, label: "Tower flag" },
      { x: 320, y: 255, r: 38, label: "Sail colour" },
      { x: 238, y: 66, r: 27, label: "Missing gull" },
      { x: 470, y: 332, r: 30, label: "Buoy stripes" },
      { x: 492, y: 196, r: 28, label: "Cottage window" },
      { x: 180, y: 348, r: 30, label: "Jumping fish" },
    ],
  },
  {
    id: "market", name: "The Night Market", place: "Postcard 2 · Lantern Row",
    time: 165, hints: 3, accent: "#ffd166",
    blurb: "Eight swaps hide between the stalls and lanterns.",
    diffs: [
      { x: 120, y: 92, r: 32, label: "Lantern colour" },
      { x: 300, y: 58, r: 26, label: "Dark bulb" },
      { x: 323, y: 204, r: 40, label: "Awning stripes" },
      { x: 465, y: 292, r: 32, label: "Cat's hat" },
      { x: 118, y: 262, r: 32, label: "Extra jar" },
      { x: 472, y: 128, r: 30, label: "Shop sign" },
      { x: 478, y: 216, r: 34, label: "Parasol colour" },
      { x: 196, y: 268, r: 30, label: "Steam curl" },
    ],
  },
  {
    id: "cabin", name: "Alpine Cabin", place: "Postcard 3 · Pinefall Pass",
    time: 180, hints: 3, accent: "#9be7ff",
    blurb: "Nine quiet changes in the snow.",
    diffs: [
      { x: 152, y: 84, r: 32, label: "Chimney smoke" },
      { x: 282, y: 286, r: 30, label: "Door wreath" },
      { x: 206, y: 238, r: 30, label: "Curtain colour" },
      { x: 356, y: 232, r: 32, label: "Icicles" },
      { x: 452, y: 330, r: 36, label: "Sled colour" },
      { x: 84, y: 192, r: 32, label: "Pine star" },
      { x: 398, y: 300, r: 32, label: "Woodpile" },
      { x: 492, y: 284, r: 32, label: "Snowman scarf" },
      { x: 486, y: 66, r: 28, label: "Bright star" },
    ],
  },
  {
    id: "observatory", name: "Desert Observatory", place: "Postcard 4 · Dune Nine",
    time: 195, hints: 3, accent: "#c3a6ff",
    blurb: "Ten changes under a very busy sky.",
    diffs: [
      { x: 312, y: 148, r: 42, label: "Telescope tilt" },
      { x: 86, y: 256, r: 30, label: "Cactus flower" },
      { x: 452, y: 84, r: 36, label: "Ringed planet" },
      { x: 96, y: 72, r: 32, label: "Moon phase" },
      { x: 452, y: 308, r: 38, label: "Tent flap" },
      { x: 176, y: 338, r: 30, label: "Crate mark" },
      { x: 214, y: 252, r: 28, label: "Lantern glow" },
      { x: 356, y: 60, r: 28, label: "Extra star" },
      { x: 315, y: 141, r: 28, label: "Dome flag" },
      { x: 368, y: 302, r: 30, label: "Astronomer scarf" },
    ],
  },
  {
    id: "bookshop", name: "Rainy Bookshop", place: "Postcard 5 · Chapter & Vine",
    time: 210, hints: 3, accent: "#ffb3c7",
    blurb: "Eleven small betrayals among the shelves.",
    diffs: [
      { x: 516, y: 92, r: 34, label: "Clock hands" },
      { x: 92, y: 112, r: 34, label: "Red book" },
      { x: 341, y: 318, r: 32, label: "Cat's bow" },
      { x: 94, y: 262, r: 32, label: "Plant leaf" },
      { x: 516, y: 238, r: 32, label: "Lamp shade" },
      { x: 246, y: 96, r: 32, label: "Hanging sign" },
      { x: 214, y: 318, r: 28, label: "Teacup colour" },
      { x: 505, y: 308, r: 30, label: "Umbrella colour" },
      { x: 412, y: 220, r: 32, label: "Book on ladder" },
      { x: 220, y: 258, r: 28, label: "Window duck" },
      { x: 282, y: 380, r: 34, label: "Rug diamond" },
    ],
  },
  {
    id: "festival", name: "Festival Finale", place: "Postcard 6 · Sky Garden Fair",
    time: 225, hints: 3, accent: "#8affc1",
    blurb: "Twelve last tricks before the fireworks end.",
    diffs: [
      { x: 470, y: 100, r: 36, label: "Ferris cabin" },
      { x: 104, y: 78, r: 36, label: "Balloon colour" },
      { x: 300, y: 72, r: 28, label: "Bunting flag" },
      { x: 196, y: 76, r: 34, label: "Firework shape" },
      { x: 341, y: 199, r: 32, label: "Kite bows" },
      { x: 188, y: 300, r: 38, label: "Carousel horse" },
      { x: 470, y: 282, r: 28, label: "String light" },
      { x: 516, y: 60, r: 30, label: "Crescent moon" },
      { x: 328, y: 292, r: 38, label: "Stall awning" },
      { x: 266, y: 368, r: 30, label: "Dog's scarf" },
      { x: 431, y: 334, r: 30, label: "Ticket price" },
      { x: 516, y: 348, r: 30, label: "Flower cart" },
    ],
  },
];

export const SCORE = { find: 100, comboStep: 25, hintCost: 40, mistakeSeconds: 5, timeBonusPerSecond: 2 };
