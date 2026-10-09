import { writeFile } from 'node:fs/promises'
import StyleDictionary from 'style-dictionary'
import type { TransformedToken } from 'style-dictionary/types'
import { darkThemes, themes, tokens } from '../src/styles/tokens/index.ts'

const OUT_DIR = 'src/styles/generated/'
const HEADER = 'Do not edit directly. Generated from src/styles/tokens/ by scripts/build-tokens.ts'

// Groups whose value becomes a number in TS (spacing in rem, plain weights).
const NUMERIC_GROUPS = new Set(['spacing', 'font-weight'])

const isBreakpoint = (token: TransformedToken) => token.path[0] === 'breakpoint'

const valueOf = (token: TransformedToken) => String(token.$value ?? token.value)

// Style Dictionary splits dotted keys into path levels. So `source` swaps '.' for '_',
// and here '_' goes back to '-' (CSS) or stays '_' (TS).
const kebab = (token: TransformedToken) => token.path.map((part) => part.replace(/_/g, '-')).join('-')

const pascal = (token: TransformedToken) =>
  token.path
    .map((part) => part.replace(/(^|[-_])(\w)/g, (_, sep, char) => (sep === '_' ? '_' : '') + char.toUpperCase()))
    .join('')

// DTCG: { group: { name: { $value } } }
const source = Object.fromEntries(
  Object.entries(tokens).map(([group, entries]) => [
    group,
    Object.fromEntries(Object.entries(entries).map(([name, $value]) => [name.replace(/\./g, '_'), { $value }])),
  ]),
)

// JS orders integer keys before the rest ('0.5' would come after '8'): sort spacing by number.
const ordered = (tokens: TransformedToken[]) => {
  const num = (t: TransformedToken) => Number.parseFloat(t.path[1].replace(/_/g, '.'))
  return tokens
    .map((t, i) => ({ t, i }))
    .sort((a, b) => {
      if (a.t.path[0] === 'spacing' && b.t.path[0] === 'spacing') return num(a.t) - num(b.t)
      return a.i - b.i
    })
    .map(({ t }) => t)
}

StyleDictionary.registerFormat({
  name: 'custom/css-vars',
  format: ({ dictionary }) =>
    `/* ${HEADER} */\n:root {\n${ordered(dictionary.allTokens).map((t) => `  --${kebab(t)}: ${valueOf(t)};`).join('\n')}\n}\n`,
})

StyleDictionary.registerFormat({
  name: 'custom/ts-pascal',
  format: ({ dictionary }) =>
    `/* ${HEADER} */\n\n${ordered(dictionary.allTokens)
      .map((t) => {
        const value = NUMERIC_GROUPS.has(t.path[0]) ? Number.parseFloat(valueOf(t)) : JSON.stringify(valueOf(t))
        return `export const ${pascal(t)} = ${value}`
      })
      .join('\n')}\n`,
})

StyleDictionary.registerFormat({
  name: 'custom/custom-media',
  format: ({ dictionary }) =>
    `/* ${HEADER} */\n${dictionary.allTokens.map((t) => `@custom-media --${kebab(t).replace(/^breakpoint-/, '')} ${valueOf(t)};`).join('\n')}\n`,
})

const sd = new StyleDictionary({
  tokens: source,
  log: { verbosity: 'silent' },
  platforms: {
    css: {
      buildPath: OUT_DIR,
      files: [{ destination: 'tokens.css', format: 'custom/css-vars', filter: (t) => !isBreakpoint(t) }],
    },
    ts: {
      buildPath: OUT_DIR,
      files: [{ destination: 'index.ts', format: 'custom/ts-pascal' }],
    },
    pcss: {
      buildPath: OUT_DIR,
      files: [{ destination: 'breakpoints.pcss', format: 'custom/custom-media', filter: isBreakpoint }],
    },
  },
})

await sd.buildAllPlatforms()

// Theme overrides: one `[data-theme]` block each, then the dark sets under `[data-mode='dark']`.
// Same variable names as `:root`, so the cascade swaps them. A dark block has one more attribute
// than its theme's light block, so it wins whatever the order.
const block = (selector: string, groups: Record<string, Record<string, string | number>>) => {
  const vars = Object.entries(groups).flatMap(([group, entries]) =>
    Object.entries(entries).map(([name, value]) => `  --${group}-${name.replace(/\./g, '-')}: ${value};`),
  )
  return `${selector} {\n${vars.join('\n')}\n}\n`
}
const themeBlocks = [
  ...Object.entries(themes).map(([theme, groups]) => block(`[data-theme='${theme}']`, groups)),
  ...Object.entries(darkThemes).map(([theme, groups]) => block(`[data-theme='${theme}'][data-mode='dark']`, groups)),
]
await writeFile(`${OUT_DIR}themes.css`, `/* ${HEADER} */\n${themeBlocks.join('\n')}`)

console.log(`tokens: generated tokens.css, themes.css, index.ts, breakpoints.pcss in ${OUT_DIR}`)
