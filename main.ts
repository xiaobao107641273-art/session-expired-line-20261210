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

// The line. Setup states the notice; the punchline lands on the final words:
// the login screen does not trust that you are you, because the only suspect
// it can find types exactly like you do.
const LINE =
  "Your session has expired. Please log in again so we can make sure you're not the suspicious stranger who types exactly like you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
