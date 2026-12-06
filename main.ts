// One Line to Your Past Self Before That Trade.
//
// The warning you wish you could send back to yourself right before
// that one trade: don't buy $5,000 of that dog coin at 3 a.m. — by
// Friday it's worth $400 and you'll spend a month telling everyone
// you sold early.
//
// The program writes the single line to entry.txt in the output
// directory (see --out-dir, MAKEFUN_OUTPUT_DIR, OUTPUT_DIR, or
// /output by default), with no trailing newline. It never reads a
// file, never touches the network, and never rolls dice, so the
// bytes it writes are the same on every run.

import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "Don't buy $5,000 of that dog coin at 3 a.m. \u2014 by Friday it's worth $400 and you'll spend a month telling everyone you sold early.";

const LIMIT_LOW = 1;
const LIMIT_HIGH = 280;

function fail(message: string): number {
  process.stderr.write(message + "\n");
  return 1;
}

function destination(argv: string[]): string {
  const flagIndex = argv.indexOf("--out-dir");
  if (flagIndex !== -1 && flagIndex + 1 < argv.length) {
    return argv[flagIndex + 1];
  }
  return (
    process.env.MAKEFUN_OUTPUT_DIR ||
    process.env.OUTPUT_DIR ||
    "/output"
  );
}

function run(argv: string[]): number {
  const line: string = ENTRY;
  const size: number = line.length;
  if (size < LIMIT_LOW || size > LIMIT_HIGH) {
    return fail(`entry is ${size} characters, allowed ${LIMIT_LOW}-${LIMIT_HIGH}`);
  }
  if (line.trim() === "") {
    return fail("entry is blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    return fail("entry spans more than one line");
  }
  const folder: string = destination(argv);
  fs.mkdirSync(folder, { recursive: true });
  const target: string = path.join(folder, "entry.txt");
  fs.writeFileSync(target, line, { encoding: "utf-8" });
  // Read back what was written and confirm it is byte-identical to
  // the line, so a short or partial write can never pass silently.
  const written: string = fs.readFileSync(target, { encoding: "utf-8" });
  if (written !== line) {
    return fail("written entry does not match the line");
  }
  process.stdout.write(`saved ${size} characters to ${target}\n`);
  return 0;
}

process.exit(run(process.argv.slice(2)));
