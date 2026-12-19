# @tayomi/cc-system-message

**A message from your Claude Code hook that gets seen: a header and a box, drawn in the terminal.**

```
⚠  my plugin · backend unreachable
╭────────────────────────────────────────────╮
│ localhost:8000 did not accept a connection │
├────────────────────────────────────────────┤
│ start it, then reload                      │
╰────────────────────────────────────────────╯
```

A hook speaks to the person at the terminal through `systemMessage`. This package draws that
message. Nothing else to install or wire.

## Install

```sh
npm i @tayomi/cc-system-message
```

## Use

```ts
import { notice } from "@tayomi/cc-system-message";

const systemMessage = notice("⚠  my plugin · backend unreachable", [
  "localhost:8000 did not accept a connection",
  null, // a divider
  "start it, then reload",
]);

process.stdout.write(JSON.stringify({ systemMessage }));
```

Colours are plain ANSI codes, and the box stays square around them:

```ts
import { sgr, RESET } from "@tayomi/utils/ansi";

const header = `${sgr("1;38;5;208")}my plugin · backend unreachable${RESET}`;
```

## API

| Export | What it does |
| --- | --- |
| `notice(header, rows)` | The header, then the rows in one box. A `null` row draws a divider. With no rows, the header stands alone. |
| `middleEllipsis(text, budget)` | Shortens a row that is too wide by folding its middle, so both ends of a path stay readable. |

## Good to know

- Inside a row, end bold or dim with `sgr("22")` and a colour with `sgr("39")`. A full reset
  (`sgr("0")`) there also cancels the colour Claude Code gives the line.
- Write `...` rather than `…` in a row: some screens draw `…` a column wider and the border shifts.

## License

MIT
