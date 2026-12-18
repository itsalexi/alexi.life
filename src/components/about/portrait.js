// Portrait in the coordinate space of the public matcha photo. Keep the
// original file intact. Its silhouette doubles as a mask for the loupe.
const outline =
  "M 0 500 L 7 403 Q 12 364 34 343 Q 50 319 102 299 L 129 286 L 148 268 L 141 241 L 134 218 L 125 204 L 122 190 L 127 185 L 125 177 Q 107 155 110 136 L 109 146 Q 111 118 125 108 L 117 112 Q 137 83 157 78 L 149 78 Q 161 68 177 66 L 161 57 L 185 61 L 170 49 Q 190 49 201 65 L 198 56 L 213 66 Q 244 58 263 79 L 255 68 Q 274 78 285 98 L 289 96 Q 304 116 304 140 L 309 132 L 302 162 L 306 159 L 292 186 Q 300 217 278 237 L 268 239 L 266 259 Q 282 261 294 285 L 338 290 L 341 301 Q 362 311 376 339 L 446 424 L 434 431 L 436 468 Q 475 482 435 569 L 470 591 L 470 628 L 55 628 Q 9 621 10 566 L 0 561Z";

const width = 470,
  height = 560;
const inks = { blue: "#334fff", night: "#8196ff" };
function surface(scale) {
  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = height * scale;
  const context = canvas.getContext("2d");
  context.scale(scale, scale);
  return context;
}

// Cache the print. Idle and offscreen portraits don't have a render loop.
function print(photo, mode, color) {
  const ctx = surface(3);
  const pixels = photo.getImageData(0, 0, width, height).data;
  const chars = "  .:;+*=x#%@";
  const step = mode === "type" ? 6 : 2.8;
  ctx.fillStyle = inks[color];
  ctx.font = "bold 8px monospace";
  ctx.textAlign = "center";
  for (let line = 0; line * step < height; line++) {
    const y = line * step;
    for (
      let x = line % 2 && mode !== "type" ? step / 2 : 0;
      x < width;
      x += step
    ) {
      const i = 4 * (Math.floor(y) * width + Math.floor(x));
      if (pixels[i + 3] < 128) continue;
      const luma =
        (pixels[i] * 0.27 + pixels[i + 1] * 0.62 + pixels[i + 2] * 0.11) / 255;
      const negative = color === "night";
      const ink = negative
        ? 0.23 + luma * 0.76
        : Math.max(0.03, 1.06 - luma * 1.08);
      if (mode === "type") {
        ctx.fillText(chars[Math.round(ink * (chars.length - 1))], x, y + 3);
      } else {
        ctx.beginPath();
        ctx.arc(x, y, step * 0.64 * ink ** 0.74, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  return ctx.canvas;
}

export function mountPortrait(canvas, img, mode, color) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const photo = surface(1);
  photo.save();
  photo.translate(0, -45);
  photo.clip(new Path2D(outline));
  photo.drawImage(img, 0, 0);
  photo.restore();
  const art = mode === "photo" ? photo.canvas : print(photo, mode, color);
  ctx.setTransform(3, 0, 0, 3, 0, 0);
  const reduce = matchMedia("(prefers-reduced-motion:reduce)");
  const target = { x: 183, y: 166, r: 0 };
  const pos = { ...target };
  let frame;
  function render() {
    frame = 0;
    let moving = false;
    for (const key of ["x", "y", "r"]) {
      const d = target[key] - pos[key];
      if (reduce.matches || Math.abs(d) < 0.4) pos[key] = target[key];
      else {
        pos[key] += d * 0.22;
        moving = true;
      }
    }
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(art, 0, 0, width, height);
    if (pos.r > 0 && mode !== "photo") {
      // In the middle the lens resolves to the original pixels. The edge
      // breaks into a staggered grid instead of a soft radial fade.
      ctx.save();
      ctx.beginPath();
      const { x, y, r } = pos;
      const edge = Math.max(0, r - 14);
      ctx.arc(x, y, edge, 0, Math.PI * 2);
      for (let i = Math.floor((x - r) / 7); i <= (x + r) / 7; i++) {
        for (let j = Math.floor((y - r) / 7); j <= (y + r) / 7; j++) {
          const d = Math.hypot(i * 7 - x, j * 7 - y);
          if (d >= edge - 6 && d < r - 7 + 7 * Math.sin(i * 47 + j * 82))
            ctx.rect(i * 7 - 3.6, j * 7 - 3.6, 7.2, 7.2);
        }
      }
      ctx.clip();
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(photo.canvas, 0, 0);
      ctx.restore();
    }
    if (moving) frame = requestAnimationFrame(render);
  }
  render();
  canvas.dataset.ready = "true";
  function move(e) {
    const box = canvas.getBoundingClientRect();
    target.x = ((e.clientX - box.left) / box.width) * width;
    target.y = ((e.clientY - box.top) / box.height) * height;
    if (!pos.r) {
      pos.x = target.x;
      pos.y = target.y;
    }
    target.r = 108;
    if (!frame) frame = requestAnimationFrame(render);
  }
  function leave() {
    Object.assign(target, { x: 183, y: 166, r: 0 });
    if (!frame) frame = requestAnimationFrame(render);
  }
  if (mode !== "photo") {
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerdown", move);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointercancel", leave);
  }
  return () => {
    cancelAnimationFrame(frame);
    canvas.removeEventListener("pointermove", move);
    canvas.removeEventListener("pointerdown", move);
    canvas.removeEventListener("pointerleave", leave);
    canvas.removeEventListener("pointercancel", leave);
  };
}
