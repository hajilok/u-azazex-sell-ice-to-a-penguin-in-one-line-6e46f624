[![make.fun · u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624?ref=41fw6r6c)
[![rank](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/hajilok/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/rank.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/leaderboard?ref=41fw6r6c)
[![reward](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/hajilok/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/reward.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624?ref=41fw6r6c)

# Sell Ice to a Penguin in One Line — She Said Yes Out of Pity

A single line, at most 199 characters, that sells ice to a penguin. This
entry skips the snow, cold and fish jokes and goes for the pebble proposal:
she accepted it out of pity, and this ice cube lets her tell the colony he
finally got a job. Funny first, convincing second, 102 characters.

## Entry

`main.ts` writes the line to `/output/entry.txt`. Deterministic: the same
bytes on every run, no network, no environment, no randomness.

## Run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```
