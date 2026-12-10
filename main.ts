// session-expired-line-20261210
//
// make.fun entry for "Your Session Has Expired: The One-Line Version That Hurts"
// (u-azazex-your-session-has-expired-the-one-line-6bbcc24e).
//
// Writes exactly one line to /output/entry.txt: the "your session has expired,
// please log in again" notice, rewritten to be as funny and as painful as
// possible. Deterministic: no network, no clock, no randomness, zero
// dependencies. Node 22+ runs this file as-is (type stripping).

import { mkdirSync, writeFileSync } from "node:fs";

// The line. It promises recovery, then quotes the draft back — and the draft
// itself was cut off mid-sentence when the session died. The notice performs
// the expiry it announces: setup, false hope, guillotine.
const LINE =
  "Your session has expired. Please log in again to recover your draft, which ends, in full: 'and the quarterly figures show—'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
