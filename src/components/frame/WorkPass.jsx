"use client";

import Image from "next/image";
import { useState } from "react";
import "./work-pass.css";

// The other side of each pass has one detail from the corresponding story.
const notes = {
  "Ode with Anthropic": {
    cord: "#ef7746",
    text: "How do you bring Claude into the tools a team already uses? That’s what I’m working on.",
    sketch:
      "M11 43 15 13 52 11 55 41Z M11 43 5 52 60 50 55 41 M32 19 35 26 43 28 35 31 32 38 29 31 22 29 29 26Z",
  },
  NextPay: {
    cord: "#5470ff",
    text: "I had five questions for my class paper. My sixth was “Are you guys looking for interns?”",
    sketch:
      "M19 46C1 40 1 12 29 9C64 6 68 43 36 47L15 57Z M25 23C24 13 45 15 37 25Q31 28 32 32 M32 38v.6",
  },
  Swarm: {
    cord: "#8268e8",
    text: "I mapped 2,711 rules across seven frameworks so teams could reuse the same evidence.",
    sketch:
      "M17 18 44 43M45 19 19 43M52 22 51 42M12 23 14 41 M12 6a8 8 0 1 0 1 0M52 6a8 8 0 1 0 1 0M15 42a8 8 0 1 0 1 0M51 42a8 8 0 1 0 1 0",
  },
  Bytespace: {
    cord: "#c88120",
    text: "Eight changes to Bot0 in under a month. I worked on its memory, workflows and connections to other apps.",
    sketch:
      "M31 18 30 12M30 4a4 4 0 1 0 1 0M9 21 54 17 56 51 10 54Z M22 30v5M42 29v5M26 41Q32 47 39 40M4 32v10M59 30v10",
  },
  "Sip & Scale": {
    cord: "#bd6543",
    text: "I built our site and internal tools for a community of over 1,000 builders in more than 20 cities.",
    sketch:
      "M8 24Q9 62 29 55Q46 55 47 23Z M48 28Q69 24 57 39L45 44M17 16C23 10 12 10 19 4M28 16C34 9 22 10 30 4M39 16C44 9 34 10 41 4",
  },
  "Ateneo MISA": {
    cord: "#139fa9",
    text: "We got event check-ins down to a single click. That made them 75% faster for our 550-member org.",
    sketch:
      "M42 14 50 6 59 15 19 54 5 58 10 44Z M10 44 20 54M42 14 51 23M13 56Q33 60 56 53",
  },
};

const loop =
  "M251 194C455 139 532 44 405 35C236 24 21 34 44 87C69 143 225 82 251 194";

export default function WorkPass({ item, heroLogo, index }) {
  const [flipped, setFlipped] = useState(false);
  const note = notes[item.title];
  const story = note?.text || item.line;

  return (
    <div className="work-pass" style={{ "--cord": note?.cord || "var(--c)" }}>
      <svg
        className="wp-loop"
        viewBox="0 0 525 262"
        aria-hidden="true"
        fill="none"
      >
        <path d={loop} stroke="var(--cord)" strokeWidth="53" />
        <path d={loop} stroke="#fff9" strokeWidth="2" strokeDasharray="4 10" />
      </svg>
      <button
        type="button"
        className="wp-flip"
        aria-label={
          flipped ? "Show my work ID" : "Flip my work ID to read the note"
        }
        onClick={() => setFlipped((value) => !value)}
        data-flipped={flipped}
      >
        <span className="wp-card" aria-hidden="true">
          <span className="wp-side">
            <i className="wp-clip" />
            <span className="wp-company">
              <Image
                src={heroLogo.logo}
                alt=""
                width={heroLogo.wide ? 192 : 96}
                height={96}
                style={{ background: heroLogo.bg }}
                className={heroLogo.wide ? "wp-wide" : undefined}
              />
              {item.title}
            </span>
            <span className="wp-id">
              <Image
                src="/images/about/image (3).webp"
                width={470}
                height={628}
                alt=""
                loading="eager"
              />
              <span>
                <b>
                  Alexi
                  <br />
                  Cañamo
                </b>
                <small>{item.meta}</small>
              </span>
            </span>
            <span className="wp-sign">
              <span>Alexi</span>
              {item.when === "Now" ? "My current role" : item.when}
            </span>
            <span className="wp-strip">
              <i />
              Work / {String(index + 1).padStart(2, "0")}
            </span>
          </span>
          <span className="wp-side wp-back">
            <i className="wp-clip" />
            <span className="wp-note">{story}</span>
            {note && (
              <svg
                aria-hidden="true"
                viewBox="0 0 64 64"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={note.sketch} />
              </svg>
            )}
            <span className="wp-strip">{item.title}</span>
          </span>
        </span>
        <span className="wp-cue" aria-hidden="true">
          {flipped ? "flip back" : "flip me!"}
          <svg
            aria-hidden="true"
            viewBox="0 0 82 42"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              pathLength="1"
              d="M2 26C19 39 47 33 42 21C38 10 28 31 48 32Q68 33 79 4L66 12M79 4 79 18"
            />
          </svg>
        </span>
      </button>
      <output className="sr-only">{flipped ? story : ""}</output>
    </div>
  );
}
