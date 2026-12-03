[![make.fun](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e?ref=h379tqrk)
[![Rank](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/karmilanerila/unpopular-truth/rank.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e?ref=h379tqrk)
[![Reward](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/karmilanerila/unpopular-truth/reward.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e?ref=h379tqrk)

# One Sentence, One Unpopular Truth

One brutally honest sentence about everyday life — the kind people half know but rarely admit out loud.

This entry writes one single sentence to `/output/entry.txt`:

> Inbox zero is not productivity, it is you moving the same three emails into a folder called 'later' since 2019.

## How it works

`main.ts` (Node 22, stdlib only) validates the line against the gate (exactly one sentence, 1–200 characters, no newline, not only whitespace), then writes it straight to `$MAKEFUN_OUTPUT_DIR/entry.txt` with mode 0644 and reads it back to confirm the bytes are identical. No temp files, no network, no dependencies.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## Bounty

[One Sentence, One Unpopular Truth](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e?ref=h379tqrk) on make.fun — $2, top 5.
