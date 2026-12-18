// Small cut-paper drawings shared by the drawer and the opened files.
const drawings = {
  sun: (
    <>
      <path
        d="m50 4 8 15 15-9-1 18 18-1-9 15 15 8-15 8 9 15-18-1 1 18-15-9-8 15-8-15-15 9 1-18-18 1 9-15-15-8 15-8-9-15 18 1-1-18 15 9Z"
        fill="#ffcf32"
        stroke="#ffcf32"
      />
      <g className="sun-face">
        <path d="M41 38v8m17-8v8M34 55c3 17 29 17 32 0" />
      </g>
    </>
  ),
  star: (
    <>
      <path
        fill="#ffd43d"
        stroke="#ffd43d"
        d="M51 7 64 37 96 38 71 59 80 91 50 73 21 91 29 59 4 38 37 37Z"
      />
      <path d="M41 40v7m17-7v7m-22 8q14 18 29 0" />
    </>
  ),
  heart: (
    <>
      <path
        fill="#ff5079"
        strokeLinejoin="miter"
        d="M6 28h10V17h22v10h10v9h5v-9h10V17h21v11h10v28H84v10H74v10H63v9H38v-9H27V66H16V56H6Z"
      />
      <path stroke="white" d="M20 42v-9h9" />
    </>
  ),
  cup: (
    <>
      <path d="M27 21H6Q6 50 34 51M73 21h21Q94 50 66 51" />
      <path
        fill="#ffd33d"
        d="M22 11H78Q78 56 56 62V75H67V84H33V75H44V62Q22 56 22 11Z"
      />
      <path fill="#ff5c83" d="M23 82h54v11H23z" />
      <path
        fill="#202024"
        strokeWidth="2"
        d="m50 21 4 9 11 2-8 7 2 10-9-5-9 5 2-10-8-7 10-2Z"
      />
    </>
  ),
  coffee: (
    <>
      <path d="M22 13h55l4 15H18Z" fill="#ffe8c8" />
      <path d="m21 31 8 59h44l6-59Z" fill="#fff" />
      <path d="M15 25h69v10H15Z" fill="#ffe8c8" />
      <path d="M21 46h58l-4 28H25Z" fill="#b3e1ad" />
      <path d="M40 54v4m19-4v4m-18 6q8 8 16 0" strokeWidth="3.5" />
    </>
  ),
  letter: (
    <>
      <path fill="#ffe287" d="M7 22h86v56H7Z" />
      <path d="m9 74 39-31 42 32" />
      <path fill="#fff5dc" d="m7 23 42 37 44-37Z" />
      <path
        fill="#ff537a"
        strokeWidth="3"
        d="M50 48c-15-17-24 6 0 17 24-11 15-34 0-17Z"
      />
    </>
  ),
  bolt: <path fill="#ffda38" d="m55 5-42 54 31-2-7 38 50-60-33 4L71 5Z" />,
  mic: (
    <>
      <path fill="#9485fa" d="M11 80 48 34 66 53 21 91Z" />
      <circle fill="#ff6f9f" cx="65" cy="34" r="26" />
      <path d="m46 16 38 36M32 69l7-8M12 20l12 10M35 5l2 9M8 45h12" />
    </>
  ),
  arrow: <path d="M17 9 87 50 56 58 75 83 59 93 41 65 22 89Z" fill="#5470ff" />,
  grade: (
    <>
      <path d="M17 6h49l17 17v70H17Z" fill="white" />
      <path fill="#ffdc54" d="M66 6v18h17" />
      <path stroke="#a7b6ff" d="M30 73h37m-37 9h23" />
      <path
        stroke="#ff466e"
        d="M30 59V30h10c12 0 10 12 1 13 13 2 11 16-1 16ZM31 43h9m23-6v16m-7-8h14"
      />
    </>
  ),
};

export default function Sticker({ name, className = "" }) {
  return (
    <svg
      className={`folio-sticker ${className}`}
      viewBox="0 0 100 100"
      aria-hidden="true"
      fill="none"
      stroke="#1c1c20"
      strokeWidth="5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {drawings[name]}
    </svg>
  );
}
