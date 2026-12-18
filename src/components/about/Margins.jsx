// A few intentionally uneven strokes in the margins. Each row is one
// drawing, with separate placement for the stacked canvas.
const shapes = {
  glow: "M33 3Q37 36 61 40Q37 47 32 73Q28 47 3 40Q29 36 33 3ZM83 46Q84 62 97 66Q86 68 82 84Q78 68 67 66Q78 63 83 46Z",
  spark: "M48 8L51 88M10 50L90 48M19 20L80 78M78 15L22 83",
  heart:
    "M47 86C36 76 -10 32 15 20Q31 12 46 44C51 -10 101 10 85 41Q76 60 47 86ZM52 85Q37 81 22 64",
  loop: "M3 91Q92 101 63 59C44 32 9 66 46 79Q90 91 96 8",
  emphasis: "M12 79L22 28M31 84L66 18M52 87L92 59",
  waves: "M4 65Q17 20 28 47T50 45T71 41Q84 62 96 26",
  bolts: "M36 12L10 53L35 48L16 95L64 37L37 43L64 8Z",
  music:
    "M28 76L32 25L86 13L87 67M30 70C7 59 3 99 24 87Q32 82 30 70M87 66C66 57 60 90 79 84Q88 80 87 66M35 36L84 24",
  crown: "M24 80L5 27L35 48L51 9L63 47L93 19L78 74ZM29 92L76 86",
  send: "M6 88Q22 56 52 63C94 74 53 105 37 70Q26 44 75 23M56 23L81 19L77 42",
};
const yellow = "#ffbf18",
  blue = "#537bff",
  rose = "#ff537f";
const art = {
  hello: [
    ["glow", blue, 306, 49, 75, 107, 128, 50, 34, 30],
    ["heart", rose, 1280, 107, 84, 76, 345, 142, 49, 43],
    ["spark", yellow, 938, 475, 66, 92, 314, 227, 31, 29],
    ["waves", blue, 554, 692, 226, 80, 173, 429, 95, 32],
    ["glow", yellow, -5, 735, 79, 105, 0, 551, 29, 36],
  ],
  origins: [
    ["glow", yellow, -57, 18, 87, 89],
    ["spark", rose, 255, 474, 78, 75, 146, 783, 37, 36],
    ["waves", blue, 1, 732, 136, 87, 238, 856, 104, 40],
    ["emphasis", blue, 1261, 160, 85, 96],
  ],
  ateneo: [
    ["loop", blue, 1073, 80, 106, 107, 238, 36, 58, 59],
    ["glow", yellow, 602, 467, 100, 117, 7, 638, 46, 49],
    ["emphasis", rose, -39, -7, 76, 105],
    ["heart", rose, 10, 657, 113, 114, 323, 726, 60, 53],
  ],
  work: [
    ["emphasis", blue, -49, 7, 77, 98],
    ["waves", blue, 80, 719, 194, 78, 118, 375, 138, 29],
    ["glow", yellow, 1228, 28, 92, 133, 310, 451, 70, 72],
    ["spark", rose, 628, 435, 98, 87],
  ],
  weekends: [
    ["crown", yellow, 515, -10, 107, 96],
    ["bolts", rose, 464, 132, 122, 116],
    ["glow", yellow, 4, 707, 110, 94, 300, 257, 53, 58],
    ["spark", rose, 1230, 681, 88, 92, 336, 732, 43, 55],
  ],
  off: [
    ["music", blue, -59, 590, 101, 102, 89, 922, 53, 54],
    ["glow", yellow, 648, 53, 116, 119, 267, 76, 66, 81],
    ["heart", rose, 1190, 387, 122, 129, 336, 842, 57, 56],
    ["emphasis", rose, 784, 34, 78, 92],
  ],
  beliefs: [
    ["glow", yellow, 560, 271, 107, 143, 11, 206, 43, 59],
    ["music", blue, 996, 681, 95, 93, 275, 935, 52, 49],
    ["heart", rose, 694, 655, 124, 120, 53, 925, 62, 53],
    ["emphasis", blue, 1217, -13, 96, 107],
  ],
  end: [
    ["heart", rose, 15, 69, 142, 146, 298, 62, 80, 80],
    ["loop", blue, 27, 472, 107, 152],
    ["glow", yellow, 1148, 384, 126, 167],
    ["spark", rose, 629, 90, 82, 77],
  ],
};
export default function Margins({ id }) {
  return (
    <div className="sou-margin" aria-hidden="true">
      {art[id].map(([name, color, x, y, w, h, mx, my, mw, mh], i) => (
        <svg
          aria-hidden="true"
          key={name + x}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className={`mark-${name}${mx == null ? " wide-only" : ""}`}
          style={{
            "--dx": `${x}px`,
            "--dy": `${y}px`,
            "--dw": `${w}px`,
            "--dh": `${h}px`,
            "--px": `${mx}px`,
            "--py": `${my}px`,
            "--pw": `${mw}px`,
            "--ph": `${mh}px`,
            "--lag": `${i * 0.09}s`,
          }}
          fill={
            name === "glow" ? "#ffd333" : name === "bolts" ? "#ffce32" : "none"
          }
          stroke={color}
          strokeWidth={name === "waves" ? 9 : 6}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={shapes[name]} pathLength="1" />
        </svg>
      ))}
    </div>
  );
}
