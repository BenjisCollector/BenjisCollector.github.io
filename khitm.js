import { papers } from "./twins.js"; import { stage, $, kd, verdict } from "./view.js";
const S = stage($("#c"), 50, 320, 125, 720, 520);
function draw() {
  const r = papers(+$("#day").value); S.clear(); S.box(-.5, -.5, -.2, 7.6, 6, .2, "#f0eee6");
  r.staff.forEach((p, i) => { const a = (i % 4) * 1.8 + .1, b = Math.floor(i / 4) * 1.85 + .1, c = p.over ? "#c9402f" : p.soon ? "#e0a33c" : "#4f9a72";
    S.flat(a - .1, b - .1, 1.5, 1.5, p.over ? "#efc8c0" : p.soon ? "#f3dfb4" : "#dbe6d8", 0, 1.4); S.person(a + .3, b + .3, c); S.box(a + .3, b + .55, 0, .95, .5, .42, "#d8b48c", 1.6); S.box(a + .62, b + .66, .42, .34, .12, .26, "#262624", 1); });
  r.staff.forEach((p, i) => { if (p.over || p.soon) { const a = (i % 4) * 1.8 + .4, b = Math.floor(i / 4) * 1.85 + .4; S.tag(a, b, 1.35, (S.small ? "" : p.name + " ") + (p.over ? kd(p.fine) : `${p.left - +$("#day").value}d`), p.over ? "#a3271c" : "#ffd76a", p.over ? "#fff" : "#262624"); } });
}
function run() {
  const d = +$("#day").value, r = papers(d); $("#lo").textContent = d ? `${d} days from now` : "Today"; S.redraw();
  const next = r.staff.filter(p => !p.over).sort((a, b) => a.left - b.left)[0];
  verdict($("#v"), !r.expired, r.expired ? `${kd(r.total)} in fines so far.` : "Nobody has expired.", (r.expired ? `${r.expired} expired and unrenewed. ` : "") + (next ? `Next: ${next.name}, ${next.left - d ? "in " + (next.left - d) + " days" : "today"}.` : "All twelve have lapsed."));
}
$("#day").addEventListener("input", run); S.on(draw); run();
