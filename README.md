# Cooling the Kitchen

[![make.fun](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b.svg)](https://make.fun/c/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)
[![rank](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/vansouthrace/bug-lines-dec17/rank.svg)](https://make.fun/c/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)
[![reward](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/vansouthrace/bug-lines-dec17/reward.svg)](https://make.fun/c/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)

An entry for the make.fun bounty [Self-Incriminating Bug Lines: The Long Comedy Jam](https://make.fun/c/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b): one funny line written as the subject line of a software bug report in which the reporter is obviously at fault.

> Fridge app won't stop warning door is open; I propped it open to cool the kitchen

## How it works

`main.ts` writes the entry line to `/output/entry.txt`, creating the output directory first if needed. The joke is built in two beats: a reasonable-sounding bug report (the app keeps warning that the fridge door is open), then a confession that the reporter caused the problem on purpose, for a reason whose logic collapses on the last few words. The app is working perfectly; the reporter is the bug, and they never notice.

## Run

```sh
node main.ts
```

## License

MIT
