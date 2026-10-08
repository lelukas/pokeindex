# AGENTS.md

Instructions for AI agents working in this repository. Keep this file short:
detailed rules live in `specs/` and are linked below.

## Stack

- Vue 3 (`<script setup>`) + TypeScript + Vite
- Plain CSS with PostCSS (global-data, mixins, nested, preset-env) and Style Dictionary
  for design tokens. No component library.

## Commands

| Command            | What it does                                        |
| ------------------ | --------------------------------------------------- |
| `npm run tokens`   | Generate `src/styles/generated/` from `tokens/`      |
| `npm run dev`      | Run `tokens`, then start the dev server             |
| `npm run build`    | Run `tokens`, type-check, then build for production |

## Repository layout

```
specs/             Detailed instructions for agents (see below)
scripts/           Build scripts (token generation)
src/
  api/             PokéAPI calls
  components/
    icons/         AppIcon (line icons, or pixel icons in the Gold theme) and PixelIcon
    modals/        Pokémon details dialogs, one folder per theme (default/, sword/, gold/),
                   with the tab list and the composables only the dialogs use
  composables/     Composables shared by the app
  styles/
    tokens/        Single source of truth for design tokens: base.ts, and one file
                   per theme in themes/
    global.css     Reset and base styles
    mixins.pcss    Reusable layout mixins
    generated/     Build output. Gitignored, never edit by hand
  types/
  utils/           Small helpers
```

## Specs

Read the relevant spec before working in its area.

| Spec                                 | Covers                                  | Status  |
| ------------------------------------ | --------------------------------------- | ------- |
| [specs/commits.md](specs/commits.md) | Commit messages, scope, and git rules   | Ready   |
| [specs/css.md](specs/css.md)         | CSS conventions, tokens, responsiveness | Ready   |
| [specs/figma.md](specs/figma.md)     | Reading the design with `fig`, icons    | Ready   |

## Ground rules

- Do not commit, push, amend, or force-push unless explicitly asked.
- Never edit `src/styles/generated/`. Change `src/styles/tokens/` and run `npm run tokens`.
- Do not add dependencies without saying why.
