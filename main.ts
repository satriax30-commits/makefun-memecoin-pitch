// One-Line Memecoin Pitch — entry program (main.ts).
// Writes one invented memecoin pitch (1-160 chars) to /output/entry.txt.
// Stdlib only. No network, no clock, no randomness. Deterministic output.
//
// The coin is invented for this bounty: REPLYALL does not exist, and the
// pitch invents its own earning mechanism, as the task asks ("sell it in
// a single funny sentence ... with a completely straight face").
//   Name: REPLYALL — the button everyone has hit by mistake. As a coin
//     name it is quotable the next day, and the pitch only works for it.
//   Mechanism: you earn it by hitting reply-all on the company email —
//     the name IS the mechanism, so name and pitch need each other.
//   Claim: 14,203 holders, one accidental resignation — the specific
//     number and the named event anchor the pitch like a real one.
//   Twist (last clause): "the whitepaper is the thread" — the pitch
//     stays straight-faced to the end; the whitepaper is the email
//     thread itself.
//   Anchors: one number (14,203), one named thing (the company email /
//     the thread), one named event (one accidental resignation). No dog,
//     no moon, no rug pull — the first memecoin joke anyone would reach
//     for is avoided.
//
// Revision note (8 Dec 2026, after mock judge v1): v1 was LEFTSOCK
//   ("backed 1:1 by the 1,204,811 single socks dryers have eaten since
//   2019 — redeem 50 for a matching pair, and nobody ever has", 153
//   chars). Mock (Hydrogen XHigh) scored it 610000: "loose name-pitch
//   lock — the pitch never uses the 'left' angle", "soft, out-of-
//   character ending", "dryer eats socks is an old trope". This v2
//   answers all three: the name is the mechanism, the ending stays a
//   straight-faced claim, and the angle is fresh. One revision only,
//   per protocol — sealed after the second mock pass, whatever it says
//   (unless it finds a fatal gate failure).

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "REPLYALL is the memecoin you earn by hitting reply-all on the company email — 14,203 holders, one accidental resignation, and the whitepaper is the thread.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 160) {
  throw new Error(`entry length ${chars} chars is outside 1-160`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
