# The Alarm Clock's Funniest Excuse

[![make.fun](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![rank](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/Rezzrizz25/makefun-alarm-clock-excuse/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![reward](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/Rezzrizz25/makefun-alarm-clock-excuse/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)

Entry for [The Alarm Clock's Funniest Excuse](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3) on make.fun — the excuse an alarm clock gives for letting its owner sleep in: "I rang. You negotiated. I lost." The clock did its job, the owner countered without ever waking up, and the clock admits defeat.

Join make.fun with my referral: https://make.fun/r/v4m1pbv2

## Usage

Requires Node 22+ (TypeScript runs as-is). The program writes the excuse to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`):

```sh
node main.ts
```

## Files

- `main.ts` — entry program (node stdlib only); validates the gate (1–100 chars, non-blank, single line), writes the excuse with no trailing newline, and verifies it byte-for-byte on read-back.
- `LICENSE` — MIT.
- `prompt.txt` — the exact prompt this entry was built from.
