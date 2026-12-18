// The same little die cuts are printed on the saved card. Keep the SVG
// self-contained so no remote fonts or images are required when exporting.
const ink = "#201e2a";
const cream = "#fff9e7";
const pink = "#ff5281";
const blue = "#4c74fc";
const gold = "#ffd348";

function Smile({ x = 50, y = 50 }) {
  return (
    <g transform={`translate(${x} ${y})`} fill={ink} stroke="none">
      <ellipse cx="-8" cy="-2" rx="2.2" ry="3.6" />
      <ellipse cx="8" cy="-2" rx="2.2" ry="3.6" />
      <path d="M-6 5Q0 13 6 5" fill="none" stroke={ink} strokeWidth="2.8" />
    </g>
  );
}

export const souvenirs = {
  hello: {
    label: "Iced matcha",
    where: "On the map",
    at: [-74, 153, 148, 162, -2, 78, -13, 7],
    silhouette:
      "M17 29H41L35 9L44 7L50 29H83L85 38L79 41L73 89Q50 97 27 89L21 41L15 38Z",
    color: "#b6dd6e",
    art: (
      <>
        <path fill="#ff91b1" d="M41 30L35 9L44 7L50 30" />
        <path
          d="M21 42L79 41L73 89Q50 97 27 89Z"
          stroke="none"
          fill="#83b94d"
        />
        <path fill="#eef4ae" stroke="none" d="M29 44H74L71 75Q54 89 33 80Z" />
        <path fill={cream} d="M15 38L17 29Q50 23 83 29L85 38Q48 44 15 38Z" />
        <path d="M21 40L27 89Q50 97 73 89L79 40" fill="none" />
        <path
          fill="white"
          d="M31 46l3 22M23 33h14"
          stroke="white"
          strokeWidth="4"
        />
        <path
          stroke="#639334"
          d="M57 49l8-3 3 7-7 3zM44 44l-6 2 2 6 7-1z"
          fill="#f9ffd4"
          strokeWidth="1.5"
        />
        <Smile x={51} y={65} />
        <path d="M30 72h5m31-2h4" stroke="#fa8d79" strokeWidth="4" />
      </>
    ),
  },
  origins: {
    label: "Save icon",
    where: "Origins",
    at: [1165, 2, 152, 298, 265, 89, 15, 11],
    silhouette: "M15 10H77L90 23V86Q90 90 86 90H15Q10 90 10 85V15Q10 10 15 10Z",
    color: blue,
    art: (
      <>
        <path d="M25 11H73V40H25Z" fill="#cfdeea" />
        <path d="M55 11H66V32H55Z" fill={ink} />
        <path d="M24 90V54Q24 49 29 49H71Q76 49 76 54V90Z" fill={cream} />
        <path d="M24 82H76V90H24Z" fill={pink} />
        <path stroke="#7aaaff" d="M16 20V38M16 45V51" fill="none" />
        <path stroke={ink} d="M15 82h3m64 0h3" />
        <Smile x={50} y={64} />
      </>
    ),
  },
  ateneo: {
    label: "Paper plane",
    where: "Ateneo",
    at: [1098, 47, 172, 273, 5, 102, 5, -6],
    silhouette: "M8 45L91 14L69 87L49 68L31 83L29 58Z",
    color: "#86cfff",
    art: (
      <>
        <path fill="#fffefa" d="M8 45L91 14L29 58Z" />
        <path d="M31 83L49 68L91 14L38 60Z" fill={blue} />
        <path fill="#d2f3ff" d="M91 14L69 87L38 60Z" />
        <path fill="none" stroke={blue} d="M51 60L76 32L62 54" />
      </>
    ),
  },
  work: {
    label: "Code key",
    where: "Work",
    at: [485, 30, 164, 293, 4, 91, -11, 9],
    silhouette:
      "M21 15Q22 11 29 11H71Q78 11 79 15L93 67V80Q93 90 82 90H18Q7 90 7 80V67Z",
    color: "#ff8650",
    art: (
      <>
        <path
          fill="#ed582b"
          d="M8 67L20 55H80L92 67V80Q92 89 82 89H18Q8 89 8 80Z"
        />
        <path
          fill="#ffbc73"
          d="M21 16Q22 11 30 11H70Q78 11 79 16L83 51Q84 60 76 60H24Q16 60 17 51Z"
        />
        <path
          d="M36 29L27 36L36 43M64 29L73 36L64 43M54 24L46 48"
          strokeWidth="5"
          fill="none"
        />
        <path d="M23 18h43" stroke="#ffe0b0" />
        <path d="M23 75H50" stroke="#fb916e" />{" "}
        <circle cx="77" cy="75" r="3.5" fill="#bffa32" strokeWidth="2" />
      </>
    ),
  },
  weekends: {
    label: "12-hour build",
    where: "Weekends",
    at: [1190, 284, 176, 282, 40, 94, 13, 7],
    silhouette:
      "M41 21V15H37V7H63V15H59V21L71 26L77 18L87 26L81 34C105 65 79 94 50 94C21 94 -4 64 19 34L13 26L23 18L29 26Z",
    color: pink,
    art: (
      <>
        <circle cx="50" cy="57" r="29" fill={cream} />
        <path stroke={pink} fill="none" d="M50 33v4m0 40v4m-24-24h3m42 0h3" />
        <path
          fill="none"
          strokeWidth="4.5"
          d="M33 51l4-3v17m7-14q1-4 5-4 7 0 3 7l-9 11h11m6-18v18m0-8q9-9 9 1v7"
        />
        <path d="M45 12h10" stroke={cream} />
      </>
    ),
  },
  off: {
    label: "Film roll",
    where: "Life lately",
    at: [228, 284, 151, -4, 234, 92, -11, -8],
    silhouette: "M13 21Q35 11 61 21V33L91 27V73L61 80V84Q36 94 13 84Z",
    color: gold,
    art: (
      <>
        <path fill="#3b333a" d="M60 33L91 27V73L60 80Z" />
        <path fill="#c26e44" d="M61 44L87 39V63L61 68Z" />
        <path
          d="M65 38l20-4m-20 40l20-4"
          stroke="white"
          strokeWidth="4"
          strokeDasharray="4 4"
        />
        <path
          fill={ink}
          d="M13 21Q36 11 61 21V28Q36 33 13 28ZM13 79Q35 83 61 79V84Q36 94 13 84Z"
        />
        <path
          d="M16 70Q36 74 58 70"
          stroke="#fa5143"
          strokeWidth="8"
          fill="none"
        />
        <path d="M13 27V80M61 27V80" />
        <Smile x={37} y={47} />
      </>
    ),
  },
  beliefs: {
    label: "First microphone",
    where: "My note",
    at: [1123, 615, 177, 300, 205, 97, 9, 5],
    silhouette: "M18 83L15 78L44 42C34 16 71 0 86 21Q104 49 67 59L25 90Z",
    color: "#9581ff",
    art: (
      <>
        <circle cx="66" cy="35" r="24" fill="#d9d4ff" />
        <path
          d="M47 22L76 51M54 16L85 45M54 45L75 23M62 52L83 30"
          strokeWidth="2"
          fill="none"
        />
        <path fill={ink} d="M50 16L85 51L80 56L45 21Z" />
        <path d="M44 42L67 59L59 65L38 50Z" fill={gold} />
        <path stroke="white" d="M26 77L40 60" />
        <path
          strokeWidth="4.8"
          d="M21 86Q36 99 48 86Q60 76 71 83"
          stroke="white"
          fill="none"
        />
        <path d="M21 86Q36 99 48 86Q60 76 71 83" fill="none" />
      </>
    ),
  },
  end: {
    label: "Love letter",
    where: "Say hi",
    at: [445, 433, 170, 148, 259, 89, -10, -11],
    silhouette: "M9 29H23Q24 6 50 19Q76 6 77 29H91V85H9Z",
    color: "#fff5d6",
    art: (
      <>
        <path fill="#ffddd9" d="M9 29L50 62L91 29Z" />
        <path d="M9 85L39 55M91 85L61 55" fill="none" />
        <path
          d="M50 57C45 53 20 41 24 26Q28 6 50 20Q72 6 76 26C80 41 55 53 50 57Z"
          fill="#ff506b"
        />
        <path d="M32 31q-1-9 8-9" stroke="white" strokeWidth="4" fill="none" />
        <path d="M20 78H34" stroke={blue} strokeWidth="5" />
      </>
    ),
  },
};
export function Cutout({ id }) {
  const s = souvenirs[id];
  return (
    <svg
      width="100"
      height="100"
      aria-hidden="true"
      viewBox="0 0 100 100"
      fill="none"
      stroke={ink}
      strokeWidth="3.3"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={s.silhouette} stroke="white" fill="white" strokeWidth="12" />
      <path d={s.silhouette} fill={s.color} />
      {s.art}
    </svg>
  );
}
