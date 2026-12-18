import { useEffect, useRef } from "react";

// A set of little margin drawings for the stories.
function Sun() {
  const face = useRef(null);
  useEffect(() => {
    if (
      !matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)")
        .matches
    )
      return;
    function look(e) {
      const node = face.current;
      if (!node?.ownerSVGElement) return;
      const { x, y, width } = node.ownerSVGElement.getBoundingClientRect();
      const dx = e.clientX - x - width / 2;
      const dy = e.clientY - y - width / 2;
      const scale = 6 / Math.max(120, Math.hypot(dx, dy));
      node.style.translate = `${dx * scale}px ${dy * scale}px`;
    }
    window.addEventListener("pointermove", look);
    return () => window.removeEventListener("pointermove", look);
  }, []);
  return (
    <svg className="ab-sun" viewBox="0 0 110 110" aria-hidden="true">
      <path
        className="ab-rays"
        fill="#ffce32"
        stroke="#ffce32"
        strokeLinejoin="round"
        strokeWidth="6"
        d="M55 4L64 21L81 11L81 30L100 29L91 46L107 54L90 64L100 81L80 79L81 99L64 89L55 106L46 90L29 99L30 80L10 81L20 64L4 55L20 46L11 29L30 31L29 11L46 21Z"
      />
      <g fill="#1d1d1f" ref={face}>
        <ellipse cx="45" cy="46" rx="3.6" ry="7.6" />
        <ellipse cx="65" cy="46" rx="3.6" ry="7.6" />
        <path
          d="M34 60C39 80 70 81 76 60"
          fill="none"
          stroke="#1d1d1f"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

const drawings = {
  ateneo: (
    <>
      <path fill="#fefefe" d="M15 5h50l18 18v70H15Z" />
      <path fill="#ffd34d" d="M65 5v18h18" />
      <path d="M30 73h36M30 83h18" stroke="#88adff" />
      <g fill="none" stroke="#ff5377" strokeWidth="6">
        <path d="M31 58V30h9q18 4 1 13 19 6 0 15H31m1-15h10M60 36v16m-8-8h16" />
      </g>
    </>
  ),
  weekends: (
    <>
      <path d="M25 17H5q0 32 26 32m42-32h21q0 32-26 32" fill="none" />
      <path
        fill="#ffce32"
        d="M21 8h58q0 49-24 54v14h10v10H35V76h10V62Q21 59 21 8Z"
      />
      <path d="M25 83h50v11H25z" fill="#ff6a86" />
      <path
        stroke="none"
        d="M49 18l5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1z"
      />
    </>
  ),
};

export default function Mark({ id }) {
  if (id === "hello") return <Sun />;
  return (
    <svg
      aria-hidden="true"
      className="ab-mark"
      viewBox="0 0 100 100"
      fill="#1b1b20"
      stroke="#1b1b20"
      strokeWidth="4.5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {drawings[id]}
    </svg>
  );
}
