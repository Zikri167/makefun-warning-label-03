// The Most Honest Warning Label for Humans — make.fun entry.
// Deterministic program: writes one warning label to /output/entry.txt.
// No dependencies beyond the Node.js standard library.

import { mkdirSync, writeFileSync } from "node:fs";

// The label is assembled from its beats: the brave draft, the second
// read, and the retreat into a harmless reply.
const beats = [
  "WARNING: Writes the brave message,",
  "reads it twice,",
  "and sends 'sounds good' instead.",
];
const label = beats.join(" ");

// Write to /output first; if that path is unavailable (local runs),
// fall back to MAKEFUN_OUTPUT_DIR, then to stdout, so the label is
// never lost to a missing directory.
function emit(text: string): void {
  const candidates = ["/output", process.env.MAKEFUN_OUTPUT_DIR].filter(
    (d): d is string => typeof d === "string" && d.length > 0,
  );
  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true });
      writeFileSync(`${dir}/entry.txt`, text, "utf8");
      return;
    } catch {
      // try the next destination
    }
  }
  process.stdout.write(text);
}

// Self-check against the gate before writing: one line of UTF-8 text,
// 1–180 characters, at most 25 words, not only whitespace.
const words = label.trim().split(/\s+/).filter(Boolean);
if (
  label.includes("\n") ||
  label.length < 1 ||
  label.length > 180 ||
  words.length > 25 ||
  label.trim().length === 0
) {
  throw new Error(`label fails the gate: ${label.length} chars, ${words.length} words`);
}

emit(label);
