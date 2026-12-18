// Local, short reactions follow real input as well as the guided cursor.
// Independent transforms leave the canvas controller in charge of pan/zoom.
export function mountReactions(root, signal) {
  const area = root.querySelector(".ac-vp");
  const fx = root.querySelector(".ac-fx");
  const visible = new IntersectionObserver(
    (entries) => {
      for (const e of entries)
        e.target.toggleAttribute("data-awake", e.isIntersecting);
    },
    { root: area },
  );
  for (const el of root.querySelectorAll(".ac-sec")) visible.observe(el);
  signal.addEventListener("abort", () => visible.disconnect());

  const reduced = matchMedia("(prefers-reduced-motion:reduce)");
  let tilt = null;
  let frame = 0;
  const rest = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    if (tilt) tilt.style.removeProperty("transform");
    tilt = null;
  };
  area.addEventListener(
    "pointermove",
    (e) => {
      if (
        reduced.matches ||
        e.pointerType !== "mouse" ||
        e.buttons ||
        !e.target.closest('[data-state="built"]')
      )
        return rest();
      const item = e.target.closest(
        ".ac-art,.ch-pass,.ch-camera,.ch-ticket,.ch-projection,.ch-stamp,.sou-paper,.ac-self .ac-sticker",
      );
      if (tilt !== item) rest();
      if (!item || frame) return;
      tilt = item;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const r = item.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        const scale = item.matches(".ch-pass,.sou-paper") ? 18 : 9;
        item.style.transform = `perspective(1100px) rotateX(${-y * scale}deg) rotateY(${x * scale}deg)`;
      });
    },
    { signal },
  );
  area.addEventListener("pointerleave", rest, { signal });
  signal.addEventListener("abort", rest);

  function stars(button, colors) {
    const r = button.getBoundingClientRect();
    const x = r.left + r.width * 0.5,
      y = r.top + Math.min(r.height * 0.5, 62);
    for (let i = 0; i < 8; i++) {
      const particle = document.createElement("span");
      particle.className = "sou-pop";
      const a = (i * 0.25 - 0.5) * Math.PI;
      const d = 35 + Math.random() * 49;
      Object.assign(particle.style, {
        left: `${x}px`,
        top: `${y}px`,
        background: colors[i % colors.length],
      });
      fx.appendChild(particle);
      const dx = Math.cos(a) * d,
        dy = Math.sin(a) * d - 26;
      const fly = particle.animate(
        [
          { opacity: 0, transform: "scale(.4)" },
          {
            opacity: 1,
            transform: `translate(${dx * 0.59}px,${dy * 0.79}px) scale(1.15) rotate(58deg)`,
            offset: 0.32,
          },
          {
            opacity: 0,
            transform: `translate(${dx}px,${dy + 11}px) scale(.12) rotate(132deg)`,
          },
        ],
        { duration: 510 + Math.random() * 210, easing: "ease-out" },
      );
      fly.onfinish = () => particle.remove();
    }
  }
  area.addEventListener(
    "click",
    (e) => {
      if (reduced.matches) return;
      const b = e.target.closest("button");
      if (!b) return;
      if (b.matches(".qpi-row button")) {
        const pen = b.closest(".ch-book").querySelector(".ch-pencil");
        const row = Array.from(
          b.closest(".ch-book").querySelectorAll(".qpi-row button"),
        ).indexOf(b);
        const y = -291 + row * 70;
        pen.getAnimations().forEach((animation) => {
          animation.cancel();
        });
        pen.animate(
          [
            { translate: "0px 0px", rotate: "10deg" },
            { translate: `-72px ${y}px`, rotate: "17deg", offset: 0.36 },
            { translate: `-53px ${y + 9}px`, rotate: "16deg", offset: 0.46 },
            { translate: `-28px ${y - 16}px`, rotate: "16deg", offset: 0.57 },
            { translate: "0px 0px", rotate: "10deg" },
          ],
          { duration: 700, easing: "ease-in-out" },
        );
        stars(b, ["#ffcb27", "#5470ff"]);
      } else if (b.matches(".ch-signal")) {
        const on = b.getAttribute("aria-pressed") === "false";
        const stamp = b.closest("[data-sec]").querySelector(".ch-ticket");
        if (on) {
          const start = b.getBoundingClientRect(),
            end = stamp.getBoundingClientRect();
          const ping = document.createElement("b");
          ping.className = "sou-report";
          ping.textContent = "✓";
          const x = start.left + start.width * 0.75,
            y = start.top + start.height * 0.5;
          const dx = end.left + end.width / 2 - x,
            dy = end.top + end.height * 0.5 - y;
          Object.assign(ping.style, { left: `${x}px`, top: `${y}px` });
          fx.appendChild(ping);
          const path = ping.animate(
            [
              { transform: "scale(.2)" },
              {
                transform: `translate(${dx * 0.29}px,${dy * 0.48 - 73}px) rotate(-10deg) scale(1.24)`,
                offset: 0.47,
              },
              { transform: `translate(${dx}px,${dy}px) scale(1)` },
              { transform: `translate(${dx}px,${dy}px) scale(.3)`, opacity: 0 },
            ],
            { duration: 940, easing: "cubic-bezier(.36,0,.22,1)" },
          );
          path.onfinish = () => ping.remove();
        }
      } else if (
        b.matches(
          ".ac-self,.sou-peel,.ch-stamp,.ch-shutter,.ch-turn,.crt-game-hit,.ch-employers button",
        )
      ) {
        stars(b, ["#ffca2d", "#ff5488", "#4a83ff", "#76ca8e"]);
      }
    },
    { signal },
  );
}
