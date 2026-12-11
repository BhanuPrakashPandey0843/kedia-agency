/**
 * Content for Archana Kedia's seven boxes. Keep copy short: each box has a fixed-size panel.
 */

export type Tone = "o" | "w"; // o = orange box, w = off-white box

/** Heading text: plain string, or { em } for the italic serif highlighted word(s). */
export type HeadingPart = string | { em: string };

type LinkItem = { href: string; label: string };

/** Optional portrait shown beside a paragraph (used by the Hello box). */
export type Photo = { src: string; alt: string; width: number; height: number };

export type Block =
  | { type: "p"; text: string; photo?: Photo }
  | { type: "list"; items: { title: string; text: string }[]; dense?: boolean }
  | { type: "chips"; items: string[] }
  | { type: "links"; items: LinkItem[] };

export interface BoxData {
  tone: Tone;
  label: [string, string]; // door label lines
  tag: string; // tag on the right door
  kicker: string;
  heading: HeadingPart[];
  body: Block[];
}

export const EMAIL = "archanakedia33@gmail.com";

const ig = (handle: string, label: string): LinkItem => ({
  href: `https://www.instagram.com/${handle}`,
  label,
});

/** Order matters (index = box number). */
export const BOXES: BoxData[] = [
  {
    tone: "o",
    label: ["PORT", "FOLIO"],
    tag: "ARCHANA",
    kicker: "01 / HELLO",
    heading: ["Hi, I’m ", { em: "Archana." }],
    body: [
      {
        type: "p",
        text: "A social media manager turning creative ideas into meaningful digital experiences through strategy, content and brand management.",
        photo: {
          src: "/images/DSC04077.JPG.jpeg",
          alt: "Portrait of Archana Kedia",
          width: 896,
          height: 1344,
        },
      },
    ],
  },
  {
    tone: "w",
    label: ["THE", "BRANDS"],
    tag: "02",
    kicker: "02 / BRANDS I’VE WORKED WITH",
    heading: ["The ", { em: "brands." }],
    body: [
      {
        type: "links",
        items: [
          ig("mittalgoldandsilver", "Mittal Gold & Silver"),
          ig("vitarich.india", "Vitarich India"),
          ig("ouro.jewels", "Ouro Jewels"),
          ig("anandi.jewellers", "Anandi Jewellers"),
          ig("nirmalagroup", "Nirmala Group"),
          ig("grameva.ltd", "Grameva"),
          ig("balaji.educare", "Balaji Educare"),
          ig("actuatorseducational", "Actuators Educational"),
          ig("aspiredigitalmedia", "Aspire Digital Media"),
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
      { type: "p", text: "I pair creativity with strategy to build brands online." },
      {
        type: "chips",
        items: [
          "Social media management",
          "Content strategy",
          "Creative development",
          "Analytics & reporting",
          "Team coordination",
          "Digital advertising",
        ],
      },
    ],
  },
  {
    tone: "w",
    label: ["MY", "ROLES"],
    tag: "04",
    kicker: "04 / EXPERIENCE",
    heading: ["Where I’ve ", { em: "worked." }],
    body: [
      {
        type: "list",
        dense: true,
        items: [
          {
            title: "Aspire Digital Media, Feb–Jun 2026",
            text: "Digital Marketing Intern. 7–8 client brands: content calendars, creatives, shoots and reporting.",
          },
          {
            title: "Actuators Educational Institute, May 2024–Jan 2025",
            text: "Social Media Intern & Manager. Content planning and lead-generation ads.",
          },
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
        items: ["Canva", "Meta Ads Manager", "Google Ads", "Google Analytics", "SEMrush", "Buffer", "Hootsuite", "Mailchimp"],
      },
      {
        type: "p",
        text: "Certified by IIDE, Google, HubSpot and FCB Kinnect.",
      },
    ],
  },
  {
    tone: "o",
    label: ["PRO", "JECTS"],
    tag: "06",
    kicker: "06 / ACADEMIC PROJECTS",
    heading: ["Selected ", { em: "projects." }],
    body: [
      {
        type: "list",
        items: [
          { title: "MAC Cosmetics", text: "Social strategy and Meta campaign planning." },
          { title: "SUGAR Cosmetics", text: "SEO, keyword research and Google Ads strategy." },
          { title: "House of Chikankari", text: "Capstone: content, Meta Ads and Mailchimp drip emails." },
        ],
      },
    ],
  },
  {
    tone: "w",
    label: ["SAY", "HELLO"],
    tag: "07",
    kicker: "07 / SAY HELLO",
    heading: ["Let’s ", { em: "talk." }],
    body: [
      {
        type: "p",
        text: "Open to full-time roles, freelance projects and collaborations. Kolkata, open to relocation.",
      },
      {
        type: "links",
        items: [
          { href: `mailto:${EMAIL}`, label: EMAIL },
          { href: "tel:+918910885581", label: "+91 89108 85581" },
          ig("socializzen", "@socializzen"),
        ],
      },
    ],
  },
];

/** Pile layout per box: [xFraction, yFraction, rotateX, rotateY, rotateZ]. */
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

/** The five blob colours printed on every box's top face. */
export const BLOB_COLORS: readonly string[] = ["#ff8fc4", "#8fd3ff", "#ffd23f", "#9be8c0", "#c9a9ff"];

export const NAV: readonly { label: string; go: number }[] = [
  { label: "Brands", go: 1 },
  { label: "About", go: 2 },
  { label: "Experience", go: 3 },
  { label: "Contact", go: 6 },
];
