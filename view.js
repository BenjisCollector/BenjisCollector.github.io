// Draws the models as isometric blocks on a canvas. Shared by every twin.
const INK = "#262624";
const shade = (h, k) => "#" + [1, 3, 5].map(i => Math.max(0, Math.min(255, parseInt(h.slice(i, i + 2), 16) * k | 0)).toString(16).padStart(2, "0")).join("");
export function stage(canvas, unit, ox, oy, W, H) {
  const x = canvas.getContext("2d"); let k = 1, dx = 0, dy = 0, css = 1; const fs = n => Math.max(n, 11 / css); // text never drops below 11px on screen
  const fit = () => { const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); canvas.width = r.width * d; canvas.height = r.height * d; k = Math.min(canvas.width / W, canvas.height / H); css = k / d; S.small = css < .65; dx = (canvas.width - W * k) / 2; dy = (canvas.height - H * k) / 2; };
  const P = (a, b, z = 0) => [ox + (a - b) * unit, oy + (a + b) * unit / 2 - z * unit];
  const poly = (pts, f, w = 2) => { x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.closePath(); x.fillStyle = f; x.fill(); if (w) { x.lineWidth = w; x.strokeStyle = INK; x.lineJoin = "round"; x.stroke(); } };
  const S = {
    clear() { x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, canvas.width, canvas.height); x.setTransform(k, 0, 0, k, dx, dy); },
    flat: (a, b, w, d, c, z = 0, l = 2) => poly([P(a, b, z), P(a + w, b, z), P(a + w, b + d, z), P(a, b + d, z)], c, l),
    box(a, b, z, w, d, h, c, l = 2) { const t = z + h; poly([P(a, b + d, z), P(a + w, b + d, z), P(a + w, b + d, t), P(a, b + d, t)], shade(c, .82), l); poly([P(a + w, b, z), P(a + w, b + d, z), P(a + w, b + d, t), P(a + w, b, t)], shade(c, .66), l); poly([P(a, b, t), P(a + w, b, t), P(a + w, b + d, t), P(a, b + d, t)], c, l); },
    person(a, b, c, head = "#e8c3a0", z = 0) { S.box(a - .16, b - .16, z, .32, .32, .55, c, 1.6); const p = P(a, b, z + .78); x.beginPath(); x.arc(p[0], p[1], unit * .2, 0, 7); x.fillStyle = head; x.fill(); x.lineWidth = 1.6; x.stroke(); },
    text(a, b, z, s, size = 13, c = INK, w = 600, al = "center") { const p = P(a, b, z); x.font = `${w} ${fs(size)}px Inter, sans-serif`; x.textAlign = al; x.fillStyle = c; x.fillText(s, ...p); },
    tag(a, b, z, s, bg, fg = "#fff") { const p = P(a, b, z); const f = fs(13), h = f * 1.6; x.font = `600 ${f}px Inter, sans-serif`; const w = x.measureText(s).width + f; x.fillStyle = bg; x.fillRect(p[0] - w / 2, p[1] - h / 2, w, h); x.lineWidth = 2; x.strokeStyle = INK; x.strokeRect(p[0] - w / 2, p[1] - h / 2, w, h); x.textAlign = "center"; x.fillStyle = fg; x.fillText(s, p[0], p[1] + f * .35); },
  };
  let draw = () => {}; const again = () => { fit(); draw(); };
  new ResizeObserver(again).observe(canvas); document.fonts?.ready.then(() => draw());
  return Object.assign(S, { on(f) { draw = f; again(); }, redraw: () => draw() });
}
export const $ = s => document.querySelector(s);
export const kd = n => (n < 0 ? "minus " : "") + "KD " + Math.abs(Math.round(n)).toLocaleString("en");
export function verdict(el, ok, head, body) { el.className = "verdict " + (ok ? "ok" : "bad"); el.innerHTML = ""; el.append(Object.assign(document.createElement("b"), { textContent: head }), body); }
