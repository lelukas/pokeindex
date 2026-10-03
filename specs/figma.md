# Figma

How to read the design with [figma-local](https://www.npmjs.com/package/figma-local)
(the `fig` CLI) and turn it into components. Read this before implementing any
screen or component from the mockups.

## Setup

`fig` talks to Figma Desktop through a local plugin, with no API key.

1. Open the design file in Figma Desktop.
2. Run `fig connect --safe` and start the "Figma Local" plugin.
3. The plugin widget shows a green dot and "Connected".

`fig status` crashes in the current version. Skip it and use `fig read` to check
the connection.

## The design file

File: `2025_FEE_Take_Home_Exercise`, page **Final Mockups** (`16:1713`).

| Node                         | Id        | Notes                                       |
| ---------------------------- | --------- | ------------------------------------------- |
| Primary Button               | `16:4607` | Load More, default and hover                |
| icon buttons                 | `16:4513` | Mode Toggle (square) and Add to Team (round) |
| icons                        | `16:4454` | Component set, 16px and 20px icons          |
| Tablist                      | `37:5878` | Component set                               |
| type                         | `38:6559` | Type badge component set                    |
| filter_tags                  | `40:7803` | Filter chips component set                  |
| Theme Dropdown               | `16:4507` | Frame. The component is `16:5760`           |
| Cards                        | `97:1908` | Card states                                 |
| Modal_Stats / About / Moves  | `16:2166`, `16:2413`, `16:2690` | One frame per modal tab       |
| Dashboard                    | `16:4618` | Full page layout                            |

A Figma link `...?node-id=16-4513` maps to the id `16:4513`.

## Reading a node

**Structure and rough values.** Prints the layer tree with size, radius and fills:

```bash
fig read --link "https://www.figma.com/design/<file>/<name>?node-id=16-4513"
```

**Exact values.** `fig read` does not show strokes, effects, padding or fonts. Run a
script with `fig eval -f <file>.js` (it runs in the Figma plugin context, so use
`figma.getNodeByIdAsync` and `return` a string):

```js
const hex = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
const n = await figma.getNodeByIdAsync('16:3512');
return JSON.stringify({
  fills: n.fills.map(f => hex(f.color)),
  strokes: n.strokes.map(s => hex(s.color)), strokeWeight: n.strokeWeight,
  radius: n.cornerRadius,
  padding: [n.paddingTop, n.paddingRight, n.paddingBottom, n.paddingLeft],
  effects: n.effects,
});
```

Gotchas in the `eval` context:

- `TextDecoder` and `TextEncoder` do not exist.
- `componentPropertyDefinitions` throws on a component that is a variant. Read it
  from the component set instead.

**Screenshot.** Export the node to compare against the browser later:

```bash
fig export screenshot --node 16:4513 -o /tmp/icon-buttons.png -s 3
```

Write scripts and screenshots outside the repository.

## Hover and variants

Variants are named like `variant=1,:hover=true`. Each state is a separate component,
so diff the default and hover components to find what changes (usually `fill`,
`stroke` and the icon color).

## Icons

The design uses [Lucide](https://lucide.dev) icons. A 16px icon with a 1.33px stroke
is Lucide's default 2px stroke on its 24px grid, scaled.

- Use `@lucide/vue` and `<Icon :size="16" />`. Do not copy SVGs from Figma.
- Icons take their color from `currentColor`, so hover colors are plain CSS on the
  parent.
- Check each icon against lucide.dev before using it. If it does not exist there,
  export its SVG with `await node.exportAsync({ format: 'SVG_STRING' })` and keep it as
  a component under `src/components/icons/`.

## From Figma to code

- Use tokens, not raw values. Figma colors, radii and spacing map to the tokens in
  `src/styles/tokens.ts`. See [css.md](css.md) for the full rules.
- Figma paddings include the 1px border. Subtract it before choosing a spacing token.
- If a Figma value has no token, check whether it should become one before using
  `rem`.
- Name the Figma style in the token comment (`// Figma: Royal Blue`) when adding one.

## Verifying

Before committing a component, run it in the dev server and compare the computed
size and colors against the Figma node. Check every state in the design (default,
hover). Add `:focus-visible` and `:disabled` even though the design omits them, and
say so in the commit or the summary.
