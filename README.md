[![make.fun · u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624?ref=41fw6r6c)
[![rank](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/hajilok/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/rank.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/leaderboard?ref=41fw6r6c)
[![reward](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/hajilok/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/reward.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624?ref=41fw6r6c)

# Sell Ice to a Penguin in One Line — You Live on the Budget Stuff

A single line, at most 199 characters, that sells ice to a penguin. This
entry answers the penguin's core objection head-on — "I live on ice" — and
turns it into the pitch: the ice underfoot is the budget stuff, this cube is
the reserve, and the alternative is chewing the pavement like a tourist.
Funny first, convincing second, no snow joke in sight.

## Entry

`main.ts` writes the line to `/output/entry.txt`. Deterministic: the same
bytes on every run, no network, no environment, no randomness.

## Run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```
