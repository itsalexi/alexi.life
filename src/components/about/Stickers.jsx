import { ArrowRight, Check, Download, X } from "lucide-react";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Cutout, souvenirs } from "./Cutouts";
import Postcard, { ids, saveCard, slots } from "./Postcard";

const stickers = createContext(null);
const key = "alexi-postcard-v1";

function deliver(button, dock) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const source = button.getBoundingClientRect(),
    landing = dock.getBoundingClientRect();
  const x = landing.left + landing.width / 2 - source.left - source.width / 2;
  const y = landing.top + landing.height / 2 - source.top - source.height / 2;
  const img = button.querySelector("svg").cloneNode(true);
  img.classList.add("sou-flying");
  Object.assign(img.style, {
    left: `${source.left}px`,
    top: `${source.top}px`,
    width: `${source.width}px`,
    height: `${source.height}px`,
  });
  button.closest(".ac-page").querySelector(".ac-fx").appendChild(img);
  const move = img.animate(
    [
      { transform: "scale(1)" },
      {
        transform: `translate(${x * 0.13}px,${Math.max(-source.top + 6, y * 0.14 - 86)}px) rotate(-19deg) scale(1.27)`,
        offset: 0.32,
      },
      {
        transform: `translate(${x * 0.73}px,${y * 0.6 - 61}px) rotate(18deg) scale(.8)`,
        offset: 0.72,
      },
      { transform: `translate(${x}px,${y}px) rotate(10deg) scale(.22)` },
    ],
    { duration: 660, easing: "cubic-bezier(.39,.02,.25,1)" },
  );
  move.onfinish = () => {
    img.remove();
    if (dock.isConnected)
      dock.animate([{ scale: ".79" }, { scale: "1.21" }, { scale: "1" }], {
        duration: 380,
        easing: "ease-out",
      });
  };
}

export function StickerBook({ children }) {
  const [found, update] = useState([]);
  const box = useRef(null);
  const dock = useRef(null);
  const [hint, setHint] = useState("");
  const [failed, setFailed] = useState(false);
  const card = useRef(null);
  const next = ids.find((id) => !found.includes(id));
  useEffect(() => {
    try {
      const stored = JSON.parse(sessionStorage.getItem(key));
      if (Array.isArray(stored))
        update(ids.filter((id) => stored.includes(id)));
    } catch {}
  }, []);
  function open() {
    setHint("");
    box.current.showModal();
  }
  function collect(id, button) {
    if (found.includes(id)) return open();
    const all = [...found, id];
    update(all);
    try {
      sessionStorage.setItem(key, JSON.stringify(all));
    } catch {}
    deliver(button, dock.current);
  }
  function jump(id) {
    const root = box.current.closest(".ac-page");
    box.current.close();
    root.querySelector(`.ac-mini [data-go="${id}"]`).click();
    root
      .querySelector(`[data-sec="${id}"] .sou-peel`)
      .focus({ preventScroll: true });
  }
  return (
    <stickers.Provider value={{ found, collect, open, dock }}>
      {children}
      <dialog
        className="sou-book"
        ref={box}
        aria-label="Sticker postcard"
        onPointerUp={(e) => {
          if (e.target === box.current) box.current.close();
        }}
      >
        <div className="sou-wrap">
          <header>
            <h2>Your stickers</h2>
            <small>
              {found.length} / {ids.length}
            </small>
            <button
              className="sou-close"
              aria-label="Close postcard"
              onClick={() => box.current.close()}
              type="button"
            >
              <X />
            </button>
          </header>
          <div className="sou-card">
            <Postcard card={card} found={found} />
            {slots.map(({ id, x, y }) => {
              const label = `${souvenirs[id].label} · ${souvenirs[id].where}`;
              return (
                <button
                  key={id}
                  type="button"
                  className="sou-slot"
                  aria-label={`${label}, ${found.includes(id) ? "collected" : "find sticker"}`}
                  style={{ left: `${x / 9}%`, top: `${y / 5.5}%` }}
                  onPointerEnter={() => setHint(label)}
                  onPointerLeave={() => setHint("")}
                  onFocus={() => setHint(label)}
                  onBlur={() => setHint("")}
                  onClick={() => jump(id)}
                />
              );
            })}
          </div>
          <div className="sou-foot">
            <p aria-live="polite">
              {failed
                ? "Couldn’t save the image. Try again."
                : hint ||
                  (next
                    ? "Pick an outline to find its sticker."
                    : "You got all eight! Here’s a little piece of Manila.")}
            </p>
            <button
              className="sou-save"
              type="button"
              onClick={() =>
                saveCard(card.current).catch(() => setFailed(true))
              }
            >
              <Download size={18} /> Save postcard
            </button>
          </div>
        </div>
      </dialog>
    </stickers.Provider>
  );
}

export function AlbumButton() {
  const { found, dock, open } = useContext(stickers);
  return (
    <button
      type="button"
      ref={dock}
      className="sou-dock"
      data-album=""
      aria-label={`Sticker postcard, ${found.length} of 8 collected`}
      aria-haspopup="dialog"
      title="Your sticker postcard"
      onClick={open}
    >
      <svg width="29" height="29" viewBox="0 0 32 32" aria-hidden="true">
        <path
          fill="#ffda45"
          stroke="#fff"
          strokeWidth="1.6"
          d="M27 20Q19 33 9 27C-6 18 6-2 20 3Q32 7 27 20Z"
        />
        <path
          d="M10 11v3m9-3v3M9 18q6 7 11-1"
          stroke="#231f25"
          strokeWidth="2.1"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M17 29L28 17q-12-4-11 12" fill="#fff" />
      </svg>
      <span key={found.length} aria-live="polite">
        {found.length}/8
      </span>
    </button>
  );
}
export function Souvenir({ id }) {
  const { found, collect } = useContext(stickers);
  const {
    label,
    at: [x, y, w, mx, my, mw, r, mr],
  } = souvenirs[id];
  const mine = found.includes(id);
  return (
    <button
      type="button"
      className="sou-peel"
      data-sticker={id}
      data-collected={mine}
      aria-label={
        mine ? `See ${label} on your postcard` : `Collect ${label} sticker`
      }
      title={mine ? "Open your postcard" : "Peel this sticker"}
      onClick={(e) => collect(id, e.currentTarget)}
      style={{
        "--sx": `${x}px`,
        "--sy": `${y}px`,
        "--sw": `${w}px`,
        "--smx": `${mx}px`,
        "--smy": `${my}px`,
        "--smw": `${mw}px`,
        "--sr0": `${r}deg`,
        "--smr": `${mr}deg`,
      }}
    >
      <span className="sou-paper">
        <Cutout id={id} />
      </span>
      {mine ? (
        <span className="sou-check">
          <Check strokeWidth={3} />
        </span>
      ) : null}
      {id === "hello" && !mine && (
        <span className="sou-peel-label" aria-hidden="true">
          peel me!
          <svg
            aria-hidden="true"
            viewBox="0 0 80 70"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="4"
          >
            <path d="M9 59Q58 59 47 13M38 30L45 6L65 21" />
          </svg>
        </span>
      )}
    </button>
  );
}

export function PostcardLink() {
  const { open } = useContext(stickers);
  return (
    <button type="button" data-album="" onClick={open}>
      Your stickers <ArrowRight />
    </button>
  );
}
