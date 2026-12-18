// Single strokes so each line can draw in time with the hand lettering.
const marks = {
  sparkle:
    "M34 6Q32 37 6 42Q30 43 36 80Q41 43 65 40Q39 36 34 6ZM77 52Q77 68 62 73Q79 75 81 91Q81 75 95 70Q80 69 77 52Z",
  heart: "M44 88Q-5 39 14 23Q28 8 47 43Q58 2 81 13C111 28 68 68 40 89",
  crown: "M25 76 6 24 39 47 53 10 65 48 95 23 78 73ZM33 90 68 86",
  code: "M24 24 4 48 28 68M60 12 40 88M72 32 94 50 75 74",
  sound:
    "M8 46Q23 30 26 60T45 44T64 51T91 45M16 24 10 16M39 18 43 5M62 21 75 11",
  ticks: "M19 73 6 34M41 63 53 8M65 72 94 44",
};
export default function PenMark({ name, className = "" }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`folio-ink ${className}`}
    >
      <path pathLength="1" d={marks[name]} />
    </svg>
  );
}
