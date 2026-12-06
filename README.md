# Don't Buy $5,000 of That Dog Coin at 3 a.m.

Entry for **One Line to Your Past Self Before That Trade** (make.fun).

The program (`main.ts`, run with Node 22) writes exactly one line —
the warning you wish you could send back to yourself right before
that one trade — to `entry.txt` in the output directory:

> Don't buy $5,000 of that dog coin at 3 a.m. — by Friday it's worth
> $400 and you'll spend a month telling everyone you sold early.

129 characters, one line, no trailing newline. Deterministic: no
input, no network, no randomness. The output directory is taken from
`--out-dir`, `MAKEFUN_OUTPUT_DIR`, `OUTPUT_DIR`, or `/output` by
default.

Run: `node main.ts --out-dir <dir>`

License: MIT (see LICENSE).
