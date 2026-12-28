import { cafe, SHIFTS } from "./twins.js"; import { stage, $, verdict } from "./view.js";
const S = stage($("#c"), 44, 300, 170, 720, 560), LAST = [1, 3, 2, 3]; let staff = LAST.slice(), r = cafe(staff), t = 60, playing = false, prev = 0; const base = cafe(LAST);
const COL = ["#6a8fc7", "#c98a5a", "#8a77b5", "#5f9f86", "#c7667a"];
function draw() {
  S.clear(); S.box(-1, -1, -.2, 8.6, 6.6, .2, "#f0eee6"); S.box(-1, -1, 0, 8.6, .2, 1.7, "#e0835c"); S.text(3.3, -.8, .78, "", 14);
  S.box(5.9, -.5, 0, .9, .7, 1.2, "#8d877c");
  const n = r.at(t); for (let i = 0; i < n; i++) S.person(.5 + i * 1.5, .25, "#262624");
  S.box(-.3, .7, 0, 6.4, .7, .62, "#d8b48c");
  const here = r.log.filter(p => p.t <= t && t < (p.left ? p.out : p.end)), at = here.filter(p => !p.left && p.start <= t), q = here.filter(p => p.left || p.start > t);
  at.forEach(p => S.person(.5 + p.who * 1.5, 1.9, COL[Math.floor(p.t * 7) % 5]));
  q.slice(0, 18).forEach((p, i) => { const row = Math.floor(i / 6), c = i % 6; S.person(row % 2 ? .4 + (5 - c) * 1.05 : .4 + c * 1.05, 2.95 + row * .85, COL[Math.floor(p.t * 7) % 5]); });
  const h = Math.floor(t / 60) + 7, m = Math.floor(t % 60); $("#clk").textContent = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`; $("#q").textContent = q.length + (q.length === 1 ? " waiting" : " waiting");
}
function run() {
  r = cafe(staff); SHIFTS.forEach((_, i) => $("#n" + i).textContent = staff[i]); draw();
  const dw = r.walked - base.walked, dh = r.hours - base.hours, same = staff.every((v, i) => v === LAST[i]);
  verdict($("#v"), r.walked <= base.walked && !same || r.walked <= 12, `${r.walked} people walked out.`, `${r.served} served, ${r.wait.toFixed(1)} minutes average wait, ${r.hours} staff hours. ` + (same ? "This is last week's roster." : `Against last week: ${dw === 0 ? "same walkouts" : Math.abs(dw) + (dw < 0 ? " fewer" : " more") + " walkouts"}, ${dh === 0 ? "same hours" : Math.abs(dh) + (dh < 0 ? " fewer" : " more") + " hours"}.`));
}
document.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { const i = +b.dataset.s; staff[i] = Math.max(1, Math.min(4, staff[i] + +b.dataset.d)); run(); });
$("#time").oninput = e => { t = +e.target.value; draw(); };
const label = () => $("#play").textContent = playing ? "Pause" : "Play the day";
$("#play").onclick = () => { playing = !playing; if (playing && t >= 955) t = 0; label(); prev = performance.now(); if (playing) requestAnimationFrame(tick); };
function tick(now) { if (!playing) return; t += (now - prev) / 1000 * 22; prev = now; if (t >= 959) { t = 959; playing = false; label(); } $("#time").value = t; draw(); requestAnimationFrame(tick); }
$("#time").value = t; S.on(draw); run();
