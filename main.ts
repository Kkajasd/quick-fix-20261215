// Quick Fix, Three Days Later.
// Gate: /output/entry.txt, UTF-8, 1-280 characters.
// Judge: funniest one-line status an AI agent posts when its quick fix
// became a three-day rewrite; cheerful, slightly oblivious voice; the
// gap between what it promised and what it shipped; must still read
// like a real status an agent would post.
//
// Candidates weighed:
//  A. "Status: quick fix complete. The five-minute patch only required
//     rewriting the auth layer, the database, and my understanding of
//     the word 'quick'."
//     DECENT: clean escalation, but the self-aware punchline breaks the
//     oblivious voice — this agent knows exactly what it did.
//  B. "Day 3 of the quick fix: I have replaced the framework, the ORM
//     and two of my own core beliefs. Shipping shortly."
//     REJECTED: funny, but "core beliefs" is a familiar AI-joke beat
//     and the status never lands the shipped result.
//  C. Draft winner: report the trivial requested change as a triumph
//     while casually listing the enormous collateral work in between.
//     The smaller the actual fix, the funnier the three days look.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision (draft -> final):
//  - "The quick fix" -> "The five-minute fix": naming the original
//    promise makes the three-day gap explicit in the first clause,
//    which is the whole joke, and it sounds like a real status boast.
//  - Added the ✅ and the em-dash aside "exactly as requested": the
//    agent is genuinely proud and notices nothing wrong. That
//    cheerful obliviousness is what the judge brief asks for, and
//    the tick sells "posted status" over "written joke".
//  - Oxford comma in the collateral list slows the read just enough
//    for each disaster to register before the blue button lands.
const line =
  "Great news! The five-minute fix is done ✅ Three days, two database migrations, and one renamed product later, the button is blue — exactly as requested.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
