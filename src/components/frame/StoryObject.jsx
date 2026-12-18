"use client";

import Image from "next/image";
import { useState } from "react";
import Sticker from "./Sticker";
import "./stickers.css";
import "./objects.css";

function Print({ src, alt }) {
  return (
    <button
      className="fo-print"
      type="button"
      data-zoom
      aria-label={`Enlarge ${alt}`}
    >
      <Image
        key={src}
        src={src}
        alt={alt}
        fill
        loading="eager"
        sizes="(max-width: 620px) 86vw, 480px"
      />
    </button>
  );
}

function Cue({ children }) {
  return (
    <span className="fo-cue" aria-hidden="true">
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 94 43"
        fill="none"
        strokeWidth="2.6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          pathLength="1"
          d="M3 29C28 46 60 21 46 14S29 39 62 29Q75 26 89 5L73 12M89 5 88 22"
        />
      </svg>
    </span>
  );
}

function Computer({ hero, item, points, sticker }) {
  const [screen, setScreen] = useState(0);
  const notes = [item.note, ...(points || [])].filter(Boolean);
  if (!notes.length) notes.push(item.line);
  const cycle = () => setScreen((screen + 1) % (notes.length + 1));
  const back = screen === notes.length;
  return (
    <div className="fo-computer">
      <div className="fo-monitor">
        <div className="fo-bezel">
          <div className="fo-display">
            <div hidden={screen !== 0}>
              <Print src={hero} alt={item.title} />
            </div>
            <output>
              {screen > 0 && (
                <span className="fo-console" key={screen}>
                  <small>
                    {item.title} / {screen} of {notes.length}
                  </small>
                  <span>
                    {notes[screen - 1]}
                    <i />
                  </span>
                </span>
              )}
            </output>
          </div>
        </div>
        <div className="fo-panel">
          <b>alexiOS</b>
          <i />
          <button
            type="button"
            onClick={cycle}
            aria-label={back ? "Return to preview" : "Show next project note"}
          >
            <span />
          </button>
        </div>
        <Sticker name={sticker} />
      </div>
      <div className="fo-stand" />
      <button
        type="button"
        className="fo-board"
        onClick={cycle}
        aria-label={back ? "Return to project image" : "Show project notes"}
      >
        <span />
        <span />
        <span />
        <span />
      </button>
      <Cue>
        {back ? "back to preview" : screen ? "keep going!" : "tap the keys"}
      </Cue>
    </div>
  );
}

function Ticket({ hero, item, size }) {
  const [stamped, setStamped] = useState(false);
  return (
    <div className={`fo-ticket${size && size.h > size.w ? " upright" : ""}`}>
      <div className="fo-stock">
        <div className="fo-event">
          <b>{item.meta}</b>
          <span>✦ {item.when}</span>
        </div>
        <Print src={hero} alt={item.title} />
        <span className="fo-ticket-title">{item.title}</span>
        <Sticker name="cup" />
        <button
          className="fo-stub"
          type="button"
          onClick={() => setStamped(!stamped)}
          aria-pressed={stamped}
          aria-label={`Stamp ${item.res} on ticket`}
        >
          <strong>{item.res}</strong>
          <i />
          {stamped && <span className="fo-imprint">★ {item.res} ★</span>}
          <Cue>{stamped ? "clear stamp" : "stamp here!"}</Cue>
        </button>
      </div>
      {stamped && (
        <span className="fo-burst" aria-hidden="true">
          {Array.from({ length: 18 }, (_, i) => (
            <i
              key={String(i)}
              style={{
                "--turn": `${i * 20}deg`,
                "--distance": `${39 + (i % 4) * 5}cqw`,
              }}
            />
          ))}
        </span>
      )}
    </div>
  );
}

function Film({ hero, item, gallery, sticker }) {
  const [frame, setFrame] = useState(0);
  const shots = [hero, ...gallery.map((image) => image.src)];
  const step = (n) => setFrame((frame + n + shots.length) % shots.length);
  return (
    <div className="fo-film">
      <div className="fo-negative">
        <Print src={shots[frame]} alt={`${item.title}, photo ${frame + 1}`} />
        <Sticker name={sticker || "mic"} />
      </div>
      {shots.length > 1 && (
        <div className="fo-transport">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous photo"
          >
            ←
          </button>
          <output>
            {String(frame + 1).padStart(2, "0")} /{" "}
            {String(shots.length).padStart(2, "0")}
          </output>
          <button type="button" onClick={() => step(1)} aria-label="Next photo">
            →
          </button>
        </div>
      )}
      <p>{item.meta.replace(/^Talk · /, "")}</p>
    </div>
  );
}

function Journal({ hero, item, sticker }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="fo-journal">
      <div className="fo-page">
        <i className="fo-coils" />
        <div className="fo-ruled">
          <b>{item.when}</b>
          <span>Manila, PH</span>
          <div className="fo-leaf" data-turned={open}>
            <div className="fo-front" inert={open}>
              <Print src={hero} alt={item.title} />
              <Sticker name={sticker || "coffee"} />
            </div>
            <div className="fo-reverse" inert={!open}>
              <output>{item.quote || item.line}</output>
              <i>Alexi</i>
            </div>
          </div>
        </div>
        <button
          type="button"
          className="fo-turn"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "back to photo" : "see the back"}{" "}
          <span aria-hidden="true">↻</span>
        </button>
        <div className="fo-pencil" aria-hidden="true">
          <i />
        </div>
      </div>
    </div>
  );
}

const objects = {
  project: Computer,
  ticket: Ticket,
  film: Film,
  journal: Journal,
};
export default function StoryObject({ kind, ...props }) {
  const ObjectView = objects[kind];
  return <ObjectView {...props} />;
}
