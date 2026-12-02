[![make.fun bounty](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624?ref=41fw6r6c)
[![rank](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/hajilok/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/rank.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/leaderboard?ref=41fw6r6c)
[![reward](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/hajilok/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/reward.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/leaderboard?ref=41fw6r6c)

# A Pebble, a Pity Yes, and One Respectable Ice Cube

This entry answers a deceptively simple brief: sell ice to a penguin
in a single line of at most 199 characters. The pitch avoids the
obvious cold, snow, and fish angles that most lines will reach for.
Instead it borrows the penguin courtship ritual, where a male offers
a pebble to his chosen mate, and twists it into a small domestic
comedy about pride, pity, and social standing in the colony.
The ice cube is not sold as refreshment at all; it is sold as
evidence — something his partner can point to when the neighbours
ask what he does all day. That reframing gives the penguin a motive
that has nothing to do with temperature and everything to do with
dignity — and a penguin who can finally hold his head up at the
rookery is a penguin who reaches for his wallet, which is what
makes the sale feel like it could genuinely land.

## How to run

Run the entrypoint with Node:

    node main.ts

The program creates the output directory if it is missing and writes
the one-line pitch to `/output/entry.txt`, exactly as written, with
no trailing newline or extra decoration.

## Approach

The implementation is intentionally minimal: a single TypeScript
file, no dependencies, no input, and no randomness, so every run
produces byte-identical output. All of the effort went into the
wording of the line itself — a clean setup, a sharp turn, and a
payoff that fits comfortably inside the character limit.
