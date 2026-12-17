import Image from "next/image";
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
      <time dateTime={item.date}>{dates.format(new Date(item.date))}</time>
    </span>
  );
}

function Story({ item }) {
  return (
    <article className={item.img ? "press-story" : "press-brief"}>
      <a href={item.href} target="_blank" rel="noopener noreferrer">
        {item.img && (
          <div className="press-art">
            <Image
              src={item.img}
              alt=""
              fill
              sizes="(max-width: 760px) 90vw, 390px"
            />
          </div>
        )}
        <Credit item={item} />
        <h3 lang={item.lang}>
          {item.title} <span aria-hidden="true">↗</span>
        </h3>
        {item.line && <p>{item.line}</p>}
      </a>
      {item.also && (
        <a
          className="press-also"
          href={item.also.href}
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
