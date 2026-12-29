// Reverse the lines of a file, byte for byte.
//
// Only LF (0x0A) ends a line. The input is never decoded as text: CR, BOM
// (U+FEFF), NUL, control characters and every multi-byte character stay
// exactly as bytes, so nothing can be trimmed, repaired or lost.
//
// Line rules:
//   - an empty file gives an empty file (still written)
//   - a trailing LF ends the last line; no extra empty line follows it
//   - a last line without an LF is still a line and gains one in the output
//   - every output line ends with exactly one LF
//
// One pass collects the start offset of every line, then the lines are
// copied back to front into a single preallocated Buffer and written with
// one writeFileSync. O(n) time, O(lines) offsets, no per-line allocation,
// so 1,000,000 lines / 10,000,000 bytes finish far inside the time limits.
//
// Grader mode (no arguments): read the only file /input/<id>.in and write
// /output/<id>.out. With a path argument, write the result to stdout.
const fs = require("node:fs");
const path = require("node:path");

const LF = 0x0a;

function reverseLines(buf) {
  const len = buf.length;
  if (len === 0) return Buffer.alloc(0);

  const endsWithLf = buf[len - 1] === LF;

  // Start offset of every line. After a trailing LF there is a start at
  // len, but that empty piece is not a line, so it is dropped.
  const starts = [0];
  let i = buf.indexOf(LF);
  while (i !== -1) {
    starts.push(i + 1);
    i = buf.indexOf(LF, i + 1);
  }
  if (endsWithLf) starts.pop();

  // The answer is as long as the input, or one byte longer when the last
  // line had no LF of its own.
  const out = Buffer.allocUnsafe(endsWithLf ? len : len + 1);
  let pos = 0;
  for (let k = starts.length - 1; k >= 0; k--) {
    const start = starts[k];
    const end =
      k + 1 < starts.length ? starts[k + 1] - 1 : endsWithLf ? len - 1 : len;
    if (end > start) {
      buf.copy(out, pos, start, end);
      pos += end - start;
    }
    out[pos++] = LF;
  }
  return out;
}

if (process.argv[2]) {
  process.stdout.write(reverseLines(fs.readFileSync(process.argv[2])));
} else {
  const name = fs.readdirSync("/input").find((n) => n.endsWith(".in"));
  const id = name.slice(0, -3);
  const answer = reverseLines(fs.readFileSync(path.join("/input", name)));
  fs.writeFileSync(path.join("/output", id + ".out"), answer);
}
