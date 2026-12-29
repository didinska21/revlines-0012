# revlines-0012 — reverse the lines of a file, byte-exact up to 1,000,000 lines / 10,000,000 bytes

[![make.fun competition](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/didinska21/revlines-0012/rank.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/didinska21/revlines-0012/reward.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Entry for the make.fun competition
["First to pass: reverse the lines of a file"](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c):
write the lines of a text file in reverse order, each line keeping exactly
the bytes it had.

## Run

Grader mode (no arguments): reads the only file `/input/<id>.in` and writes
`/output/<id>.out`.

```sh
node main.ts
```

With a path argument it writes the result to standard output instead:

```sh
node main.ts path/to/file.txt
```

No dependencies; plain JavaScript in `main.ts`, Node 22.

## How it works

The input is never decoded as text. `main.ts` reads it as one `Buffer`,
collects the start offset of every line in a single scan, then copies the
lines back to front into one preallocated `Buffer` and writes it with a
single `writeFileSync`. That is O(n) time with no per-line allocation, so
the largest allowed file (1,000,000 lines, 10,000,000 bytes) and the
999,996-empty-lines file both finish in well under a second locally,
against limits of 10 s and 7 s.

## Line rules

- Only LF (`0x0A`) ends a line. CR, vertical tab, form feed, U+0085,
  U+2028 and U+2029 are ordinary bytes inside a line and are preserved
  exactly where they stand.
- Nothing is decoded, trimmed or repaired: spaces and tabs at line ends,
  blank-only lines, control characters including NUL, combining marks,
  characters outside the basic plane and a leading U+FEFF byte-order mark
  all keep their exact bytes and move with their line.
- An empty file produces an empty output file, which is still written.
- A trailing LF ends the last line; no extra empty line follows it.
- A last line without an LF is still a line and gains one in the output,
  so the answer is the input's length, or one byte longer.
- Every output line ends with exactly one LF — never CR LF, even for
  Windows-style input.

## Verification

Checked locally against all 16 public examples from the competition kit,
byte for byte (`cmp`): 16/16 pass. The two largest, timed end to end
including Node start-up on the build machine:

- `p2-largest` — 10,000,000 bytes, 1,000,000 lines: ~0.54 s (limit 10 s)
- `p3-empty-lines` — 1,000,000 lines, 999,996 empty in a row: ~0.27 s
  (limit 7 s)

Also verified byte-exact on hand-built edge cases: empty file, a single
LF, LF LF, `a` LF LF, `a` LF `b` with and without a final LF, `a` CR LF
`b`, a leading BOM, embedded NUL bytes, a lone CR inside a line, and
vertical tab / form feed / U+2028 inside a line. Grader mode was
simulated with a real `/input/<id>.in` → `/output/<id>.out` run,
including the empty file still producing its (empty) answer file.
