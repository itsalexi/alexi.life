import {
  Aperture,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Copy,
  RotateCcw,
  Send,
  Shuffle,
  Wifi,
  WifiOff,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { socials } from "../../config/socials";
import { BIO, IMG } from "./content";
import Mark from "./Marks";
import { PostcardLink } from "./Stickers";
import { Computer, QPIToy } from "./Toys";

// [x, y, width] for the desktop file, then the phone file. Scale the artwork
// inside its real bounds so the cursor, selection and zoom follow both layouts.
function position([x, y, w, mx, my, mw, r = 0, mr = r]) {
  return {
    "--cx": `${x}px`,
    "--cy": `${y}px`,
    "--cw": `${w}px`,
    "--mx": `${mx}px`,
    "--my": `${my}px`,
    "--mw": `${mw}px`,
    "--ratio": mw / w,
    "--r": `${r}deg`,
    "--mr": `${mr}deg`,
  };
}
function Piece({
  at,
  name,
  kind = "group",
  className = "",
  tip,
  children,
  fit = false,
}) {
  return (
    <div
      className={`ch-piece ${className}`}
      style={position(at)}
      data-b
      data-name={name}
      data-kind={kind}
      data-cur={tip}
    >
      {fit ? (
        <div className="ch-art" style={{ width: at[2] }}>
          {children}
        </div>
      ) : (
        children
      )}
    </div>
  );
}
function Pic({ id, alt = "" }) {
  const p = IMG[id];
  return (
    <Image src={p.src} width={p.w} height={p.h} alt={alt} draggable={false} />
  );
}
function Print({ id, at, ratio, caption, children }) {
  return (
    <figure
      className="ch-piece ac-fr ac-ph ch-print"
      data-b
      data-frame
      data-drag
      data-kind="image"
      data-cur={caption}
      data-name={`${id}.jpg`}
      style={position(at)}
    >
      <div
        className="ac-img"
        style={{ aspectRatio: ratio || IMG[id].w / IMG[id].h }}
      >
        <Pic id={id} alt={caption} />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
      {children}
      <span className="ac-dim" />
    </figure>
  );
}
function Ink({ d, box = "0 0 150 90", className = "" }) {
  return (
    <svg
      className={`ch-ink ${className}`}
      aria-hidden="true"
      viewBox={box}
      fill="none"
      stroke="currentColor"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path pathLength="1" d={d} />
    </svg>
  );
}
function Star() {
  return (
    <svg viewBox="0 0 100 100" className="ch-star" aria-hidden="true">
      <path
        stroke="#fff"
        strokeWidth="5"
        strokeLinejoin="round"
        fill="#ffcf29"
        d="M45 4Q50 1 53 9L63 31L91 30Q101 32 93 40L73 60L82 88Q84 96 75 92L50 77L23 94Q13 98 17 85L24 60L5 42Q-2 32 8 32L37 32Z"
      />
      <path
        stroke="#231f20"
        strokeWidth="4.2"
        fill="none"
        strokeLinecap="round"
        d="M41 43v6m17-6v6M37 57q11 15 24 0"
      />
    </svg>
  );
}
function Jump({ href, children }) {
  return (
    <Link href={href} className="ch-jump">
      {children}
      <ArrowUpRight size="1em" aria-hidden="true" />
    </Link>
  );
}

function Origins() {
  return (
    <>
      <Piece
        name="Age seven"
        at={[34, 65, 578, 11, 5, 383]}
        kind="text"
        className="ch-title orig-title"
      >
        <h2>
          I was seven.
          <br />
          <em>Three buttons.</em>
        </h2>
      </Piece>
      <Piece
        name="A little magic"
        at={[43, 295, 520, 15, 137, 372]}
        className="ch-body"
      >
        <p>
          My aunts and uncles showed me a Visual Basic project. Click a button
          and the picture changes. That was it. To seven-year-old me, it was
          magic.
        </p>
      </Piece>
      <Piece
        name="Alexi OS"
        at={[638, 32, 621, 8, 281, 384, 2, 1]}
        fit
        kind="component"
        className="ch-computer is-vb"
        tip="try the Play button"
      >
        <Computer />
      </Piece>
      <Print
        id="baby"
        at={[75, 515, 188, 33, 765, 100, -9]}
        ratio="1/1"
        caption="me, v0.1"
      >
        <Star />
      </Print>
      <Piece
        name="Try it"
        at={[315, 534, 263, 164, 790, 193, -6]}
        className="ch-hand ch-try"
      >
        <Ink d="M5 68C92 90 119 37 83 37C37 37 79 89 138 10m-25 5 27-9 0 27" />
        try my old
        <br />
        projects!
      </Piece>
      <Piece
        name="Eight bit heart"
        at={[532, 41, 76, 301, 14, 59, 9]}
        fit
        className="ch-heart"
      >
        <svg viewBox="0 0 11 10" aria-hidden="true">
          <path
            fill="#28212a"
            d="M1 0h3v1H1zM7 0h3v1H7zM0 1h5v1h1V1h5v4h-1v1H9v1H8v1H7v1H6v1H5V9H4V8H3V7H2V6H1V5H0Z"
          />
          <path
            fill="#ff4667"
            d="M1 1h3v1h1v1h1V2h1V1h3v4H9v1H8v1H7v1H6v1H5V8H4V7H3V6H2V5H1Z"
          />
          <path fill="#fff" d="M2 2h2v1H3v1H2Z" />
        </svg>
      </Piece>
    </>
  );
}

function School() {
  return (
    <>
      <Piece
        name="Finals week"
        at={[708, 48, 596, 9, 0, 380]}
        kind="text"
        className="ch-title school-title"
      >
        <h2>
          What if I get a <em>B+</em> ?
        </h2>
      </Piece>
      <Piece
        name="CS at Ateneo"
        at={[717, 233, 548, 12, 125, 372]}
        className="ch-body"
      >
        <p>
          I got tired of typing in a whole semester of classes just to change
          one grade. So I made a QPI calculator that remembers them. I sent it
          to my friends. They sent it to theirs.
        </p>
        <Jump href="/?folder=built">See what I built for school</Jump>
      </Piece>
      <Piece
        name="Finals notebook"
        className="is-qpi"
        at={[52, 61, 564, 22, 314, 347, -4, -3]}
        kind="component"
        tip="tap any grade"
        fit
      >
        <div className="ch-book">
          <i className="ch-coils" />
          <div className="ch-book-top">
            <span>ATENEO / CS</span>
            <span>FINALS WEEK</span>
          </div>
          <h3>My what-ifs</h3>
          <QPIToy />
          <Mark id="ateneo" />
          <span className="ch-pencil" />
        </div>
      </Piece>
      <Piece
        name="Grade picker"
        className="ch-hand school-try"
        at={[129, 677, 452, 41, 693, 276, -3]}
      >
        change a grade above!
        <Ink d="M8 76Q131 72 74 18m0 23-4-28 29 4" />
      </Piece>
      <Print
        id="qpiTalk"
        at={[686, 523, 394, 10, 789, 246, -5]}
        ratio="1.94"
        caption="9,600+ sessions later"
      />
      <Print
        id="lanyards"
        at={[1070, 506, 212, 254, 771, 140, 8]}
        ratio=".94"
        caption="org life"
      >
        <Star />
      </Print>
    </>
  );
}

function Pass({ logos }) {
  const [index, change] = useState(0);
  const l = logos[index];
  return (
    <div className="ch-pass-kit" style={{ "--company": l.color }}>
      <div className="ch-swing">
        <svg
          className="ch-lanyard"
          viewBox="0 0 525 262"
          aria-hidden="true"
          fill="none"
        >
          <path
            d="M244 201C444 136 524 41 405 35C236 24 21 34 44 87C69 143 219 82 244 201"
            stroke="var(--company)"
            strokeWidth="53"
          />
          <path
            d="M244 201C444 136 524 41 405 35C236 24 21 34 44 87C69 143 219 82 244 201"
            stroke="#fff9"
            strokeWidth="2"
            strokeDasharray="4 10"
          />
        </svg>
        <div className="ch-pass" key={l.name} aria-live="polite">
          <i className="ch-clip" />
          <div className="ch-company">
            <Image
              src={l.src}
              style={{ background: l.bg }}
              alt=""
              width={60}
              height={60}
            />
            {l.name}
          </div>
          <div className="ch-id">
            <Pic id="meFace" alt="Alexi Cañamo" />
            <div>
              <b>
                Alexi
                <br />
                Cañamo
              </b>
              <small>{l.role}</small>
            </div>
          </div>
          <p>{l.story}</p>
          <footer>
            <i className="ch-code" />
            <Jump href={l.href}>
              {index === 0 ? "My current role" : l.when}
            </Jump>
          </footer>
        </div>
      </div>
      <div className="ch-employers">
        {logos.map((logo, i) => (
          <button
            key={logo.name}
            type="button"
            title={logo.name}
            aria-label={logo.name}
            aria-pressed={index === i}
            onClick={() => change(i)}
            style={{ background: logo.bg }}
          >
            <Image src={logo.src} alt="" width={90} height={90} />
          </button>
        ))}
      </div>
    </div>
  );
}
function Work({ s }) {
  return (
    <>
      <Piece
        name="Question six"
        kind="text"
        className="ch-title work-title"
        at={[35, 51, 656, 6, 8, 390]}
      >
        <h2>
          I snuck in a<br />
          <em>sixth question.</em>
        </h2>
      </Piece>
      <Piece
        name="The interview"
        className="ch-body work-ask"
        at={[48, 278, 582, 13, 138, 374]}
      >
        <p>
          I told Artie, NextPay’s cofounder, I had five questions for my SocSc
          12 paper. Then, right at the end of the call…
        </p>
        <blockquote>“Are you guys looking for interns?”</blockquote>
        <p>
          A week later I was in the engineering GC. A week after that, I had an
          offer.
        </p>
        <Jump href="/blog/nextpay-internship">How that call went</Jump>
        <Jump href="/?folder=work">All my work</Jump>
      </Piece>
      <Piece
        name="My work passes"
        at={[727, 2, 525, 25, 421, 350, 5, 3]}
        className="ch-badges"
        kind="component"
        fit
        tip="try the other passes"
      >
        <Pass logos={s.logos} />
      </Piece>
      <Piece
        name="Swap badges"
        className="ch-hand ch-swap"
        at={[426, 684, 211, 64, 966, 246, -7, 0]}
      >
        swap my pass
        <Ink d="M9 68Q74 15 143 45m-15-25 17 26-28 9" />
      </Piece>
    </>
  );
}

function Signal() {
  const [online, connect] = useState(false);
  return (
    <button
      type="button"
      className="ch-signal"
      aria-pressed={online}
      aria-label="Simulate reconnecting eSalba"
      onClick={() => connect(!online)}
    >
      {online ? <Wifi /> : <WifiOff />}
      <span aria-live="polite" key={online ? "sent" : "queued"}>
        {online ? "Online · Report sent" : "Offline · Report saved"}
      </span>
      <i />
    </button>
  );
}

function Weekends() {
  return (
    <>
      <Piece
        name="Offline"
        className="ch-title hack-title"
        kind="text"
        at={[28, 38, 625, 13, 3, 374]}
      >
        <h2>
          What if there’s
          <br />
          <em>no signal?</em>
        </h2>
      </Piece>
      <Piece
        name="eSalba"
        className="ch-body"
        at={[40, 270, 507, 16, 141, 369]}
      >
        <p>
          In Naga, we made the top five with SALBAR. At eGovPH we had 12 hours
          to build eSalba. It saves emergency reports offline and sends them
          once you’re back online.
        </p>
        <Jump href="/?folder=weekends">More hackathons</Jump>
      </Piece>
      <Piece
        name="eGovPH • Winner"
        kind="image"
        at={[638, 61, 635, 17, 351, 365, 5, 5]}
        fit
        tip="click our photo!"
      >
        <button
          type="button"
          aria-label="Celebrate our eGovPH win"
          className="ch-ticket"
          data-confetti
        >
          <span className="ch-admit">
            eGovPH <b>★ HACKATHON 2026</b>
          </span>
          <Pic id="egov" alt="Our team with medals at the eGovPH Hackathon" />
          <span className="ch-stub">
            <b data-count="100000" data-pre="₱" data-post="">
              ₱0
            </b>
            <small>FINALIST GRANT</small>
            <i className="ch-code" />
          </span>
          <Mark id="weekends" />
          <span className="ch-win">we won!</span>
        </button>
      </Piece>
      <Piece
        name="Test offline sync"
        className="ch-connection"
        at={[40, 567, 459, 18, 661, 363, -3]}
        fit
      >
        <Signal />
        <p className="ch-hand">
          try the switch <Ink d="M8 64Q111 99 138 13m-21 9 23-16 1 26" />
        </p>
      </Piece>
      <Print
        id="naga"
        at={[585, 512, 180, 27, 790, 100, -9]}
        ratio="1"
        caption="Naga"
      />
      <Print
        id="hakot"
        at={[797, 551, 201, 147, 802, 110, 4]}
        ratio="1.18"
        caption="overnight #1"
      />
      <Print
        id="yard"
        at={[1036, 530, 177, 278, 787, 95, -5]}
        ratio="1"
        caption="Build Week"
      />
    </>
  );
}

const shots = [
  ["shibuya", "Shibuya"],
  ["bench", "a bench in Tokyo"],
  ["castle", "after dark"],
  ["cooking", "breakfast"],
  ["karts", "go-karts"],
  ["concert", "concert night"],
  ["chinatown", "Chinatown"],
  ["mall", "the holidays"],
  ["bar", "Friday night"],
  ["balcony", "the barkada"],
  ["mountain", "up north"],
  ["lunch", "lunch, from above"],
  ["formal", "dressed up"],
];
function Instant() {
  const [n, shoot] = useState(0);
  const [id, label] = shots[n];
  return (
    <div className="ch-instant">
      <div className="ch-develop">
        <div className="ch-printout" aria-live="polite" key={n}>
          <Pic id={id} alt="" />
          <p>{label}</p>
        </div>
      </div>
      <div className="ch-camera">
        <div className="ch-flash" key={n} />
        <span className="ch-viewfinder" />
        <span className="ch-rainbow" />
        <span className="ch-lens">
          <i />
        </span>
        <span className="ch-counter">{String(n + 1).padStart(2, "0")}</span>
        <button
          type="button"
          className="ch-shutter"
          aria-label="Print next photo"
          onClick={() => shoot((n + 1) % shots.length)}
        >
          <Aperture />
        </button>
        <b>
          alexi<span>film</span>
        </b>
      </div>
      <div className="ch-hand">
        press the shutter
        <Ink d="M137 78Q5 84 23 14m-19 21 19-27 15 27" />
      </div>
    </div>
  );
}

function Life() {
  return (
    <>
      <Piece
        name="The group chat"
        className="ch-title life-title"
        kind="text"
        at={[790, 34, 517, 0, 10, 400, 4, -3]}
      >
        <h2>Magkano ako?</h2>
      </Piece>
      <Piece
        name="Hati"
        className="ch-receipt"
        at={[836, 151, 399, 16, 639, 370, 5, 3]}
        fit
      >
        <div className="ch-bill">
          <b>★ DINNER WITH FRIENDS ★</b>
          <p>
            Dinner’s over. Someone’s doing math in the group chat. I made Hati
            so one of us can split the bill, service charge and all, and just
            send everyone a link.
          </p>
          <Jump href="/projects/hati">How Hati works</Jump>
          <i className="ch-code" />
        </div>
      </Piece>
      <Piece
        name="My camera roll"
        kind="component"
        at={[304, 18, 458, 46, 96, 310, -4, -2]}
        fit
        tip="keep pressing the red button"
      >
        <Instant />
      </Piece>
      <Print
        id="cooking"
        at={[25, 12, 239, 14, 133, 69, -9]}
        ratio=".96"
        caption="breakfast"
      />
      <Print
        id="karts"
        at={[1, 333, 252, 311, 131, 86, 7]}
        ratio="1.34"
        caption="go-karts"
      />
      <Print
        id="concert"
        at={[61, 595, 201, 19, 960, 94, -8]}
        ratio="1.08"
        caption="live"
      />
      <Print
        id="balcony"
        at={[827, 577, 218, 129, 965, 143, 5]}
        ratio="1.43"
        caption="the barkada"
      />
      <Print
        id="castle"
        at={[1085, 557, 183, 292, 955, 91, -6]}
        ratio=".99"
        caption="Tokyo"
      />
      <Piece
        name="Rearrange photos"
        at={[819, 789, 455, 36, 1107, 328]}
        className="is-pile"
      >
        <div className="ch-controls">
          <button type="button" data-act="shuffle" className="pile-go">
            <Shuffle />
            Shuffle prints
          </button>
          <button type="button" data-act="tidy">
            <RotateCcw />
            Tidy up
          </button>
        </div>
      </Piece>
    </>
  );
}

const lecture = [
  ["talk", "Giving my first talk at Ateneo Junior High"],
  ["audience", "My opening slide, You can just do things"],
  ["stage", "With the Ateneo Computer Club after the talk"],
  ["slides", "Talking about the lie of being ready"],
];
function Slides() {
  const [slide, show] = useState(0);
  return (
    <div className="ch-slides">
      <div className="ch-projection" style={{ "--spool": `${slide * -62}px` }}>
        {lecture.map(([id, alt], i) => (
          <div key={id} aria-hidden={i !== slide} data-whole={i === 1}>
            <Pic id={id} alt={alt} />
          </div>
        ))}
      </div>
      <div className="ch-controls">
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => show((slide + lecture.length - 1) % lecture.length)}
        >
          <ArrowLeft />
        </button>
        <small aria-live="polite">0{slide + 1} / 04</small>
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => show((slide + 1) % lecture.length)}
        >
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}
function Note() {
  const [back, flip] = useState(false);
  return (
    <>
      <Piece
        name="A note to myself"
        kind="text"
        className="ch-title note-title"
        at={[43, 62, 531, 29, 33, 343, -6, -5]}
      >
        <div className="ch-leaf" data-back={back}>
          <div className="ch-sticky" aria-hidden={back}>
            <h2>
              You can just
              <br />
              do things.
            </h2>
            <Ink box="0 0 360 40" d="M4 33Q116 2 350 17Q129 19 67 35" />
          </div>
          <div className="ch-sticky ch-reverse" aria-hidden={!back}>
            <h2>For others.</h2>
            <p>
              At Ateneo we hear “be a person for others” a lot. I think I got it
              the first time someone thanked me for the QPI calculator during
              finals week.
            </p>
          </div>
        </div>
        <button
          type="button"
          className="ch-turn"
          aria-label="Turn the note over"
          aria-pressed={back}
          onClick={() => flip(!back)}
        >
          <RotateCcw />
          flip me
        </button>
      </Piece>
      <Piece
        name="July to October"
        className="ch-body"
        at={[55, 504, 535, 14, 322, 373]}
      >
        <p>
          In July I wrote that I wanted to give a talk someday. By October I was
          saying those five words to a room full of junior high students. I
          think I needed to hear them too.
        </p>
        <Jump href="/talks/you-can-just-do-things">My first talk</Jump>
      </Piece>
      <Piece
        name="Ateneo Computer Club"
        kind="image"
        at={[699, 66, 544, 31, 547, 338, 3, 3]}
        tip="there are four photos here"
        fit
      >
        <Slides />
      </Piece>
      <Piece
        name="From the audience"
        className="ch-hand ch-lecture"
        at={[659, 615, 631, 20, 884, 362, 3, -3]}
      >
        Ateneo Junior High, October 2025
        <Star />
      </Piece>
    </>
  );
}

function Stamp() {
  const [n, set] = useState(0);
  return (
    <button
      type="button"
      className="ch-stamp"
      onClick={() => set((n + 1) % 4)}
      aria-label="Change the stamp"
    >
      <span key={n}>
        <Pic id={["meFace", "baby", "shibuya", "bench"][n]} alt="" />
      </span>
      <b>PHILIPPINES</b>
    </button>
  );
}

function End() {
  return (
    <>
      <Piece
        name="A postcard from Manila"
        className="ch-letter"
        kind="image"
        at={[101, 66, 1098, 8, 32, 384, -3, -3]}
        tip="click the stamp"
      >
        <div className="ch-airmail">
          <div className="ch-address">
            <small>MANILA • PHILIPPINES</small>
            <h2>
              What are you
              <br />
              making?
            </h2>
            <p>Send me the link. Even if it’s half done.</p>
            <strong>Alexi</strong>
          </div>
          <div className="ch-contact">
            <Stamp />
            <svg
              className="ch-postmark"
              viewBox="0 0 242 149"
              aria-hidden="true"
            >
              <g fill="none" stroke="currentColor" strokeWidth="3">
                <circle cx="77" cy="75" r="67" />
                <circle cx="77" cy="75" r="56" />
                <path d="M110 54q38 14 69 0t61 0m-130 16q38 14 69 0t61 0m-130 16q38 14 69 0t61 0m-130 16q38 14 69 0t61 0" />
              </g>
              <text x="77" y="55">
                MANILA
              </text>
              <text x="65" y="85">
                ✈
              </text>
              <text x="77" y="110">
                PHL
              </text>
            </svg>
            <Link className="ch-send" href="/?hi=1">
              Say hi <Send />
            </Link>
            <div className="ch-socials">
              {["GitHub", "LinkedIn", "Instagram"].map((name) => (
                <a
                  key={name}
                  href={socials[name.toLowerCase()]}
                  target="_blank"
                  rel="noreferrer"
                >
                  {name} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
      </Piece>
      <Piece
        name="Sign-off"
        className="ch-signoff"
        at={[135, 686, 1040, 7, 654, 386]}
      >
        <button type="button" data-act="restart">
          <RotateCcw />
          Watch it again
        </button>
        <PostcardLink />
        <div className="ac-bio">
          <button type="button" data-act="bio">
            <Copy />
            <span className="ac-bio-copy">Copy bio</span>
            <span className="ac-bio-done">Copied!</span>
          </button>
          <p>{BIO}</p>
        </div>
        <button type="button" data-go="hello">
          Back to the map <ArrowRight />
        </button>
      </Piece>
    </>
  );
}

const chapters = {
  origins: Origins,
  ateneo: School,
  work: Work,
  weekends: Weekends,
  off: Life,
  beliefs: Note,
  end: End,
};
export default function Chapter({ s }) {
  const Scene = chapters[s.id];
  return (
    <div className="ch-scene">
      <Scene s={s} />
    </div>
  );
}
