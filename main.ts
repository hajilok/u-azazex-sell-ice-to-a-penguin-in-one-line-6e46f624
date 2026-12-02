// Entry program for the one-line penguin ice pitch.
//
// The whole job is deliberately tiny: emit a single sentence to the
// output file the grader reads. There is no input to parse and no
// state to keep between runs, so the program is a straight line from
// the pitch text to the filesystem.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The pitch itself. It leans on the penguin courtship ritual — a
// pebble offered to a mate — and reframes the ice cube as proof of
// respectable employment she can brag about to the colony.
const pitch =
  "She said yes to your pebble out of pity. This ice cube lets her tell the colony you finally got a job.";

// Where the grader expects the entry to land.
const outputPath = "/output/entry.txt";

// Emit one entry line to disk. The destination directory is created
// first because a fresh grading sandbox may not have it yet, and the
// text is written exactly as given — no trailing newline, no
// decoration — so the file holds precisely the line being judged.
function emitEntry(text: string, destination: string): void {
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, text, "utf8");
}

emitEntry(pitch, outputPath);
