import Image from "next/image";
import Link from "next/link";
import "../home/home.css";
import "./frame.css";
import FolderPageFx from "./FolderPageFx";
import { fileArt, projectSticker } from "./fileArt";
import { handwriting } from "./handwriting";
import LayersPanel from "./LayersPanel";
import PenMark from "./PenMark";
import SiteHeader from "./SiteHeader";
import StoryObject from "./StoryObject";
import WorkPass from "./WorkPass";
import "./story.css";

const pad = (n) => String(n).padStart(2, "0");

const Cursor = ({ color, name, className }) => (
  <span className={className} aria-hidden="true">
    <svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true">
      <path
        d="M1.5 1.5 L16 9.2 L9.4 10.8 L6.6 17.6 Z"
        fill={color}
        stroke="#fff"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
    <span className="nm">{name}</span>
  </span>
);

// A short handwritten line for each project, drawn from the case study.
const labels = {
  snowsy: "Open on December 25.",
  walkthrough: "One window at a time.",
  pilot: "A fresh browser for every test.",
  bluefolio: "One link per Atenean.",
  subtext: "What do I say back?",
  hati: "Who ordered what?",
  "ateneo-qpi-calculator": "What if I get a B+?",
  "ateneo-enlistment-helper": "Before enlistment day.",
  "one-big-match": "Phones out!",
  "tedx-admu": "Behind the red letters.",
  "misa-registration-system": "Skip the line.",
  "axie-ui": "A playground for React.",
  "portfolio-website": "You’re here!",
  esalba: "About 12 hours to build.",
  hakot: "Three pivots in 24 hours.",
  salbar: "Top five in Naga.",
  yardshtick: "One photo, one day.",
  crystal: "What did we decide?",
};

// These are the last words of existing titles. The title itself stays intact
// if a post is renamed or a new one is added.
const endings = {
  "start-now": "before you have to",
  "nextpay-internship": "Failing Forward",
  "college-perspective-shift": "college life",
  "canteen-vulnerability-disclosure": "Everything",
  "welcome-to-my-blog": "Alexi",
  "you-can-just-do-things": "just do things",
  "misa-python-workshop": "QPI Calculator?",
};

function Headline({ item, kind, slug }) {
  const ending = Object.hasOwn(endings, slug) ? endings[slug] : null;
  const split = ending && item.title.endsWith(ending);
  const end = split
    ? ending
    : kind === "pass"
      ? item.meta
      : Object.hasOwn(labels, slug)
        ? labels[slug]
        : "";
  return (
    <h1
      className="fp-title"
      data-size={
        item.title.length > 29
          ? "long"
          : item.title.length > 13
            ? "medium"
            : "short"
      }
    >
      {split ? item.title.slice(0, -ending.length).trimEnd() : item.title}
      {end && (
        <>
          {" "}
          <span className="fp-script">
            <span>{end}</span>
          </span>
        </>
      )}
    </h1>
  );
}

export default function FolderPage({
  folder,
  index,
  item,
  next,
  hero,
  heroSize,
  heroKind = "pass",
  heroLogo,
  links = [],
  chips = [],
  headings = [],
  readTime,
  glance = [],
  gallery = [],
  children,
}) {
  const key = folder.name.toLowerCase();
  const sketch = {
    project: "code",
    ticket: "crown",
    journal: "heart",
    film: "sound",
    pass: "ticks",
  }[heroKind];
  const href = folder.items[index]?.href;
  const slug = href?.split("/").pop();
  const label = [
    index >= 0 ? `${pad(index + 1)}/${pad(folder.items.length)}` : null,
    !heroLogo && item.meta,
    item.when,
    readTime,
  ].filter(Boolean);
  // the rest of the folder, minus this file and the one "Next" already points to
  const siblings = folder.items
    .filter((f, k) => k !== index && f.href !== next?.href)
    .slice(0, 4);

  return (
    <div
      className={`alx alx-page folio-story ${handwriting.variable}`}
      data-kind={heroKind}
      style={{ "--c": folder.color, "--k": folder.ink }}
    >
      <SiteHeader />
      <main className="fp">
        <div className="fp-spread">
          <div className="fp-head">
            <div className="fp-kicker">
              <Link href={`/?folder=${key}`} className="fp-tab">
                <span aria-hidden="true">←</span> {folder.name}
              </Link>
              <p className="fp-label">
                {label.map((part, k) => (
                  <span key={part}>
                    {k ? <i aria-hidden="true">·</i> : null}
                    {part}
                  </span>
                ))}
              </p>
            </div>
            <Headline item={item} kind={heroKind} slug={slug} />
            {item.line && <p className="fp-intro">{item.line}</p>}
            <div className="fp-actions">
              {links.map((l) =>
                l.href.startsWith("/") ? (
                  <Link key={l.href} href={l.href} className="fp-link">
                    {l.label} <span aria-hidden="true">→</span>
                  </Link>
                ) : (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="fp-link"
                  >
                    {l.label} <span aria-hidden="true">↗</span>
                  </a>
                ),
              )}
              <a className="fp-read" href="#story">
                Read on <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          {hero || heroLogo ? (
            <div className="fp-object">
              {heroLogo ? (
                <WorkPass item={item} index={index} heroLogo={heroLogo} />
              ) : (
                <StoryObject
                  sticker={
                    heroKind === "project"
                      ? projectSticker(href)
                      : fileArt[href]
                  }
                  kind={heroKind}
                  hero={hero}
                  item={item}
                  size={heroSize}
                  gallery={gallery}
                  points={folder.items[index]?.points}
                />
              )}
              <PenMark name={sketch} className="fp-sketch" />
              <PenMark name="sparkle" className="fp-spark" />
              <Cursor color="#5470ff" name="Alexi" className="fp-hero-cursor" />
            </div>
          ) : null}
        </div>

        <div className="fp-body" id="story">
          <LayersPanel
            headings={headings}
            folderName={folder.name}
            folderKey={key}
            siblings={siblings}
          />
          <div className="fp-column">
            <div className="fp-byline">
              <span className="fp-author">
                <Image src="/avatar.webp" alt="" width={56} height={56} />
                <b>Alexi Canamo</b>
                <span>Product and AI engineer, Manila</span>
              </span>
              {chips.length > 0 && (
                <div className="fp-actions">
                  {chips.map((c) => (
                    <span key={c} className="fp-tag">
                      {c}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <article className="fp-prose">
              {glance.length ? (
                <ul className="fp-glance">
                  {glance.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              ) : null}
              {children}
              {gallery.length ? (
                <div className="fp-gallery">
                  {gallery.map((g, k) => (
                    <figure key={g.src} className="fp-shot" data-zoom>
                      <Image
                        src={g.src}
                        alt={`${item.title}, photo ${k + 1}`}
                        width={g.w || 1200}
                        height={g.h || 900}
                        sizes="(max-width: 900px) 50vw, 320px"
                      />
                    </figure>
                  ))}
                </div>
              ) : null}
            </article>
          </div>
        </div>

        {next ? (
          <Link href={next.href} className="fp-next">
            <span className="fp-next-label">Next in {folder.name}</span>
            <span className="fp-next-row">
              <span
                className="fp-next-title"
                data-long={next.title
                  .split(" ")
                  .some((word) => word.length > 16)}
              >
                {next.title} <span aria-hidden="true">→</span>
              </span>
              {next.img || next.logo ? (
                <span
                  className={`fp-next-img${next.logo ? " logo" : ""}${next.wide ? " wide" : ""}`}
                  style={
                    next.logo ? { background: next.bg } : { "--r": next.ratio }
                  }
                >
                  <Image
                    src={next.img || next.logo}
                    alt=""
                    width={320}
                    height={200}
                  />
                </span>
              ) : null}
            </span>
            <span className="fp-next-line">{next.line}</span>
          </Link>
        ) : null}
      </main>
      <div className="fp-progress" aria-hidden="true" />
      <dialog className="fp-zoom" aria-label="Enlarged image">
        <p className="fp-zoom-fn">
          <span />
          <button type="button">Close ✕</button>
        </p>
      </dialog>
      <div className="fp-alexi" aria-hidden="true">
        <svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true">
          <path
            d="M1.5 1.5 L16 9.2 L9.4 10.8 L6.6 17.6 Z"
            fill="#5470ff"
            stroke="#fff"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
        <span className="nm">Alexi</span>
        <span className="chat" />
      </div>
      <FolderPageFx />
    </div>
  );
}
