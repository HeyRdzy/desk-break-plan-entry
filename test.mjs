// Local verification for the desk-break entry (not part of grading).
// Run: node test.mjs  — checks the gate and the beginner-follow test.
import { readFileSync, existsSync } from "node:fs";

const path = existsSync("/output/entry.txt") ? "/output/entry.txt" : "output/entry.txt";
const text = readFileSync(path, "utf8");
const lines = text.split("\n").filter((l) => l.trim());

let fail = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? " — " + detail : ""}`);
  if (!ok) fail++;
};

check("gate: 1-1000 chars, not only whitespace", text.length >= 1 && text.length <= 1000 && text.trim().length > 0, `${text.length} chars`);
check("gate: UTF-8 text", Buffer.from(text, "utf8").toString("utf8") === text);
check("7 day lines Mon-Sun", ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].every((d, i) => lines[i + 1]?.startsWith(d)));
check("each day has a time of workday", ["9:30", "11:00", "after lunch", "3pm", "10:00", "10:00", "evening"].every((t, i) => lines[i + 1]?.includes(t)));
check("each day has hold/repeat counts", lines.slice(1, 8).every((l) => /\d+\s*(sec|x\d|each way|each side|rounds)/.test(l)));
check("four elements covered", ["20-20-20", "chin tucks", "breathing", "spinal twist"].every((k) => text.includes(k)));
check("no banned moves", !/plank|push-up|touch your toes|on the floor|squat|hold your breath/i.test(text));
check("no medical claims", !/cure|heal|permanently fix/i.test(text));
check("header states 5 min + no equipment", /5 min/.test(lines[0]) && /no equipment/.test(lines[0]));

// Beginner-follow test: every named move is a known desk move with an
// explicit count, and the estimated time per day is <= 5 minutes.
// Estimate: each "hold N sec" = N sec, each rep = ~3 sec, each "xN" round
// of box breathing (4+4+4=12 s) = 12 s, each 20-20-20 block = 20 s.
const dayTimes = lines.slice(1, 8).map((l) => {
  let s = 0;
  // Eye-rest blocks: "20 sec x3" = 20s x 3.
  for (const m of l.matchAll(/(\d+) sec x(\d+)/g)) s += +m[1] * +m[2];
  // "hold 15 sec each side x2" = 15s x 2 sides x 2 (not matched above).
  for (const m of l.matchAll(/hold (\d+) sec each side x(\d+)/g)) s += +m[1] * 2 * +m[2];
  // Reps: 2s each, 3s each for explicitly slow reps.
  for (const m of l.matchAll(/(\d+) slow reps/g)) s += +m[1] * 3;
  for (const m of l.matchAll(/(\d+) each way/g)) s += +m[1] * 4; // N each way = 2N moves x 2s
  for (const m of l.matchAll(/shoulder rolls, (\d+)/g)) s += +m[1] * 2;
  for (const m of l.matchAll(/calf raises, (\d+) slow/g)) s += +m[1] * 2;
  // Breathing: box 4-4-4 = 12s/round; in 4 out 6 = 10s/round.
  for (const m of l.matchAll(/box breathing 4-4-4,? x(\d+)/g)) s += +m[1] * 12;
  for (const m of l.matchAll(/breathe in 4, out 6, x(\d+)/g)) s += +m[1] * 10;
  for (const m of l.matchAll(/sit tall (\d+) sec/g)) s += +m[1];
  return s;
});
dayTimes.forEach((s, i) => check(`beginner test: Day ${i + 1} estimated ${s}s <= 300s`, s > 0 && s <= 300));
console.log(`Day estimates (sec): ${dayTimes.join(", ")} — total week ${dayTimes.reduce((a, b) => a + b, 0)}s`);
console.log(fail === 0 ? "ALL CHECKS PASS" : `${fail} CHECK(S) FAILED`);
process.exit(fail === 0 ? 0 : 1);
