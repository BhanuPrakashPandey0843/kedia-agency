/**
 * Data for the seven boxes, ported from the original HTML.
 * Source of truth: `Debbie’s Boxes · Portfolio.html` (arrays `S`, `P`, `bl`, and the nav `data-go` values).
 * Do NOT reword, reorder, or "improve" any string here.
 */

export type Tone = "o" | "w"; // o = orange box, w = off-white box

/** Heading text: plain string, or { em } for the italic serif highlighted word(s). */
export type HeadingPart = string | { em: string };

/** Body content blocks rendered inside the box (original `b` HTML strings). */
export type Block =
  | { type: "p"; text: string }
  | { type: "list"; items: { title: string; text: string }[] } // <li><b>title</b> · text</li>
  | { type: "chips"; items: string[] }
  | { type: "link"; href: string; label: string };

export interface BoxData {
  tone: Tone; // original `c`
  label: [string, string]; // original `l`: door label lines
  tag: string; // original `t`: tag on the right door
  kicker: string; // original `k`
  heading: HeadingPart[]; // original `h`
  body: Block[]; // original `b`
}

/** Original `S` array. Order matters (index = box number). */
export const BOXES: BoxData[] = [
  {
    tone: "o",
    label: ["PORT", "FOLIO"],
    tag: "DEBBIE",
    kicker: "01 / HELLO",
    heading: ["Hi, I’m ", { em: "Debbie." }],
    body: [
      {
        type: "p",
        text: "A vibe builder with a curious mind, building playful digital experiences. Every box in the pile holds a piece of my work.",
      },
    ],
  },
  {
    tone: "w",
    label: ["THE", "WORK"],
    tag: "02",
    kicker: "02 / SELECTED WORK",
    heading: ["The ", { em: "work." }],
    body: [
      {
        type: "list",
        items: [
          { title: "Zenwood Keyboard", text: "A calm, tactile keyboard concept." },
          {
            title: "Retro Portfolio Machine",
            text: "A portfolio you play like an arcade.",
          },
          {
            title: "Portfolio Console",
            text: "A pocket console for showing projects.",
          },
        ],
      },
    ],
  },
  {
    tone: "o",
    label: ["ABOUT", "ME"],
    tag: "03",
    kicker: "03 / ABOUT ME",
    heading: ["A little ", { em: "about" }, " me."],
    body: [
      {
        type: "p",
        text: "I design with AI as a creative partner: Figma, Claude and a lot of heart. 50 apps built and trusted by 30 brands along the way.",
      },
    ],
  },
  {
    tone: "w",
    label: ["PRO", "CESS"],
    tag: "04",
    kicker: "04 / PROCESS",
    heading: ["How I ", { em: "build." }],
    body: [
      {
        type: "list",
        items: [
          { title: "01 Talk", text: "We chat about the idea." },
          { title: "02 Sketch", text: "Quick drafts to react to." },
          { title: "03 Build & launch", text: "Ship it, then polish." },
        ],
      },
    ],
  },
  {
    tone: "o",
    label: ["TOOL", "KIT"],
    tag: "05",
    kicker: "05 / TOOLKIT",
    heading: ["What’s in the ", { em: "box." }],
    body: [
      {
        type: "chips",
        items: ["Figma", "Claude", "React", "CSS", "Motion", "Prototyping"],
      },
    ],
  },
  {
    tone: "o",
    label: ["WHAT", "I DO"],
    tag: "06",
    kicker: "06 / WHAT I DO",
    heading: ["What I ", { em: "do." }],
    body: [
      {
        type: "chips",
        items: [
          "Interaction design",
          "Motion design",
          "Prototyping",
          "UI / UX design",
        ],
      },
    ],
  },
  {
    tone: "w",
    label: ["SAY", "HELLO"],
    tag: "07",
    kicker: "07 / SAY HELLO",
    heading: ["Got an ", { em: "idea?" }],
    body: [
      { type: "p", text: "Tell me what you’re dreaming up. I reply fast." },
      {
        type: "link",
        href: "mailto:hello@debbie.example",
        label: "hello@debbie.example ↗",
      },
    ],
  },
];

/**
 * Original `P` array: pile layout per box.
 * [xFraction, yFraction, rotateX(deg), rotateY(deg), rotateZ(deg)]
 * x and y are fractions of the stage width and height.
 */
export type PileEntry = readonly [number, number, number, number, number];

export const PILE: readonly PileEntry[] = [
  [0.48, 0.66, -14, -24, 6],
  [0.13, 0.86, -16, 28, 16],
  [0.36, 0.9, -12, -20, -10],
  [0.6, 0.88, -14, 24, 12],
  [0.86, 0.86, -16, -30, -14],
  [0.25, 0.68, -14, 30, -12],
  [0.73, 0.68, -14, -26, 16],
];

/** Original `bl`: the five blob colours printed on every box's top face. */
export const BLOB_COLORS: readonly string[] = [
  "#ff8fc4",
  "#8fd3ff",
  "#ffd23f",
  "#9be8c0",
  "#c9a9ff",
];

/** Original nav buttons (`data-go`): Work, About, Process, Contact. */
export const NAV: readonly { label: string; go: number }[] = [
  { label: "Work", go: 1 },
  { label: "About", go: 2 },
  { label: "Process", go: 3 },
  { label: "Contact", go: 6 },
];
