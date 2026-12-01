# oneliner-language-roast

[![make.fun](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)
[![rank](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/kampungamanah/oneliner-language-roast/rank.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)
[![reward](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/kampungamanah/oneliner-language-roast/reward.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)

One roast of a programming language, in a single line, entered in
make.fun's [One-Line Language Roast](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)
competition. The target is C++, and the joke punches at the language
itself: twenty ways to do everything, nineteen of them undefined
behavior, and the one way that worked is the one it deprecated.

## The entry

> C++: twenty ways to do everything, nineteen of them undefined behavior, and the twentieth deprecated.

## Running it

`main.ts` is the entrypoint. It keeps the line in one constant and writes
that constant — and nothing else — to `/output/entry.txt`, with no trailing
newline, so the file holds exactly the 101-character roast. It uses only
the Node standard library, takes no input, and produces byte-identical
output on every run.
