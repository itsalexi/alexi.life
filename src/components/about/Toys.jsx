import Image from "next/image";
import { useRef, useState } from "react";
import { IMG } from "./content";

// Age 7: the Visual Basic form. Three radio buttons, one picture.
function VBToy() {
  const pics = [IMG.meFace, IMG.baby, IMG.castle];
  const [k, setK] = useState(0);
  return (
    <div className="toy vb">
      <div className="vb-bar">
        <span>Form1</span>
        <span className="vb-x" aria-hidden="true">
          <i>_</i>
          <i>□</i>
          <i>×</i>
        </span>
      </div>
      <div className="vb-body">
        <div className="vb-pic">
          {pics.map((pic, j) => (
            <Image
              key={pic.src}
              src={pic.src}
              alt=""
              width={pic.w}
              height={pic.h}
              sizes="240px"
              className={j === k ? "on" : undefined}
            />
          ))}
        </div>
        <fieldset className="vb-opts">
          <legend>Frame1</legend>
          {["Option1", "Option2", "Option3"].map((label, j) => (
            <label key={label}>
              <input
                type="radio"
                name="vb"
                checked={j === k}
                onChange={() => setK(j)}
              />
              {label}
            </label>
          ))}
        </fieldset>
      </div>
    </div>
  );
}

// IcyFox: a browser copied seven times over.
const ICY_NOTES = [
  "a homepage, mostly",
  "it has tabs now",
  "tabs that close!",
  "bookmarks",
  "a logo, finally",
  "faster, I think",
  "basically Firefox. basically.",
];
function IcyToy() {
  const [v, setV] = useState(7);
  return (
    <div className="toy icy">
      <div className="icy-tabs">
        {[1, 2, 3, 4, 5, 6, 7].map((n) => (
          <button
            key={n}
            type="button"
            className={n === v ? "on" : undefined}
            onClick={() => setV(n)}
            aria-pressed={n === v}
          >
            v{n}
          </button>
        ))}
      </div>
      <div className="icy-url">
        <span aria-hidden="true">←</span>
        <span aria-hidden="true">→</span>
        <span className="icy-addr">icyfox://home</span>
      </div>
      <div className="icy-page" style={{ "--v": v }}>
        <p className="icy-logo" key={v}>
          IcyFox
        </p>
        <p className="icy-ver">version {v} of 7</p>
        <p className="icy-note">{ICY_NOTES[v - 1]}</p>
      </div>
    </div>
  );
}

// 2020: the Odin Project sketchpad, a "hi" already on it.
const HI = [
  "................",
  "................",
  "................",
  "...#.......#....",
  "...#............",
  "...#.......#....",
  "...###.....#....",
  "...#..#....#....",
  "...#..#....#....",
  "...#..#....#....",
  "................",
  "................",
  "................",
  "................",
  "................",
  "................",
]
  .join("")
  .split("")
  .map((c) => (c === "#" ? 3 : 0));
function SketchToy() {
  const grid = useRef(null);
  const down = useRef(false);
  const [cells, setCells] = useState(HI);
  const paint = (e) => {
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const i = el?.dataset?.i;
    if (i == null || !grid.current?.contains(el)) return;
    setCells((c) => {
      if (c[i] >= 3) return c;
      const next = c.slice();
      next[i] += 1;
      return next;
    });
  };
  return (
    <div className="toy sk">
      <div
        ref={grid}
        className="sk-grid"
        data-nopan
        onPointerDown={(e) => {
          down.current = true;
          e.currentTarget.setPointerCapture?.(e.pointerId);
          paint(e);
        }}
        onPointerMove={(e) => down.current && paint(e)}
        onLostPointerCapture={() => {
          down.current = false;
        }}
        role="img"
        aria-label="A sketchpad you can draw on"
      >
        {cells.map((c, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: a fixed grid, cells never move
          <i key={i} data-i={i} data-c={c} />
        ))}
      </div>
      <div className="sk-bar">
        <span>16 × 16</span>
        <button type="button" onClick={() => setCells(new Array(256).fill(0))}>
          Clear
        </button>
      </div>
    </div>
  );
}

// Wix days: a page about games and toys, in full 2010s glory.
function WixToy() {
  const [hits, setHits] = useState(1337);
  return (
    <div className="toy wix">
      <div className="wix-top">
        <span>★ ALEXI’S GAMES &amp; TOYS ★</span>
      </div>
      <div className="wix-marq" aria-hidden="true">
        <span>
          welcome to my website!!! &nbsp; new: lego reviews &nbsp; coming soon:
          more games &nbsp; sign my guestbook &nbsp; welcome to my website!!!
          &nbsp; new: lego reviews &nbsp;
        </span>
      </div>
      <div className="wix-body">
        <ul>
          <li>My favorite games</li>
          <li>Toys I want</li>
          <li>Cheat codes (real)</li>
        </ul>
        <div className="wix-side">
          <p className="wix-uc">UNDER CONSTRUCTION</p>
          <button type="button" onClick={() => setHits((h) => h + 1)}>
            visitors: <b>{String(hits).padStart(6, "0")}</b>
          </button>
        </div>
      </div>
    </div>
  );
}

// The QPI what-if: tap a grade to cycle it, watch the QPI move.
const GRADES = [
  ["A", 4],
  ["B+", 3.5],
  ["B", 3],
  ["C+", 2.5],
  ["C", 2],
  ["D", 1],
  ["F", 0],
];
const COURSES = [
  ["Data Structures", 3],
  ["Calculus", 3],
  ["Theology", 3],
  ["PE", 2],
];
const vibe = (q) =>
  q >= 3.87
    ? "summa vibes"
    : q >= 3.5
      ? "magna vibes"
      : q >= 3.2
        ? "cum laude vibes"
        : q >= 2.5
          ? "you’re fine"
          : "it’s okay, finals exist";
export function QPIToy() {
  const [g, setG] = useState([1, 0, 2, 0]);
  const units = COURSES.reduce((t, c) => t + c[1], 0);
  const qpi =
    COURSES.reduce((t, c, i) => t + c[1] * GRADES[g[i]][1], 0) / units;
  return (
    <div className="toy qpi">
      <div className="qpi-list">
        {COURSES.map(([name, u], i) => (
          <div key={name} className="qpi-row">
            <span>
              {name}
              <small>{u} units</small>
            </span>
            <button
              type="button"
              onClick={() =>
                setG((cur) =>
                  cur.map((x, j) => (j === i ? (x + 1) % GRADES.length : x)),
                )
              }
              aria-label={`${name}: ${GRADES[g[i]][0]}, tap to change`}
              data-g={GRADES[g[i]][0]}
            >
              {GRADES[g[i]][0]}
            </button>
          </div>
        ))}
      </div>
      <div className="qpi-out" aria-live="polite">
        <small>Your QPI</small>
        <b key={qpi.toFixed(2)}>{qpi.toFixed(2)}</b>
        <span>{vibe(qpi)}</span>
      </div>
    </div>
  );
}

// A quick, untimed game inside the old computer. The illuminated key
// moves after each hit, with no time pressure.
function PixelGame() {
  const [slot, setSlot] = useState(4);
  const [score, setScore] = useState(0);
  const [miss, setMiss] = useState(-1);
  const playing = score < 7;
  function hit(i) {
    if (i !== slot) {
      setMiss(i);
      return;
    }
    setMiss(-1);
    setScore(score + 1);
    setSlot((slot + 1 + Math.floor(Math.random() * 8)) % 9);
  }
  return (
    <div className="crt-game">
      <div>
        <b>
          Pixel
          <br />
          Pop<span>!</span>
        </b>
        <output aria-live="polite">
          {playing ? "Find the heart" : "You got ’em!"}
        </output>
        <strong>{score} / 7</strong>
      </div>
      {playing ? (
        <div className="crt-pad">
          {Array.from("123456789", (digit, i) => (
            <button
              key={digit}
              type="button"
              aria-label={
                slot === i ? "Catch the heart" : `Empty square ${digit}`
              }
              className={
                slot === i ? "crt-game-hit" : miss === i ? "crt-miss" : ""
              }
              onClick={() => hit(i)}
            >
              {slot === i ? (
                <svg viewBox="0 0 11 10" aria-hidden="true">
                  <path
                    fill="#ff5788"
                    d="M1 0h3v1H1zM7 0h3v1H7zM0 1h5v1h1V1h5v4h-1v1H9v1H8v1H7v1H6v1H5V9H4V8H3V7H2V6H1V5H0Z"
                  />
                  <path fill="white" d="M2 2h2v1H3v1H2Z" />
                </svg>
              ) : (
                digit
              )}
            </button>
          ))}
        </div>
      ) : (
        <button type="button" className="crt-again" onClick={() => setScore(0)}>
          Play again
        </button>
      )}
    </div>
  );
}

// The programs stay mounted when switching windows, including the drawing.
const programs = [
  ["Form1", VBToy, "the three buttons that got me into code"],
  ["Wix", WixToy, "I made sites for games and toys I liked."],
  ["IcyFox", IcyToy, "My Firefox copy. I made seven versions."],
  ["Draw", SketchToy, "I built a sketchpad with The Odin Project in 2020."],
  ["Play", PixelGame, "A little game for you. Catch seven hearts!"],
];

export function Computer() {
  const [app, open] = useState(0);
  return (
    <div className="crt">
      <div className="crt-glass">
        <div className="crt-display">
          {programs.map(([title, App], i) => (
            <div key={title} className="crt-window" hidden={app !== i}>
              <App />
            </div>
          ))}
          <div className="crt-taskbar">
            {programs.map(([title], i) => (
              <button
                key={title}
                type="button"
                aria-pressed={i === app}
                onClick={() => open(i)}
              >
                <i aria-hidden="true" />
                {title}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="crt-bottom">
        <strong>
          alexi<span>OS</span>
        </strong>
        <i />
        <b />
        <em />
      </div>
      <div className="crt-base" />
      <div className="crt-keys" aria-hidden="true">
        <b />
        <b />
        <b />
        <b />
      </div>
      <p className="crt-status" key={app} aria-live="polite">
        {programs[app][2]}
      </p>
    </div>
  );
}
