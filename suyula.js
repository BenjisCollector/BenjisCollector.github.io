import { cash, PAYDAYS } from "./twins.js"; import { stage, $, kd, verdict } from "./view.js";
const S = stage($("#c"), 10.5, 160, 205, 720, 520); let cur = null, raf;
const read = () => ({ open: +$("#open").value || 0, salaries: +$("#sal").value || 0, late: +$("#late").value, who: $("#who").value });
let shown = cash(read()).days.slice();
function draw() {
  S.clear(); const top = Math.max(12000, ...shown.map(Math.abs));
  S.flat(-1, -1, 46.5, 12.6, "#f0eee6");
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 30; i++) {
      const d = row * 30 + i, v = shown[d], pay = PAYDAYS.includes(d + 1), h = Math.max(.25, Math.abs(v) / top * 17);
      S.box(i * 1.5, row * 4.2, 0, 1.25, 2.4, h, v < 0 ? "#c9402f" : pay ? "#e0a33c" : "#4f9a72", 1.2);
    }
  }
  for (const d of PAYDAYS) if (shown[d - 1] < 0) S.tag(((d - 1) % 30) * 1.5 + .6, Math.floor((d - 1) / 30) * 4.2 + 1.2, d > 60 ? 4 : 9, "Day " + d + " short", "#a3271c");
  [["Month 1", 0], ["Month 2", 1], ["Month 3", 2]].forEach(([t, r]) => S.text(46.6, r * 4.2 + 1.6, 0, t, 14, "#262624", 600, "left"));
}
function run() {
  const q = read(), r = cash(q); $("#lo").textContent = q.late ? q.late + " days late" : "On time";
  const from = shown.slice(), t0 = performance.now(), ms = matchMedia("(prefers-reduced-motion:reduce)").matches ? 1 : 420; cancelAnimationFrame(raf);
  (function step(t) { const p = Math.min(1, Math.max(0, (t - t0) / ms)), e = 1 - (1 - p) ** 3; shown = r.days.map((v, i) => from[i] + (v - from[i]) * e); draw(); if (p < 1) raf = requestAnimationFrame(step); })(t0);
  const n = r.missed.length;
  verdict($("#v"), !n && r.low >= 0, n ? `Salaries short on day ${r.missed.join(" and ")}.` : r.low < 0 ? "Salaries covered, but cash runs out." : "Every payday is covered.", `Lowest point: ${kd(r.low)} on day ${r.lowDay}.` + (n ? " You have until then to chase the money or move a bill." : ""));
}
document.querySelectorAll("#f input,#f select").forEach(e => e.addEventListener("input", run)); S.on(draw); run();
