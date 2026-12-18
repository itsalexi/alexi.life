"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { socials } from "../../config/socials";
import { softEnter } from "../../lib/canvas-nav";
import { beginSceneLoad } from "../../lib/sceneReadiness";
import { fileArt } from "../frame/fileArt";
import { handwriting } from "../frame/handwriting";
import PenMark from "../frame/PenMark";
import Sticker from "../frame/Sticker";
import "../frame/stickers.css";
import ThemeToggle from "../frame/ThemeToggle";
import { mountHome } from "./homeController";
import PressContent from "./PressContent";
import "./home.css";
import "./illustrations.css";

const pad = (n) => String(n).padStart(2, "0");

// the contact screen; each row borrows a folder color on hover
const CHANNELS = [
  {
    name: "GitHub",
    handle: "@itsalexi",
    href: socials.github,
    color: "#5470ff",
    ink: "#ffffff",
  },
  {
    name: "LinkedIn",
    handle: "in/alexicanamo",
    href: socials.linkedin,
    color: "#ffd34d",
    ink: "#1d1d1f",
  },
  {
    name: "Instagram",
    handle: "@alexi_canamo",
    href: socials.instagram,
    color: "#ff4f8b",
    ink: "#ffffff",
  },
  {
    name: "Discord",
    handle: "discord.alexi.life",
    href: socials.discord,
    color: "#9ee0b5",
    ink: "#10301e",
  },
  {
    name: "Résumé",
    handle: "cv.alexi.life",
    href: socials.resume,
    color: "#f5f5f3",
    ink: "#1d1d1f",
  },
];

const portraits = [
  ["/images/home/me-matcha.jpg", "Alexi with matcha", "that’s me"],
  ["/images/about/baby.webp", "Alexi as a kid", "me, v0.1"],
  [
    "/images/projects/null-1762345062233.webp",
    "Alexi giving his first talk",
    "my first talk",
  ],
];

function Portrait() {
  const [shot, setShot] = useState(0);
  const [src, alt, caption] = portraits[shot];
  return (
    <>
      <button
        type="button"
        className="photo"
        aria-label={`${alt}. Change photo`}
        onClick={() => setShot((shot + 1) % portraits.length)}
        data-cur={caption}
      >
        <Image
          key={src}
          src={src}
          alt=""
          width={256}
          height={172}
          loading="eager"
        />
        <Sticker key={shot} name={["sun", "heart", "mic"][shot]} />
      </button>
      <span className="portrait-note" aria-hidden="true">
        <span>
          {shot ? (
            <>
              <span>{shot === 2 ? "my first " : "me, "}</span>
              {shot === 2 ? "talk!" : "v0.1"}
            </>
          ) : (
            <>
              hey<span>, i’m alexi</span>!
            </>
          )}
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 95 50"
          fill="none"
          strokeWidth="2.6"
          strokeLinecap="round"
          stroke="currentColor"
        >
          <path
            pathLength="1"
            d="M4 20c22 23 54 5 39-8-15-12-22 16 9 20Q68 35 91 45L79 28M91 45 72 44"
          />
        </svg>
      </span>
      <svg
        className="portrait-rays"
        aria-hidden="true"
        viewBox="0 0 50 46"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      >
        <path pathLength="1" d="M15 38 5 16M25 32 27 5M34 37 46 23" />
      </svg>
    </>
  );
}

function FileArt({ item }) {
  const name = fileArt[item.href];
  return name ? <Sticker name={name} className="file-art" /> : null;
}

function Pill({ role, alt }) {
  return (
    <Link
      href={role.href}
      className={alt ? "pill alt" : "pill"}
      data-cur=""
      data-tip={`${role.meta} · ${role.when}`}
      style={{ "--b": role.bg, "--i": role.ink }}
    >
      <Image src={role.logo} alt="" width={40} height={40} />
      {role.title}
    </Link>
  );
}

function Cursor({ color, children }) {
  return (
    <>
      <svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true">
        <path
          d="M1.5 1.5 L16 9.2 L9.4 10.8 L6.6 17.6 Z"
          fill={color}
          stroke="#fff"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
      {children}
    </>
  );
}

// A file's picture at its own shape: wide promo cards stay whole; tall phone shots are trimmed
// to a near-square (toward faces) so they don't shrink to slivers in a row of landscapes.
const shape = (item) => Math.min(2, Math.max(1.1, item.ratio || 1.6));

function FrameMedia({ item, className, sizes, cover }) {
  const style = { "--r": shape(item) };
  if (item.logo) {
    return (
      <div
        className={`${className} logo${item.wide ? " wide" : ""}${cover ? " cover" : ""}`}
        style={{ ...style, background: item.bg, color: item.ink }}
      >
        <Image
          src={item.logo}
          alt=""
          width={240}
          height={item.wide ? 120 : 240}
        />
        {cover ? <span className="role">{item.meta}</span> : null}
      </div>
    );
  }
  return (
    <div className={className} style={style}>
      <Image
        src={item.img}
        alt=""
        fill
        sizes={sizes}
        style={
          item.frameColor
            ? { objectFit: "contain", background: item.frameColor }
            : undefined
        }
      />
    </div>
  );
}

function Folder({ folder }) {
  const lead = folder.items[0];
  const press = folder.name === "Press";
  const id = folder.name.toLowerCase();
  return (
    <div
      data-collection={id}
      className={press ? "unit press-folder" : "unit"}
      style={{ "--c": folder.color, "--k": folder.ink }}
    >
      <button
        type="button"
        className="tab"
        role="tab"
        id={`${id}-tab`}
        aria-controls={`${id}-panel`}
        aria-selected="false"
        data-cur={folder.chat}
      >
        {folder.name}
        <small aria-hidden="true">{pad(folder.items.length)}</small>
      </button>
      <div
        className="body"
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab`}
        inert
      >
        <div className="papers" aria-hidden="true">
          <i />
          <i />
        </div>
        <div
          className={lead.logo ? "print logo" : "print"}
          style={lead.logo ? { background: lead.bg } : undefined}
          aria-hidden="true"
        >
          <Image src={lead.logo || lead.img} alt="" width={300} height={188} />
        </div>
        <div className="band">
          <span className="blurb">{folder.blurb}</span>
          <span className="end">
            <span className="files">
              {folder.countLabel ?? `${pad(folder.items.length)} FILES`}
            </span>
            <button type="button" className="x" aria-label="Close folder">
              ✕
            </button>
          </span>
        </div>
        <div className="sheet">
          <div className="inner">
            {press ? (
              <PressContent items={folder.items} />
            ) : (
              <>
                <div className="canvas">
                  <div className="world">
                    {folder.items.map((item, k) => (
                      // biome-ignore lint/a11y/useSemanticElements: a frame holds block content (label, image, pin); the controller handles click and Enter.
                      <div
                        key={item.title}
                        className="frame"
                        style={{ "--file-beat": Math.min(8, k) }}
                        data-k={k}
                        data-r={shape(item)}
                        role="button"
                        tabIndex={k === 0 ? 0 : -1}
                        aria-label={`${item.title}, ${item.meta}`}
                      >
                        <div className="fn">
                          <span>{item.title}</span>
                          <span>{item.res || item.when}</span>
                        </div>
                        <FrameMedia
                          item={item}
                          className="fb"
                          sizes="(max-width: 900px) 90vw, 60vw"
                          cover
                        />
                        <FileArt item={item} />
                        <div className="ol">
                          <b />
                          <b />
                          <b />
                          <b />
                        </div>
                        <span className="dim" />
                        {item.note ? (
                          <span className="pin">
                            <Image
                              src="/avatar.webp"
                              alt=""
                              width={52}
                              height={52}
                            />
                            <em>{item.note}</em>
                          </span>
                        ) : null}
                      </div>
                    ))}
                  </div>
                  <div className="cap" inert />
                  <button type="button" className="zoom">
                    100%
                  </button>
                </div>
                <div className="grid">
                  <div className="rest-list">
                    {folder.items.map((item) => (
                      <Link key={item.title} className="row" href={item.href}>
                        <div className="mini-print">
                          <FrameMedia
                            item={item}
                            className="thumb"
                            sizes="90vw"
                          />
                          <FileArt item={item} />
                        </div>
                        <div>
                          <p className="t">
                            <b>{item.title}.</b> {item.line}
                          </p>
                          <div className="rm">
                            {item.res ? (
                              <>
                                <span>{item.res}</span>·
                              </>
                            ) : null}
                            <span>{item.meta}</span>
                            <span className="when">{item.when}</span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HomeScreen({ folders }) {
  const rootRef = useRef(null);
  const router = useRouter();
  const work = folders.find((folder) => folder.name === "Work").items;
  const roles = Object.fromEntries(work.map((role) => [role.slug, role]));
  // back from About: the hero and folders start hidden and rise in (see mountHome)
  const [entering] = useState(softEnter);

  // The preloader waits for the home "scene"; this page has no 3D, so it's ready once mounted.
  useEffect(() => {
    beginSceneLoad("home")("ready");
  }, []);

  useEffect(
    () =>
      mountHome(rootRef.current, {
        folders,
        email: socials.email,
        navigate: (href) => router.push(href),
      }),
    [folders, router],
  );

  return (
    <div
      className={`alx folio-home ${handwriting.variable}${entering ? " entering" : ""}`}
      ref={rootRef}
    >
      <header>
        <div className="me">
          <span className="av">
            <Image src="/avatar.webp" alt="" width={68} height={68} priority />
            <span className="av-chat">that’s me</span>
          </span>
          <span className="who">
            <b>Alexi Canamo</b>
            <span className="status" data-role="clock">
              Manila
            </span>
          </span>
        </div>
        <div className="hr">
          <ThemeToggle />
          <Link href="/about">About</Link>
          <a href={socials.resume} target="_blank" rel="noreferrer">
            Résumé
          </a>
          <button
            type="button"
            className="hi"
            data-role="say-hi"
            aria-haspopup="dialog"
          >
            Say hi
          </button>
        </div>
      </header>

      <section className="hero">
        <h1>
          I{" "}
          <span className="ph">
            <Portrait />
            {/* a comment pin from Alexi on his own photo */}
            <span className="hpin">
              <Image src="/avatar.webp" alt="" width={52} height={52} />
              <em>PH100 2026 · DOST scholar</em>
            </span>
          </span>{" "}
          build <br className="br-sm" />
          things people{" "}
          <span className="sel" data-cur="">
            actually use.
            <i />
            <b />
            <b />
            <b />
            <b />
            <em>Headline</em>
            <PenMark name="heart" />
          </span>
        </h1>
        <p className="para">
          <strong>I’m Alexi, 19, a product and AI engineer in Manila.</strong>{" "}
          <span className="now">
            Now at <Pill role={roles.ode} />
          </span>{" "}
          <span className="previous">
            Previously at{" "}
            <span>
              <Pill role={roles.nextpay} alt />, <Pill role={roles.swarm} /> and{" "}
              <Pill role={roles.bytespace} alt />
            </span>
          </span>
        </p>
        <p className="links">
          <a href={socials.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={socials.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <Link className="only-sm" href="/about">
            About
          </Link>
          <a
            className="only-sm"
            href={socials.resume}
            target="_blank"
            rel="noreferrer"
          >
            Résumé
          </a>
          <button type="button" className="mail" data-role="mail">
            {socials.email}
          </button>
          <span className="kb">
            press <kbd>/</kbd> to say hi
          </span>
        </p>
      </section>

      <section className="drawer" aria-label="Folders">
        <span className="folder-invite" aria-hidden="true">
          <svg
            aria-hidden="true"
            viewBox="0 0 88 54"
            fill="none"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="currentColor"
          >
            <path
              pathLength="1"
              d="M85 12C60 21 43 8 53 5C76-3 58 36 4 48L18 31M4 48L24 50"
            />
          </svg>
          pick a folder!
        </span>
        <div className="col" role="tablist">
          {folders.map((folder) => (
            <Folder key={folder.name} folder={folder} />
          ))}
        </div>
      </section>

      <div className="you">
        <Cursor color="#ff4f8b">
          <span className="bub">
            <input
              maxLength={80}
              placeholder="Say something"
              aria-label="Message Alexi"
            />
          </span>
          <span className="sz" />
          <span className="tip">enter to email it · esc</span>
        </Cursor>
      </div>
      <div
        className="hello"
        role="dialog"
        aria-modal="true"
        aria-labelledby="hello-title"
      >
        <div className="hello-top">
          <span className="hello-time hello-anim" data-role="hello-time">
            Manila
          </span>
          <button type="button" className="hello-x" aria-label="Close">
            Close <span aria-hidden="true">✕</span>
          </button>
        </div>
        <div className="hello-center">
          <h2 id="hello-title" className="hello-anim">
            <span className="hello-sel">
              Say hi.
              <Sticker name="heart" className="hello-heart" />
              <i aria-hidden="true" />
              <b aria-hidden="true" />
              <b aria-hidden="true" />
              <b aria-hidden="true" />
              <b aria-hidden="true" />
              <em aria-hidden="true">Heading</em>
            </span>
          </h2>
          {/* a Figma comment thread: Alexi's comment, your reply opens your mail app */}
          <form className="hello-thread hello-anim" data-role="hello-note">
            <div className="hello-msg">
              <Image src="/avatar.webp" alt="" width={64} height={64} />
              <div>
                <p className="hello-msg-head">
                  <b>Alexi Canamo</b>
                  <span>just now</span>
                </p>
                <p className="hello-msg-text">
                  hi! what are we making? An idea, a role, or just saying hi,
                  all good. I read everything.
                </p>
              </div>
            </div>
            <div className="hello-reply">
              <label className="sr-only" htmlFor="hello-note-text">
                Reply to Alexi
              </label>
              <textarea
                id="hello-note-text"
                rows={1}
                maxLength={600}
                placeholder="Reply…"
              />
              <button type="submit" aria-label="Send" disabled>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  aria-hidden="true"
                >
                  <path
                    d="M7 12V2M2.5 6.5 7 2l4.5 4.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </form>
          <p className="hello-or hello-anim">
            Sending opens your mail app. Or copy{" "}
            <button type="button" className="hello-mail" data-role="hello-mail">
              <span>{socials.email}</span>
              <em>Copy</em>
            </button>
          </p>
          <Link href="/contact" className="mail-card hello-anim">
            <Sticker name="letter" /> Write a postcard ↗
          </Link>
        </div>
        <nav className="hello-tabs" aria-label="Elsewhere">
          {CHANNELS.map((channel) => (
            <a
              key={channel.name}
              className="hello-tab hello-anim"
              href={channel.href}
              target="_blank"
              rel="noreferrer"
              data-name={channel.name}
              style={{ "--c": channel.color, "--k": channel.ink }}
            >
              <b>
                {channel.name} <i aria-hidden="true">↗</i>
              </b>
              <small>{channel.handle}</small>
            </a>
          ))}
        </nav>
        <div className="hello-joined" aria-hidden="true">
          <i />
          You joined Alexi’s file
        </div>
        <div className="hello-alexi" aria-hidden="true">
          <Cursor color="#5470ff">
            <span className="nm">Alexi</span>
            <span className="chat" />
          </Cursor>
        </div>
        <span className="hello-you" aria-hidden="true">
          You
        </span>
      </div>
      <output className="toast">
        <span>Copied to clipboard</span>
        <em>{socials.email}</em>
      </output>
      <div className="mp" aria-hidden="true">
        <Cursor color="#5470ff">
          <span className="nm">Alexi</span>
          <span className="chat" />
        </Cursor>
      </div>
    </div>
  );
}
