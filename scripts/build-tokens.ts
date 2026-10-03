import StyleDictionary from 'style-dictionary'
import type { TransformedToken } from 'style-dictionary/types'
import { tokens } from '../src/styles/tokens.ts'

const OUT_DIR = 'src/styles/generated/'
const HEADER = 'Do not edit directly. Generated from src/styles/tokens.ts by scripts/build-tokens.ts'

// Grupos cujo valor vira número no TS (spacing em rem, weights puros).
const NUMERIC_GROUPS = new Set(['spacing', 'font-weight'])

const isBreakpoint = (token: TransformedToken) => token.path[0] === 'breakpoint'

const valueOf = (token: TransformedToken) => String(token.$value ?? token.value)

// O Style Dictionary quebra chaves com ponto em níveis do path. Por isso `source` troca
// '.' por '_' e aqui o '_' volta a ser '-' (CSS) ou fica '_' (TS).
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

// Chaves inteiras do JS saem antes das demais ('0.5' viria depois do '8'): ordena spacing pelo número.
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
console.log(`tokens: generated tokens.css, index.ts, breakpoints.pcss in ${OUT_DIR}`)
