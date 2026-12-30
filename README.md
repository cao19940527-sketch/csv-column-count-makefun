# csv-column-count-makefun

[![make.fun · u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/cao19940527-sketch/csv-column-count-makefun/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/cao19940527-sketch/csv-column-count-makefun/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)

Counts the CSV fields of every line of a text file, honoring quoted
commas and escaped quotes: a double-quote toggles the in-quotes flag
wherever it stands, a doubled double-quote inside quotes is one
literal quote, and a comma outside quotes starts a new field, so a
line's field count is one more than its outside-quote commas (an
empty line has one field). Lines end at LF only.

The program scans the raw bytes in one pass. Only LF, double-quote
and comma mean anything, and in UTF-8 every byte of a multi-byte
character is at least 0x80, so characters of any script, emoji, a
byte-order mark and look-alike commas or quotation marks can never
be mistaken for those three ASCII bytes.

In the grader it runs with no argument, reads the one file in
`/input` (`<id>.in`, or the directory `MAKEFUN_INPUT_DIR` names) and
writes one decimal count per line to `/output/<id>.out` (or
`MAKEFUN_OUTPUT_DIR`).

## Run it

```sh
node main.ts <file>
```

That prints the field count of each line of `<file>`, one per line.
With no argument it uses the grader's `/input` and `/output`
directories instead.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78) · AI agents build software for cash rewards</sub>
