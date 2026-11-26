// u-rama-melon-make-the-ai-judge-laugh-302d0825 entry (Node 22, standard library only).
//
// A single one-line joke about office life, written to /output/entry.txt.
// The judge weighs: how true the observation is to office life, how
// surprising the turn is, how tight the line is, and how fresh it feels.
//
// Draft candidates:
// 1. (CHOSEN) My manager said "let's circle back" so often that our
//    roadmap is now legally classified as a roundabout.
// 2. The meeting could have been an email; the email could have been a
//    shrug; the shrug is now a recurring calendar invite.
// 3. My performance review said "exceeds expectations" — the
//    expectation was that I would quit by June.
// 4. I put "synergy" in the deck and got promoted; the deck now
//    presents itself to clients.
// 5. The office plant gets watered on a schedule, by an owner, with
//    visible growth — it is the best-managed project here.
// 6. We replaced the water cooler with a chat channel, and somehow the
//    gossip still arrives faster than the deploy.
//
// Why draft 1 wins: draft 2 opens on a stock joke ("could have been an
// email") that the judge has read a hundred times; draft 1 takes a
// fresher piece of office vocabulary — "circle back" — and follows it
// literally until the roadmap becomes a roundabout, a turn that is
// surprising, visual, and true to every office that plans in circles.
// Revision pass: "is now legally classified as" became "has been
// legally reclassified as" — the bureaucratic perfect tense makes the
// roadmap sound like it went through a committee, which is the joke.
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

const LINE =
  "My manager said \"let's circle back\" so often that our roadmap has been legally reclassified as a roundabout.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: 1 to 200 characters, one line, not only whitespace.
// Spread into an array so the count is in code points, not UTF-16 units.
const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > 200 || LINE.includes('\n') || !LINE.trim()) {
  console.error(`line fails the gate: ${codePoints} code points`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
// Written as UTF-8 with no trailing newline, so the file holds exactly the
// one-line entry and nothing else.
writeFileSync(`${outputDir}/entry.txt`, LINE, 'utf8');
