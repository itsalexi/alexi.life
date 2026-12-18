// World coordinates are CSS pixels at 100% zoom. Phone layouts stack vertically.
const A = "/images/about";
const L = "/images/about/life";
const H = "/images/hackathons";
const T = "/images/projects";

export const IMG = {
  baby: { src: `${A}/baby.webp`, w: 478, h: 666 },
  qpiTalk: { src: `${A}/image (1).webp`, w: 2141, h: 1019 },
  sponsors: { src: `${A}/image (2).webp`, w: 588, h: 616 },
  meFace: { src: `${A}/image (3).webp`, w: 470, h: 628 },
  dinner4: { src: `${A}/image (4).webp`, w: 1760, h: 1320 },
  karts: { src: `${A}/image (5).webp`, w: 536, h: 383 },
  formal: { src: `${A}/image (6).webp`, w: 1998, h: 1344 },
  lanyards: { src: `${A}/image (7).webp`, w: 945, h: 1144 },
  street: { src: `${A}/image (8).webp`, w: 1552, h: 935 },
  outreach: { src: `${A}/image (9).webp`, w: 1065, h: 799 },
  mountain: { src: `${A}/image (10).webp`, w: 1572, h: 2097 },
  podium: { src: `${A}/image (11).webp`, w: 1464, h: 976 },
  sose: { src: `${A}/image (12).webp`, w: 1464, h: 976 },
  shibuya: { src: `${L}/shibuya.webp`, w: 1350, h: 1800 },
  castle: { src: `${L}/tokyo-castle.webp`, w: 1350, h: 1800 },
  bench: { src: `${L}/tokyo-bench.webp`, w: 1350, h: 1800 },
  cooking: { src: `${L}/cooking.webp`, w: 844, h: 1125 },
  concert: { src: `${L}/concert.webp`, w: 1179, h: 1711 },
  balcony: { src: `${L}/balcony-night.webp`, w: 1800, h: 1198 },
  bar: { src: `${L}/bar-selfie.webp`, w: 1125, h: 1500 },
  chinatown: { src: `${L}/chinatown.webp`, w: 1350, h: 1800 },
  mall: { src: `${L}/mall-group.webp`, w: 844, h: 1500 },
  lunch: { src: `${L}/lunch-overhead.webp`, w: 1350, h: 1800 },
  ballroom: { src: `${L}/ballroom.webp`, w: 1350, h: 1800 },
  egov: { src: `${L}/egovph-medals.webp`, w: 1800, h: 1200 },
  naga: { src: `${L}/salbar-naga.webp`, w: 1350, h: 1800 },
  stairs: { src: `${L}/stairs-team.webp`, w: 1800, h: 1200 },
  me: { src: "/images/home/me-matcha.jpg", w: 389, h: 520 },
  yard: { src: `${H}/yardshtick.webp`, w: 1280, h: 1707 },
  hakot: { src: `${H}/hakot.jpeg`, w: 960, h: 1280 },
  crystal: { src: `${H}/crystal.webp`, w: 1280, h: 720 },
  audience: { src: `${T}/null-1762345057886.webp`, w: 1440, h: 1080 },
  stage: { src: `${T}/null-1762345061906.webp`, w: 1440, h: 1080 },
  slides: { src: `${T}/null-1762345062040.webp`, w: 1440, h: 1080 },
  talk: { src: `${T}/null-1762345062233.webp`, w: 1440, h: 1080 },
};

const logos = [
  {
    name: "Ode with Anthropic",
    when: "Now",
    src: "/images/logos/ode.png",
    bg: "#faf9f7",
    href: "/work/ode",
    role: "AI engineering intern",
    color: "#ef7746",
    story: "I help teams use Claude in the tools they already work in.",
  },
  {
    name: "NextPay",
    when: "2025 – 26",
    role: "Software engineer intern",
    color: "#5470ff",
    story:
      "I was shipping code at NextPay while taking 14 units of math. The code was going better than the math.",
    src: "/images/logos/nextpay.webp",
    bg: "#5470ff",
    href: "/work/nextpay",
  },
  {
    name: "Swarm",
    role: "Software engineer intern",
    color: "#8268e8",
    story:
      "I mapped where 2,711 compliance requirements overlap so teams could reuse their evidence.",
    when: "2026",
    src: "/images/logos/swarm.webp",
    bg: "#0b0b18",
    href: "/work/swarm",
  },
  {
    name: "Bytespace",
    role: "Product engineer",
    color: "#c88120",
    story:
      "I worked on how Bot0 remembers things, connects to other apps and runs workflows.",
    when: "2026",
    src: "/images/logos/bytespace.webp",
    bg: "#f1ead9",
    href: "/work/bytespace",
  },
];
export const SECTIONS = [
  {
    id: "hello",
    x: 0,
    y: 350,
    w: 1300,
    h: 920,
    bare: true,
    chapter: "Hello",
    say: "hey! i’ll build this as we go",
    anchor: { x: 1340, y: 460 },
  },

  {
    id: "origins",
    x: 1540,
    y: 100,
    w: 1300,
    h: 800,
    phoneH: 919,
    chapter: "Origins",
    label: "Origins",
    color: "#ffd34d",
    ink: "#241b05",
    say: "try the buttons in Form1",
  },
  {
    id: "ateneo",
    x: 3110,
    y: 340,
    w: 1300,
    h: 800,
    phoneH: 998,
    chapter: "Ateneo",
    label: "Ateneo",
    color: "#0d99ff",
    ink: "#fff",
    say: "change a grade and watch the QPI",
  },
  {
    id: "work",
    x: 4730,
    y: 130,
    w: 1300,
    h: 800,
    phoneH: 1060,
    chapter: "Work",
    label: "Work",
    color: "#5470ff",
    ink: "#fff",
    say: "switch my pass",
    logos,
  },
  {
    id: "weekends",
    x: 4680,
    y: 1350,
    w: 1300,
    h: 800,
    phoneH: 951,
    chapter: "Weekends",
    label: "Weekends",
    color: "#ff4f8b",
    ink: "#fff",
    say: "we actually won this one",
    counters: true,
  },
  {
    id: "off",
    x: 3070,
    y: 1590,
    w: 1320,
    h: 840,
    phoneH: 1180,
    chapter: "Life lately",
    label: "Life lately",
    color: "#9ee0b5",
    ink: "#143524",
    say: "take a photo",
  },
  {
    id: "beliefs",
    x: 1530,
    y: 1330,
    w: 1300,
    h: 800,
    phoneH: 970,
    chapter: "My note",
    label: "A note to myself",
    color: "#9747ff",
    ink: "#fff",
    say: "my first talk",
  },
  {
    id: "end",
    x: 0,
    y: 1610,
    w: 1300,
    h: 780,
    phoneH: 763,
    chapter: "Say hi",
    label: "Say hi",
    color: "#5470ff",
    ink: "#fff",
    say: "send me a link!",
  },
];

export const TOUR = SECTIONS.map((s) => s.id);

// the short bio, for event organizers and anyone introducing Alexi (copied from the end card)
export const BIO =
  "Alexi Cañamo is a product and AI engineer based in Manila. He studies computer science at Ateneo de Manila University as a DOST Merit Scholar and works at Ode with Anthropic as an AI engineering intern. He previously worked at NextPay, Swarm and Bytespace. His projects include the Ateneo QPI Calculator, Hati and Snowsy.";

export const WORLD = { w: 6100, h: 2510 };

// Each chapter connects to the next with one stroke.
export function pathSegments(stacked = false, sections = SECTIONS) {
  if (stacked)
    return sections.slice(0, -1).map((s, i) => {
      const x = s.x + s.w / 2;
      return `M${x} ${s.y + s.h} L${x} ${sections[i + 1].y}`;
    });
  // Leave the art and text clear. Route the paths edge to edge across the gaps.
  return sections.slice(1).map((b, i) => {
    const a = sections[i];
    const dx = b.x - a.x,
      dy = b.y - a.y;
    if (Math.abs(dx) > Math.abs(dy)) {
      const x1 = a.x + (dx > 0 ? a.w : 0);
      const x2 = b.x + (dx > 0 ? 0 : b.w);
      const y1 = a.y + a.h * 0.5,
        y2 = b.y + b.h * 0.5,
        bend = (x1 + x2) / 2;
      return `M${x1} ${y1} C${bend} ${y1},${bend} ${y2},${x2} ${y2}`;
    }
    const x1 = a.x + a.w / 2,
      x2 = b.x + b.w / 2;
    const y1 = a.y + a.h,
      y2 = b.y,
      bend = (y1 + y2) / 2;
    return `M${x1} ${y1} C${x1} ${bend},${x2} ${bend},${x2} ${y2}`;
  });
}
