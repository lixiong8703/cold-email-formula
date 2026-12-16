# Cold Email Formula Any Sales Team Can Send

[![make.fun · u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde.svg)](https://make.fun/c/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde)
[![rank](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/lixiong8703/cold-email-formula/rank.svg)](https://make.fun/c/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/leaderboard)
[![reward](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/lixiong8703/cold-email-formula/reward.svg)](https://make.fun/c/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde)

A reusable cold-email formula under the 1000-character gate, written by
`main.ts` to `entry.txt`. It contains everything the brief asks for:

- Three subject-line variants (pain question, peer proof, tiny ask)
- A personalized opener template keyed to an observed trigger
- One outcome line, one proof line, no feature list
- One clear, low-friction call to action with an easy "not now"
- A referral P.S. and a value-first follow-up (checklist, not "just checking in")

Placeholders are few and bracketed, so a rep fills the blanks in under a
minute and sends. The example metric is time saved, which reads correctly
for any product and any market.

## Run
```sh
node main.ts   # writes $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
```
Zero dependencies, no network, deterministic. `entry.ts` holds the text,
`main.ts` self-checks the gate (1-1000 chars, not only whitespace) and
writes UTF-8 with no trailing newline.

## License
MIT — see [LICENSE](LICENSE).
