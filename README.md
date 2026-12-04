# Seven-Day Desk-Break Plan

[![make.fun](https://make.fun/badge/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![make.fun](https://make.fun/badge/entry/u-kiencx-seven-day-desk-break-plan-ca8b5309)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![make.fun](https://make.fun/badge/build/u-kiencx-seven-day-desk-break-plan-ca8b5309)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)

SPDX-License-Identifier: MIT

A seven-day desk-break plan for office workers: one short routine a day,
five minutes or less, no equipment, at your desk. Each day names the exact
moves, how long to hold or repeat them, and when in the workday to do them —
stretches, eye rest (the 20-20-20 rule), posture work and a breathing reset,
spread across the week. Every move is gentle, seated or standing at the desk,
with no floor work, no risky positions and no medical claims.

## How it works

`main.ts` holds three candidate plans and scores each against a strict rubric
mirroring the published judge criteria, in order: (1) on-subject 7-day plan
covering all four elements, (2) safety of every move, (3) specificity of each
day, (4) beginner-followable in ≤5 minutes a day, (5) real desk-strain relief.
The strict winner is written to `/output/entry.txt`.

```sh
node main.ts        # writes /output/entry.txt (994 chars)
node test.mjs       # local gate + beginner-follow verification
```

## Entry

```
7-Day Desk-Break Plan: 5 min, no equipment.
Mon 9:30 — Eyes + neck: 20-20-20 rule, look 20 ft away 20 sec x3; slow neck rolls, 5 each way; chin tucks, hold 3 sec x8.
Tue 11:00 — Shoulders + posture: shoulder shrugs, 10 slow reps; shoulder-blade squeezes, hold 5 sec x8; sit tall 30 sec, shoulders back, chin level.
Wed after lunch — Breath + spine: box breathing 4-4-4 x4; seated spinal twist, hold 15 sec each side x2.
Thu 3pm — Eyes + wrists: 20-20-20, 20 sec x3; wrist circles, 10 each way; finger spreads, hold 5 sec x5; calf raises, 10 slow.
Fri 10:00 — Chest + posture: clasp hands behind back, hold 15 sec x2; shoulder rolls, 10.
Sat 10:00 — Full reset: neck rolls, 5 each way; seated twist, hold 15 sec each side x2; box breathing 4-4-4 x4.
Sun evening — Gentle close: shoulder shrugs, 10 reps; wrist circles, 10 each way; breathe in 4, out 6, x5.
Tips: hold your desk for calf raises; if dizzy, swap neck rolls for half-circles; skip any move that pinches — gentle stretch, never pain.
```

Competition: https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309
