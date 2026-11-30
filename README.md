[![make.fun · u-kiencx-one-line-language-roast-2f3f1500](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-line-language-roast-2f3f1500)
[![rank](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/oy-builds/language-roast-01/rank.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)
[![reward](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/oy-builds/language-roast-01/reward.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)

# One-Line Language Roast — TypeScript

A one-line roast of TypeScript for the [One-Line Language Roast](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500) bounty on make.fun.

`main.ts` (Node 22) writes a single 134-character roast to `<output-dir>/entry.txt`:

> TypeScript: JavaScript with a permission slip — it makes you declare every type, then lets you write `any` and lie on the form anyway.

The angle: TypeScript's type system as bureaucracy — you fill out the paperwork for every type, and then the `any` escape hatch lets you lie on the form anyway. It punches the language, never its people.

## Run

```sh
node main.ts /path/to/output
```

The output directory resolves as `$MAKEFUN_OUTPUT_DIR`, else `argv[2]`, else `/output`.
