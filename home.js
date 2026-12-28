const $ = s => document.querySelector(s), calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
// stamp
const SLIPS = [[7719, 28, 22, 28, "HOLD", "Right. 22 arrived, but it bills 28."], [2041, 40, 40, 40, "PAY", "Right. Everything billed has arrived."], [310, 15, 15, 18, "HOLD", "Right. 15 arrived, but it bills 18."]];
let n = 0, busy = false;
document.querySelectorAll(".stamp").forEach(b => b.onclick = () => {
  if (busy) return; busy = true; const s = SLIPS[n % 3], v = b.dataset.st, ok = v === s[4]; b.classList.add("go");
  setTimeout(() => { if (ok) { const i = $("#ink"); i.textContent = v === "PAY" ? "PAID" : "HELD"; i.style.color = v === "PAY" ? "#1f6b45" : "#a3271c"; i.classList.add("on"); } $("#say").textContent = ok ? s[5] : "The stamp refuses. Compare delivered with billed."; }, calm ? 0 : 290);
  setTimeout(() => { b.classList.remove("go"); if (!ok) { busy = false; return; } setTimeout(() => { n++; const t = SLIPS[n % 3]; $("#ink").classList.remove("on"); $(".slip strong").textContent = "Invoice " + t[0]; ["#o1", "#o2", "#o3"].forEach((q, i) => $(q).textContent = t[i + 1]); $("#say").textContent = "Next one. Hold it or pay it?"; busy = false; }, 2200); }, 520);
});
// breaker
const lev = $("#lev"), cov = $("#cov"), say = t => $("#say2").textContent = t; let live = false;
cov.onclick = () => { cov.classList.add("up"); cov.tabIndex = -1; lev.disabled = false; lev.focus({ preventScroll: true }); say("Now push the lever all the way up."); };
lev.oninput = () => { const on = +lev.value > 92; if (on !== live) { live = on; $("#lamp").classList.toggle("on", on); say(on ? "Live. Two deliberate moves, no accidents." : "Off again."); } };
lev.onchange = () => { if (!live) { lev.value = 0; say("Not far enough, so it springs back."); } else lev.value = 100; };
// rail
const rail = $("#rail"), go = d => rail.scrollBy({ left: d * (rail.firstElementChild.offsetWidth + 28), behavior: calm ? "auto" : "smooth" });
$("#pv").onclick = () => go(-1); $("#nx").onclick = () => go(1);
// 5% to 100% meter
const bars = document.querySelectorAll(".meter u"); let raf;
const meter = () => { const h = document.documentElement, p = Math.round(5 + 95 * Math.min(1, h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight))); $("#pc").textContent = p + "%"; bars.forEach((b, i) => b.classList.toggle("on", p >= (i + 1) * 10 - 5)); };
addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(meter); }, { passive: true }); meter();
