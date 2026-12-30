// CSV column count.
//
// Task (make.fun bounty "First to pass: CSV column count"):
//   The grader runs this program once per test case with no argument.
//   The input is the only file in the input directory, /input/<id>.in
//   (grade-local's process driver passes that directory as
//   MAKEFUN_INPUT_DIR instead), and the answer goes to
//   /output/<id>.out with the same <id> (MAKEFUN_OUTPUT_DIR likewise).
//   For local use, an optional first argument names an input file
//   whose counts are written to standard output instead; the grader
//   passes no argument, so that path never runs there.
//
//   For every input line, in order, write its field count as a plain
//   decimal integer followed by one LF. The comparison is byte for
//   byte, so no spaces, signs, leading zeroes or extra blank lines.
//
// Scanner rules, taken to the letter from the brief:
//   - A line ends at an LF and nowhere else. Every line, the last one
//     too, ends with an LF; no further line follows it. An empty line
//     may stand anywhere, first and last included, and has one field.
//   - A double-quote toggles the in-quotes flag wherever it stands,
//     not only at the start of a field, EXCEPT that a double-quote
//     immediately followed by another double-quote while inside
//     quotes consumes both as one literal quote and leaves the flag on.
//   - A comma while the flag is off ends the current field and starts
//     the next, so the field count is one more than the number of
//     outside-quote commas. An empty line therefore has one field.
//   - A quote that is never closed keeps the flag on to the end of its
//     line; the next line starts with the flag off again.
//   - Only U+002C (comma) and U+0022 (double-quote) mean anything.
//     Backslashes escape nothing, single quotes quote nothing, and
//     look-alike commas or quotation marks from other scripts are
//     ordinary characters.
//
// Why scan raw bytes instead of decoded text: the only bytes that
// mean anything are LF (0x0A), double-quote (0x22) and comma (0x2C),
// all ASCII. In UTF-8 every byte of a multi-byte character is at
// least 0x80, so no character of any script, no emoji, no byte-order
// mark and no combining mark can be mistaken for one of those three,
// and NUL or other control bytes are ordinary field content. One
// pass over the buffer therefore gives exactly the text scanner's
// answers, without decoding up to 12,000,000 bytes or splitting up
// to 500,000 lines into strings first. The first version of this
// program scanned decoded text line by line and passed every public
// example; this version keeps its logic and drops that overhead.

import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LF = 0x0a;
const QUOTE = 0x22;
const COMMA = 0x2c;

// Scan the whole input buffer once and return the answer text: one
// decimal field count per line, each followed by an LF.
function solve(buf) {
  const counts = [];
  let fields = 1; // one more than the outside-quote commas so far
  let inQuotes = false;
  for (let i = 0; i < buf.length; i++) {
    const byte = buf[i];
    if (byte === QUOTE) {
      if (inQuotes && buf[i + 1] === QUOTE) {
        // Doubled quote inside quotes: one literal quote, the flag
        // stays on, and both bytes are consumed. The lookahead can
        // never reach into the next line: an LF between the two
        // quotes would make buf[i + 1] an LF, not a quote.
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (byte === COMMA) {
      if (!inQuotes) fields++;
    } else if (byte === LF) {
      // End of a line: record its count and start the next line
      // with the flag off, however this line left it. An empty line
      // reaches here with fields still 1, as it should.
      counts.push(fields);
      fields = 1;
      inQuotes = false;
    }
    // Every other byte is part of the current field and changes
    // nothing, including blanks after a closing quote.
  }
  // The brief's files end with an LF after the last line, so nothing
  // is left over. If a file ever lacked that final LF, its last
  // partial line still counts as a line; an empty file has none.
  if (buf.length > 0 && buf[buf.length - 1] !== LF) {
    counts.push(fields);
  }
  return counts.length === 0 ? '' : counts.join('\n') + '\n';
}

function main() {
  // Local use only: node main.ts <file> prints that file's counts.
  const argPath = process.argv[2];
  if (argPath) {
    process.stdout.write(solve(readFileSync(argPath)));
    return;
  }
  const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  // The input directory holds exactly one file, <id>.in.
  const name = readdirSync(inputDir).find((entry) => entry.endsWith('.in'));
  if (!name) throw new Error(`no .in file in ${inputDir}`);
  const answer = solve(readFileSync(join(inputDir, name)));
  const outName = name.slice(0, -'.in'.length) + '.out';
  writeFileSync(join(outputDir, outName), answer);
}

main();
