"use client";

import { Layers, Waypoints } from "lucide-react";
import { Caveat } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import SiteHeader from "../frame/SiteHeader";
import Margins from "./Margins";
import Mark from "./Marks";
import { mountPortrait } from "./portrait";
import "../home/home.css";
import "../frame/frame.css";
import "./about.css";
import "./map.css";
import Chapter from "./Chapters";
import { AlbumButton, Souvenir, StickerBook } from "./Stickers";
import "./chapters.css";
import "./play.css";
import { mountAbout } from "./aboutCanvas";
import { IMG, pathSegments, SECTIONS, TOUR, WORLD } from "./content";

const handwriting = Caveat({
  weight: "600",
  variable: "--hand",
  subsets: ["latin"],
});

function Portrait() {
  const photo = useRef(null);
  const canvas = useRef(null);
  const [mode, setMode] = useState("photo");
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (!loaded) return;
    let dispose;
    const root = document.documentElement;
    function render() {
      dispose?.();
      dispose = mountPortrait(
        canvas.current,
        photo.current,
        mode,
        root.dataset.theme === "dark" ? "night" : "blue",
      );
    }
    render();
    const observer = new MutationObserver(render);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => {
      observer.disconnect();
      dispose?.();
    };
  }, [loaded, mode]);

  return (
    <button
      type="button"
      className="ac-self"
      onClick={() =>
        setMode({ photo: "dots", dots: "type", type: "photo" }[mode])
      }
      aria-label={`Change portrait style, now ${mode}`}
      data-cur="try clicking my face"
    >
      <span className="ac-sticker">
        <Image
          ref={photo}
          src={IMG.meFace.src}
          width={470}
          height={628}
          alt="Me, mid-sip of matcha"
          loading="eager"
          onLoad={() => setLoaded(true)}
        />
        <canvas ref={canvas} width="1410" height="1680" />
      </span>
      <span className="ac-filename">
        alexi.{mode === "type" ? "txt" : mode === "dots" ? "svg" : "png"}
      </span>
      <i />
      <i />
      <i />
      <i />
      <Mark id="hello" />
      <svg
        aria-hidden="true"
        className="ac-scribble"
        viewBox="0 0 110 110"
        strokeWidth="8"
        stroke="currentColor"
        strokeLinecap="round"
      >
        <path d="M23 51 9 22M47 55 53 8M68 69 93 40" />
      </svg>
      <span className="ac-rest" />
    </button>
  );
}

const desktopArrows = [
  "M430 228C388 223 370 168 410 164C442 160 418 226 309 206m21-11-24 10 19 17",
  "M859 221Q948 228 991 132m-28 12 30-16-2 31",
  "M420 379Q358 354 283 414m12-28-15 32 32-4",
  "M861 374Q965 358 1025 425m-1-26 5 30-28-6",
  "M406 598C373 624 415 678 439 641C452 609 373 610 313 696m3-33-7 38 33-10",
  "M886 596C977 607 916 688 1003 710m-17-23 21 24-27 7",
];
const phoneArrows = [
  "M181 157Q185 125 151 110m13-2-16 1 7 13",
  "M222 131Q226 109 246 103m-11-6 14 5-9 11",
  "M95 267Q73 253 43 264m9-12-11 13 15 4",
  "M305 257Q340 251 351 279m1-13 0 15-13-7",
  "M75 446Q8 438 26 510m-13-9 14 12 7-17",
  "M328 446Q390 446 375 530m-9-9 9 13 8-11",
];

function Trails({ phone }) {
  return (
    <svg
      className={`ac-trails ${phone ? "mobile" : "desktop"}`}
      viewBox={phone ? "0 0 400 680" : "0 0 1300 920"}
      aria-hidden="true"
    >
      {(phone ? phoneArrows : desktopArrows).map((d) => (
        <path key={d} d={d} pathLength="1" />
      ))}
    </svg>
  );
}

function Preview({ id, name, children }) {
  return (
    <button
      type="button"
      className={`ac-stop stop-${id}`}
      data-b
      data-kind="image"
      data-go={id}
      data-name={name}
      aria-label={`Explore ${name}`}
    >
      <span className="ac-art" aria-hidden="true">
        {children}
        <span className="ac-caption">{name}</span>
      </span>
    </button>
  );
}

function Snapshot({ pic }) {
  const { src, w, h } = IMG[pic];
  return (
    <Image
      src={src}
      width={w}
      height={h}
      loading="eager"
      alt=""
      draggable={false}
    />
  );
}

function Hello() {
  const work = SECTIONS.find((s) => s.id === "work");
  return (
    <div className={`ac-map ${handwriting.className}`}>
      <Trails />
      <Trails phone />
      <Portrait />
      <h1
        aria-label="Hey, I’m Alexi!"
        data-b
        data-kind="text"
        data-name="Hello"
      >
        hey, i’m alexi!
      </h1>
      <p className="ac-intro" data-b data-kind="group" data-name="About me">
        I’m 19. I study CS at Ateneo and build
        <br /> AI products at <Link href="/work/ode">Ode with Anthropic</Link>.
      </p>
      <Preview id="origins" name="how it started">
        <span className="ac-computer">
          <span className="ac-window">
            Form1 <b>_</b>
            <b>□</b>
            <b>×</b>
          </span>
          <span className="ac-screen">
            <span className="ac-switch">
              <Snapshot pic="baby" />
              <Snapshot pic="meFace" />
              <Snapshot pic="castle" />
            </span>
            <span>
              <i />
              Option1
              <i />
              Option2
              <i />
              Option3
            </span>
          </span>
        </span>
      </Preview>
      <Preview id="ateneo" name="ateneo">
        <span className="ac-campus">
          <Snapshot pic="lanyards" />
        </span>
        <Mark id="ateneo" />
      </Preview>
      <Preview id="work" name="my internships">
        <span className="ac-apps">
          {work.logos.map((l) => (
            <span key={l.name} style={{ background: l.bg }}>
              <Image
                src={l.src}
                alt=""
                width={120}
                height={120}
                draggable={false}
              />
            </span>
          ))}
        </span>
      </Preview>
      <Preview id="weekends" name="hackathons">
        <span className="ac-medals">
          <Snapshot pic="egov" />
          <Mark id="weekends" />
        </span>
      </Preview>
      <Preview id="beliefs" name="a note to myself">
        <span className="ac-note">
          you can just
          <br />
          do things.
          <svg viewBox="0 0 200 21" aria-hidden="true">
            <path
              d="M8 12Q74-2 187 7Q80 10 43 17"
              stroke="#ea5377"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </span>
      </Preview>
      <Preview id="off" name="life lately">
        <span className="ac-film">
          <span>
            {["shibuya", "cooking", "bench", "karts", "concert", "balcony"].map(
              (pic) => (
                <Snapshot key={pic} pic={pic} />
              ),
            )}
          </span>
        </span>
      </Preview>
    </div>
  );
}

function Section({ s, i }) {
  return (
    <section
      className={`ac-sec ${s.bare ? "bare" : "ac-chapter"} ${handwriting.variable}`}
      data-sec={s.id}
      data-state="ghost"
      aria-label={s.chapter}
      style={{
        left: s.x,
        top: s.y,
        width: s.w,
        height: s.h,
        "--sc": s.color,
        "--mh": `${s.phoneH}px`,
        "--sk": s.ink,
        "--sr": `${s.rot || 0}deg`,
        "--i": i,
      }}
    >
      {s.label ? (
        <button type="button" className="ac-label" data-go={s.id}>
          {s.label}
        </button>
      ) : null}
      {s.id !== "hello" ? (
        <button type="button" className="ac-ghost" data-build={s.id}>
          <span aria-hidden="true">+</span>
          Build {s.chapter === "Say hi" ? "the ending" : s.chapter}
        </button>
      ) : null}

      {s.id === "hello" ? <Hello /> : <Chapter s={s} />}
      <Margins id={s.id} />
      <Souvenir id={s.id} />
    </section>
  );
}

export default function AboutPage() {
  const root = useRef(null);
  useEffect(() => mountAbout(root.current), []);
  const ms = 150 / WORLD.w;
  const segs = pathSegments();

  return (
    <div className="alx alx-page ac-page" ref={root}>
      <SiteHeader />
      <StickerBook>
        <div className="ac-vp">
          <div className="ac-dots" aria-hidden="true" />
          <div className="ac-world" style={{ width: WORLD.w, height: WORLD.h }}>
            <svg
              className="ac-path"
              width={WORLD.w}
              height={WORLD.h}
              viewBox={`0 0 ${WORLD.w} ${WORLD.h}`}
              aria-hidden="true"
            >
              {segs.map((d) => (
                <path key={`b${d}`} d={d} className="base" />
              ))}
              {segs.map((d, k) => (
                <path
                  key={`s${d}`}
                  d={d}
                  className="seg"
                  data-seg={k}
                  pathLength="1"
                />
              ))}
            </svg>
            {SECTIONS.map((s, i) => (
              <Section key={s.id} s={s} i={i} />
            ))}
            <div className="ac-cmts" />
            <div className="ac-alexi" aria-hidden="true">
              <svg
                width="18"
                height="20"
                viewBox="0 0 18 20"
                aria-hidden="true"
              >
                <path
                  d="M1.5 1.5 L16 9.2 L9.4 10.8 L6.6 17.6 Z"
                  fill="#5470ff"
                  stroke="#fff"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="nm">
                <i className="tool" />
                Alexi
              </span>
              <span className="chat" />
            </div>
          </div>
        </div>

        <div className="ac-fx" aria-hidden="true" />
        <span className="ac-you" aria-hidden="true">
          <span>You</span>
        </span>

        <p className="ac-hint" aria-hidden="true">
          <span className="h-desk">
            pick a story · drag to pan · ctrl / ⌘ + scroll to zoom
          </span>
          <span className="h-touch">
            tap a story · drag to pan · pinch to zoom
          </span>
        </p>

        <div className="ac-bar" data-mode="free">
          <AlbumButton />
          <div className="ac-free">
            <button
              type="button"
              data-go="hello"
              title="Back to the map · Home"
              aria-label="Back to the map"
            >
              <Waypoints size={18} />
            </button>
            <button
              type="button"
              data-act="layers"
              title="Layers"
              aria-label="Layers"
              aria-expanded="false"
            >
              <Layers size={17} />
            </button>
            <span className="ac-tools">
              <button
                type="button"
                data-tool="move"
                className="on"
                aria-label="Move (V)"
                title="Move · V"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M5 3l14 7.5-6.2 1.6L10 18.5z" fill="currentColor" />
                </svg>
              </button>
              <button
                type="button"
                data-tool="hand"
                aria-label="Hand (H)"
                title="Hand · H"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 11V6a2 2 0 0 0-4 0v1" />
                  <path d="M14 10V4a2 2 0 0 0-4 0v2" />
                  <path d="M10 10.5V6a2 2 0 0 0-4 0v8" />
                  <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-6-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
                </svg>
              </button>
              <button
                type="button"
                data-tool="comment"
                aria-label="Comment (C)"
                title="Comment · C"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3a8.5 8.5 0 0 0-8.5 8.5c0 4.7 3.8 8.5 8.5 8.5H20.5v-8.5A8.5 8.5 0 0 0 12 3z" />
                </svg>
              </button>
            </span>
            <i className="ac-sep" />
            <button
              type="button"
              data-act="history"
              className="ac-hist-btn"
              aria-label="Version history"
              title="Version history"
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                <path d="M3 3v5h5" />
                <path d="M12 7v5l3 2" />
              </svg>
            </button>
            <button type="button" className="ac-play" data-act="play">
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                aria-hidden="true"
              >
                <path d="M2.5 1.5 L10.5 6 L2.5 10.5 Z" fill="currentColor" />
              </svg>
              <span className="ac-long ac-new">Show me around</span>
              <span className="ac-long ac-again-l">Watch it again</span>
              <span className="ac-short">Tour</span>
            </button>
            <button
              type="button"
              data-act="skip"
              title="Reveal all chapters"
              className="ac-txt ac-skip-btn"
            >
              Reveal all
            </button>
            <i className="ac-sep" />
            <button type="button" data-act="out" aria-label="Zoom out">
              −
            </button>
            <span className="ac-zoom">100%</span>
            <button type="button" data-act="in" aria-label="Zoom in">
              +
            </button>
            <i className="ac-sep" />
            <button type="button" data-act="fit" className="ac-txt">
              Fit
            </button>
          </div>
          <div className="ac-tour">
            <button
              type="button"
              data-go="hello"
              title="Back to the map · Home"
              aria-label="Back to the map"
            >
              <Waypoints size={18} />
            </button>
            <button
              type="button"
              data-act="prev"
              aria-label="Previous chapter"
              title="Previous chapter"
            >
              ‹
            </button>
            <span className="ac-chap" aria-live="polite" aria-atomic="true">
              <i />
              <b>Hello</b>
              <small>1 / {TOUR.length}</small>
              <span className="ac-prog">
                <i />
              </span>
            </span>
            <button
              type="button"
              data-act="next"
              aria-label="Next chapter"
              title="Next chapter"
            >
              ›
            </button>
            <button
              type="button"
              data-act="toggle"
              className="ac-toggle"
              aria-label="Pause"
            >
              <svg
                className="i-pause"
                width="14"
                height="14"
                viewBox="0 0 14 14"
                aria-hidden="true"
              >
                <rect
                  x="2.5"
                  y="2"
                  width="3"
                  height="10"
                  rx="1"
                  fill="currentColor"
                />
                <rect
                  x="8.5"
                  y="2"
                  width="3"
                  height="10"
                  rx="1"
                  fill="currentColor"
                />
              </svg>
              <svg
                className="i-play"
                width="14"
                height="14"
                viewBox="0 0 12 12"
                aria-hidden="true"
              >
                <path d="M2.5 1.5 L10.5 6 L2.5 10.5 Z" fill="currentColor" />
              </svg>
              <span>Resume</span>
            </button>
            <i className="ac-sep" />
            <button type="button" data-act="skip" className="ac-txt">
              Skip
            </button>
            <button
              type="button"
              data-act="stop"
              className="ac-txt"
              title="Return to the map"
            >
              Done
            </button>
          </div>
        </div>

        <div className="ac-hist" data-open="false">
          <p className="ac-hist-h">
            <span>Version history</span>
            <output className="ac-hist-v">Hello</output>
          </p>
          <div className="ac-hist-track">
            <input
              type="range"
              min={0}
              max={TOUR.length - 1}
              step={1}
              defaultValue={0}
              aria-label="Scrub through every version"
            />
            <div className="ac-hist-ticks" aria-hidden="true">
              {SECTIONS.map((s, k) => (
                <i
                  key={s.id}
                  data-k={k}
                  style={{
                    left: `${(k / (SECTIONS.length - 1)) * 100}%`,
                    "--sc": s.color || "var(--gray)",
                  }}
                />
              ))}
            </div>
          </div>
          <p className="ac-hist-ends" aria-hidden="true">
            <span>First version</span>
            <span>Latest</span>
          </p>
        </div>

        <aside className="ac-layers" aria-label="Layers">
          <p className="ac-panel-h">
            <span>Layers</span>
            <small>about.fig</small>
          </p>
          <ul className="ac-layer-list" />
        </aside>

        <aside className="ac-props" aria-label="Design" data-open="false">
          <p className="ac-panel-h">
            <span className="ac-props-name">Frame</span>
            <small className="ac-props-kind">Image</small>
          </p>
          <div className="ac-props-grid">
            <label>
              <span>X</span>
              <output data-p="x">0</output>
            </label>
            <label>
              <span>Y</span>
              <output data-p="y">0</output>
            </label>
            <label>
              <span>W</span>
              <output data-p="w">0</output>
            </label>
            <label>
              <span>H</span>
              <output data-p="h">0</output>
            </label>
            <label className="wide">
              <span>↻</span>
              <input data-p="r" type="number" step="1" />
              <em>°</em>
            </label>
          </div>
          <div className="ac-props-acts">
            <button type="button" data-act="zoomsel">
              Zoom to
            </button>
            <button type="button" data-act="delete">
              Delete
            </button>
          </div>
          <p className="ac-props-hint">drag to move · ⌫ delete · ⌘Z undo</p>
        </aside>

        <nav className="ac-mini" aria-label="Minimap">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              data-go={s.id}
              aria-label={`Go to ${s.chapter}`}
              style={{
                left: s.x * ms,
                top: s.y * ms,
                width: s.w * ms,
                height: s.h * ms,
                "--sc": s.color || "var(--mute)",
              }}
            />
          ))}
          <i className="ac-mini-vp" />
        </nav>
      </StickerBook>
    </div>
  );
}
