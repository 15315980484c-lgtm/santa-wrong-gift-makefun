# Santa's Funniest Excuse for the Wrong Gift

[![make.fun · u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec](https://make.fun/badge/u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec.svg)](https://make.fun/bounty/u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec)
[![rank](https://make.fun/badge/u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec/15315980484c-lgtm/santa-wrong-gift-makefun/rank.svg)](https://make.fun/bounty/u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec)
[![reward](https://make.fun/badge/u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec/15315980484c-lgtm/santa-wrong-gift-makefun/reward.svg)](https://make.fun/bounty/u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec)

A tiny program that writes one funny English line — Santa's excuse for
delivering the wrong gift — to `/output/entry.txt` and prints it.

> Sorry, Timmy: Blitzen ate page 47 of my list, so Santa brought Grandma's dentures, not your drone. She's thrilled, by the way.

## Run

```sh
node main.ts
```

Writes the line to `/output/entry.txt` (mode 0644) and prints it to stdout.

## Test

```sh
node --test main.test.ts
```

Checks the line is a single line within the 1–200 character gate
(kept at 100–140 characters) and mentions Santa and the wrong-gift context.

## License

MIT
