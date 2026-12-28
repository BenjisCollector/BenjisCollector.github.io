import assert from "node:assert/strict";
import { fine, papers, cash, cafe, PEOPLE, STAFF } from "./twins.js";
assert.deepEqual([0, 1, 30, 31, 315, 900].map(fine), [0, 2, 60, 64, 1200, 1200]);
assert.equal(papers(0).total, 0); assert.equal(papers(7).total, 2); assert.equal(papers(400).expired, STAFF.length);
const on = cash(), late = cash({ late: 30 });
assert.equal(on.missed.length, 0, "on time, every payday is covered"); assert.ok(late.missed.length > 0, "30 days late breaks a payday");
assert.equal(on.days.length, 90); assert.equal(cash({ late: 5, who: "nobody" }).low, on.low);
for (const s of [[1,1,1,1],[2,1,2,2],[3,1,3,2]]) { const r = cafe(s); assert.equal(r.served + r.walked, PEOPLE.length); assert.ok(r.log.every(p => p.left || p.end > p.start && p.start >= p.t)); }
assert.ok(cafe([4,4,4,4]).walked < cafe([1,1,1,1]).walked);
for (const s of [[2,2,2,2],[2,1,3,2],[3,1,3,1],[2,1,2,2],[3,2,3,2]]) { const r = cafe(s); console.log(s.join(""), "served", r.served, "walked", r.walked, "wait", r.wait.toFixed(1), "hours", r.hours); }
for (const l of [0,5,10,15,20,30]) { const r = cash({ late: l }); console.log("late", l, "low", r.low, "day", r.lowDay, "missed", r.missed.join()); }
for (const w of ["Hotel group","Clinic","Contractor","School"]) { const r = cash({ late: 20, who: w }); console.log(w, r.low, r.missed.join()); }
console.log(papers(45), "ok");
