// The three models. Pure functions, no page code, so test.mjs can check them.
// Kuwait residency fine: KD 2 a day for the first 30 days, KD 4 a day after, at most KD 1,200.
export const fine = d => d <= 0 ? 0 : Math.min(1200, Math.min(d, 30) * 2 + Math.max(0, d - 30) * 4);

export const STAFF = [["Salem",6],["Maria",19],["Rajesh",27],["Huda",34],["Omar",48],["Joy",55],["Imran",63],["Lina",71],["Anil",80],["Noura",92],["Tariq",101],["Grace",118]].map(([name, left]) => ({ name, left }));
export function papers(day, staff = STAFF) {
  const s = staff.map(p => ({ ...p, over: Math.max(0, day - p.left), soon: p.left >= day && p.left - day <= 14 })).map(p => ({ ...p, fine: fine(p.over) }));
  return { staff: s, expired: s.filter(p => p.over).length, soon: s.filter(p => p.soon).length, total: s.reduce((a, p) => a + p.fine, 0) };
}

export const OWED = [["Hotel group",7200,12],["Clinic",3100,20],["Contractor",8400,38],["School",4600,50],["Hotel group",7200,68],["Contractor",8400,76]].map(([who, kd, due]) => ({ who, kd, due }));
export const PAYDAYS = [25, 55, 85];
export function cash({ open = 14000, salaries = 9500, late = 0, who = "All", owed = OWED } = {}) {
  const days = []; let bal = open;
  for (let d = 1; d <= 90; d++) {
    for (const o of owed) if (o.due + (who === "All" || who === o.who ? late : 0) === d) bal += o.kd;
    if (d % 30 === 1) bal -= 1800;                 // rent
    if (d % 30 === 10) bal -= 1500;                // suppliers
    if (PAYDAYS.includes(d)) bal -= salaries;
    days.push(bal);
  }
  const low = Math.min(...days);
  return { days, low, lowDay: days.indexOf(low) + 1, missed: PAYDAYS.filter(d => days[d - 1] < 0) };
}

// Coffee shop, 07:00 to 23:00. Customers arrive at random, one barista serves one at a time.
export const SHIFTS = [["Morning", 7, 11], ["Midday", 11, 16], ["Evening", 16, 20], ["Late", 20, 23]];
const RATE = [38, 62, 55, 30, 20, 22, 26, 22, 18, 24, 34, 44, 58, 66, 52, 30]; // customers an hour
const rng = s => () => ((s = Math.imul(s ^ s >>> 15, 1 | s) + 0x6D2B79F5 | 0), ((s ^ s >>> 14) >>> 0) / 4294967296);
function arrivals(seed) {
  const r = rng(seed), out = []; let t = 0;
  while (t < 960) { t += -Math.log(1 - r()) * 60 / 66; if (t < 960 && r() < RATE[Math.floor(t / 60)] / 66) out.push({ t, len: 1.1 + r() * 1.6, patience: 5 + r() * 6 }); }
  return out;
}
export const PEOPLE = arrivals(20261228);
export function cafe(staff) {
  const at = t => staff[SHIFTS.findIndex(([, a, b]) => t / 60 + 7 >= a && t / 60 + 7 < b)] ?? 0;
  const free = Array(6).fill(0), log = []; let wait = 0, served = 0, walked = 0;
  for (const p of PEOPLE) {
    let best = -1, start = Infinity;
    for (let i = 0; i < at(p.t); i++) if (Math.max(p.t, free[i]) < start) { start = Math.max(p.t, free[i]); best = i; }
    if (best < 0 || start - p.t > p.patience) { walked++; log.push({ t: p.t, out: Math.min(p.t + p.patience, start), left: true }); continue; }
    free[best] = start + p.len; served++; wait += start - p.t; log.push({ t: p.t, start, end: free[best], who: best });
  }
  const hours = SHIFTS.reduce((a, [, s, e], i) => a + (e - s) * staff[i], 0);
  return { log, served, walked, wait: served ? wait / served : 0, hours, at };
}
