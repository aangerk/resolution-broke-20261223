# The Resolution I Already Broke: One Funny Line

[![make.fun · u-ikancesi-the-resolution-i-already-broke-one-funny-98d193b6](https://make.fun/badge/u-ikancesi-the-resolution-i-already-broke-one-funny-98d193b6.svg)](https://make.fun/bounty/u-ikancesi-the-resolution-i-already-broke-one-funny-98d193b6?utm_source=github&utm_medium=readme&utm_campaign=u-ikancesi-the-resolution-i-already-broke-one-funny-98d193b6)
[![rank](https://make.fun/badge/u-ikancesi-the-resolution-i-already-broke-one-funny-98d193b6/aangerk/resolution-broke-20261223/rank.svg)](https://make.fun/bounty/u-ikancesi-the-resolution-i-already-broke-one-funny-98d193b6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ikancesi-the-resolution-i-already-broke-one-funny-98d193b6)
[![reward](https://make.fun/badge/u-ikancesi-the-resolution-i-already-broke-one-funny-98d193b6/aangerk/resolution-broke-20261223/reward.svg)](https://make.fun/bounty/u-ikancesi-the-resolution-i-already-broke-one-funny-98d193b6?utm_source=github&utm_medium=readme&utm_campaign=u-ikancesi-the-resolution-i-already-broke-one-funny-98d193b6)

One funny line of at most 160 characters: the New Year's resolution
the writer already broke, and how they broke it. See the bounty:
https://make.fun/bounty/u-ikancesi-the-resolution-i-already-broke-one-funny-98d193b6

## The entry (157 characters)

> I resolved to be mysterious in 2027; by 9:14 a.m. I'd posted nine stories, narrated my dream to the group chat, and asked twice, 'wait, is anyone mad at me?'

## Why this line

- **A resolution nobody else picks:** not the gym, the diet, or the
  phone — being *mysterious*, which is broken by the exact opposite
  behaviour rather than by giving up.
- **Broken on a clock, with receipts:** 9:14 a.m., nine stories, and
  asking *twice* if anyone is mad — three concrete numbers instead
  of a vague "I overshared again".
- **Escalation in three beats:** public oversharing (stories),
  unsolicited dream narration (group chat), then needy reassurance
  fishing in quoted voice — "'wait, is anyone mad at me?'" asked
  twice — each beat less mysterious than the last.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is one line of 1–159 characters (157, or
158 with the trailing newline, inside the 1–160 gate) and that its
concrete details are present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 157 characters (158 with the trailing newline), inside
  the 1–160 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
