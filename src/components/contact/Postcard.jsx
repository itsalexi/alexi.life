"use client";

import { ArrowUpRight, Check, Copy, Pencil, Send } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { socials } from "../../config/socials";

const stamps = [
  ["image (3)", "Alexi with a drink", "#ff7552", "#bd321f"],
  ["baby", "Alexi as a kid", "#689ff9", "#2353ad"],
  ["life/shibuya", "Shibuya", "#54c8a2", "#146b58"],
  ["life/tokyo-bench", "A bench in Tokyo", "#ac8cef", "#60419b"],
];

function Postage() {
  const [swaps, setSwaps] = useState(0);
  const index = swaps % stamps.length;
  const [photo, description, tint, ink] = stamps[index];
  return (
    <div className="postage" data-swapped={swaps > 0 || undefined}>
      <button
        type="button"
        className="post-stamp"
        aria-label={`Change stamp. ${description}, ${index + 1} of ${stamps.length}`}
        onClick={() => setSwaps(swaps + 1)}
      >
        <span className="post-hint">
          swap stamps
          <svg
            viewBox="0 0 84 36"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M3 2C16 46 77 29 56 14S29 50 81 8m-16 2 16-2-3 14" />
          </svg>
        </span>
        <span
          className="post-print"
          key={photo}
          style={{ "--tint": tint, "--postal-ink": ink }}
        >
          <Image
            src={`/images/about/${photo}.webp`}
            alt=""
            width={120}
            height={120}
            loading="eager"
          />
          <b>Philippines</b>
        </span>
      </button>
      <svg
        className="post-seal"
        key={index}
        viewBox="0 0 224 124"
        aria-hidden="true"
      >
        <g fill="none" stroke="currentColor" strokeWidth="2.5">
          <circle cx="62" cy="62" r="58" />
          <circle cx="62" cy="62" r="50" />
          <path d="M92 42q29 13 65 0t65 0m-130 14q29 13 65 0t65 0m-130 14q29 13 65 0t65 0m-130 14q29 13 65 0t65 0" />
        </g>
        <text x="62" y="45">
          MANILA
        </text>
        <path d="M39 62l3-2 7 3 10-1-9-12 6 1 13 10q14 0 14 3t-14 3L56 77l-6 1 9-12-10-1-7 3-3-2 4-2Z" />
        <text x="62" y="94">
          PHL
        </text>
      </svg>
    </div>
  );
}

function Address({ draft }) {
  const [feedback, setFeedback] = useState("");
  const address = useRef(null);
  const reset = useRef(null);
  useEffect(() => () => clearTimeout(reset.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(socials.email);
      setFeedback("Copied!");
    } catch {
      window.getSelection()?.selectAllChildren(address.current);
      setFeedback("Selected");
    }
    clearTimeout(reset.current);
    reset.current = setTimeout(() => setFeedback(""), 3000);
  }

  return (
    <div className="post-address">
      <Postage />
      <div className="post-to">
        <p>
          <small>To</small> Alexi Canamo
        </p>
        <a ref={address} href={draft}>
          {socials.email}
        </a>
        <div className="post-line">
          <small>Manila / Remote</small>
          <button type="button" onClick={copy}>
            {feedback === "Copied!" ? <Check size={16} /> : <Copy size={16} />}
            <span aria-live="polite">
              {feedback || "Copy email"}
              {feedback === "Selected" && (
                <span className="sr-only">
                  . Copy the highlighted email address manually.
                </span>
              )}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Postcard() {
  const [note, setNote] = useState("");
  const body = note.trim().toWellFormed().replaceAll("\n", "\r\n");
  const draft = `mailto:${socials.email}${body ? `?body=${encodeURIComponent(body)}` : ""}`;

  return (
    <main className="post-office" id="contact">
      <div className="post-card">
        <div className="post-letter">
          <h1>
            Say <span>hi.</span>
            <svg
              className="post-plane"
              viewBox="0 0 162 88"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path
                d="M6 48C54 96 92 24 52 37S76 115 116 45"
                strokeWidth="2.5"
                strokeDasharray="6 8"
              />
              <g strokeWidth="3">
                <path fill="#fefdfb" d="m92 26 64-19-20 59-16-20-14 9 2-19Z" />
                <path fill="#a5c4ff" d="m108 36 48-29-41 35-9 13Z" />
                <path d="m115 42 5 4" />
              </g>
            </svg>
          </h1>
          <p>Email is best for projects, talk invites, or a quick hello.</p>
          <div className="post-write">
            <textarea
              aria-label="Write a note to Alexi"
              placeholder="Hey Alexi! I’m working on…"
              rows={3}
              maxLength={600}
              value={note}
              onChange={(event) => setNote(event.target.value)}
            />
            <Pencil size={18} aria-hidden="true" />
          </div>
          <a className="post-compose" href={draft}>
            Open in mail app <Send size={21} />
          </a>
        </div>
        <Address draft={draft} />
      </div>
      <nav aria-label="Elsewhere" className="post-links">
        {["GitHub", "LinkedIn", "Instagram", "Discord"].map((name) => (
          <a
            key={name}
            href={socials[name.toLowerCase()]}
            target="_blank"
            rel="noopener noreferrer"
          >
            {name} <ArrowUpRight size={16} />
          </a>
        ))}
      </nav>
    </main>
  );
}
