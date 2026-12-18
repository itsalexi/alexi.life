import Image from "next/image";
import Sticker from "../frame/Sticker";
import "../frame/stickers.css";
import "./press.css";

const dates = new Intl.DateTimeFormat("en-US", {
  timeZone: "UTC",
  month: "short",
  day: "numeric",
  year: "numeric",
});

function Credit({ item }) {
  return (
    <span className="press-credit">
      <strong>{item.publisher}</strong>
      <time dateTime={item.date}>
        {dates.format(new Date(item.date))}
        {item.img === "/images/projects/snowsy.webp" && (
          <svg
            aria-hidden="true"
            viewBox="0 0 120 42"
            preserveAspectRatio="none"
            className="press-circle"
          >
            <path
              pathLength="1"
              d="M95 7C71 -3 3 5 3 24S114 43 116 19C117 6 88 0 52 6"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        )}
      </time>
    </span>
  );
}

// The little notes belong to these photographs, independent of story order.
function MarginArt({ src }) {
  if (src === "/images/home/alexi-press.webp") {
    return (
      <>
        <span className="press-note" aria-hidden="true">
          that’s me!
          <svg viewBox="0 0 95 54" aria-hidden="true" fill="none">
            <path
              d="M2 44C32 55 63 28 48 26C31 23 57 67 90 5L76 9M90 5L90 20"
              pathLength="1"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <Sticker name="star" className="press-sticker press-star" />
      </>
    );
  }
  if (src === "/images/projects/snowsy-peek.webp") {
    return (
      <svg
        className="press-sticker press-letter"
        aria-hidden="true"
        viewBox="0 0 92 72"
      >
        <g strokeWidth="5" strokeLinejoin="round">
          <path
            d="M6 12h80v50H6Z"
            fill="#fff"
            stroke="white"
            strokeWidth="11"
          />
          <path
            d="M6 12h80v50H6ZM7 14l39 26 39-26"
            stroke="#20254b"
            fill="#fff"
          />
        </g>
        <path
          d="M38 21h6v4h4v-4h8v4h4v12h-4v4h-4v4h-4v4h-4v-4h-4v-4h-4v-4h-4V25h6Z"
          fill="#ff4a73"
          stroke="#8b214b"
          strokeWidth="2"
        />
        <path d="M38 26h5v5h-5z" fill="#fff" />
      </svg>
    );
  }
  return null;
}

function Story({ item }) {
  return (
    <article className={item.img ? "press-story" : "press-brief"}>
      {/* Keep the links in the folder’s Tab sequence in WebKit, too. */}
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={0}
      >
        <Credit item={item} />
        {item.img && (
          <div className="press-art">
            <Image
              src={item.img}
              alt=""
              fill
              sizes="(max-width: 860px) 90vw, 360px"
            />
            <MarginArt src={item.img} />
          </div>
        )}
        <h3 lang={item.lang}>
          {item.title} <span aria-hidden="true">↗</span>
        </h3>
        {item.line && <p>{item.line}</p>}
      </a>
      {item.also && (
        <a
          className="press-also"
          href={item.also.href}
          tabIndex={0}
          target="_blank"
          rel="noopener noreferrer"
        >
          Also in {item.also.publisher} <span aria-hidden="true">↗</span>
        </a>
      )}
    </article>
  );
}

export default function PressContent({ items }) {
  return (
    <div className="press-content">
      <section className="press-leads" aria-label="Selected features">
        {items
          .filter((item) => item.img && !item.mention)
          .map((item) => (
            <Story key={item.href} item={item} />
          ))}
      </section>
      <div className="press-foot">
        {[
          {
            label: "More coverage",
            entries: items.filter((item) => !item.mention && !item.img),
          },
          { label: "Quoted in", entries: items.filter((item) => item.mention) },
        ].map(({ label, entries }) => {
          if (!entries.length) return null;
          return (
            <section key={label}>
              <h2>{label}</h2>
              {entries.map((item) => (
                <Story key={item.href} item={item} />
              ))}
            </section>
          );
        })}
      </div>
    </div>
  );
}
