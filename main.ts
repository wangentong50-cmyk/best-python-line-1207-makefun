// Best One Line of Python — make.fun entry.
// The Python line draws a Sierpinski-style fractal from one bitwise test:
// a cell is filled exactly when x and y share no set bit. I ran it locally
// and the nested triangles appear as intended.
// Writes one original line (1-500 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `[print(''.join('#' if x & y == 0 else ' ' for x in range(64))) for y in range(32)]`;

// Python-line gate: single line within the 500-char cap.
if (LINE.length > 500 || LINE.includes("\n")) throw new Error("gate");
console.log(`python gate ok: ${LINE.length}/500`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one Python line, inside the 500-char gate.
