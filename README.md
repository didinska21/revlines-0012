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
