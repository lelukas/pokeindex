# Pocket Pokédex

**Live Demo:** https://sparkly-faun-f83fed.netlify.app

A Pokédex built with Vue 3, TypeScript and Vite. It lists Pokémon from the
[PokéAPI](https://pokeapi.co/), filters them by type, opens their details in a
dialog, and keeps a list of favorites. The same app comes in three looks, each in
light and dark.

## Features

- Paginated grid of Pokémon with a **Load More** button (40 per page).
- **Filter by type**: pick one or more types.
- **Details dialog** with three tabs: stats, moves and about (height, weight,
  abilities, description and evolution chain).
- **Favorites**: add a Pokémon from its card and see them all in their own view.
  They are kept in `localStorage`.
- **Three themes**: Default, Pokémon Sword / Shield and Pokémon Gold / Silver. Each
  one changes the colors, the shapes, the icons and the dialog.
- **Light and dark mode**, with a button that cycles light, dark and system. The
  app starts in light mode.
- A **favicon** that changes with the theme.
- Responsive, built mobile first.

The theme and the color mode are saved in `localStorage`, and applied before the
first paint, so the page does not flash the wrong colors.

## Getting started

You need [Node.js](https://nodejs.org/) 20.19 or newer.

```bash
npm install
npm run dev
```

The app runs at http://localhost:5173. The PokéAPI is public: no key or `.env` file
is needed.

## Scripts

| Command            | What it does                                        |
| ------------------ | --------------------------------------------------- |
| `npm run tokens`   | Generate `src/styles/generated/` from `src/styles/tokens/` |
| `npm run dev`      | Run `tokens`, then start the dev server             |
| `npm run build`    | Run `tokens`, type-check, then build for production |
| `npm run preview`  | Serve the production build locally                  |

## Tech stack

- [Vue 3](https://vuejs.org/) with `<script setup>` and [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- Plain CSS with [PostCSS](https://postcss.org/) (nesting, mixins, custom media) and
  [Style Dictionary](https://styledictionary.com/) for the design tokens. There is no
  component library.
- [Lucide](https://lucide.dev/) icons, and pixel icons in the Gold theme.
- [Inter](https://rsms.me/inter/) and [Silkscreen](https://fonts.google.com/specimen/Silkscreen) fonts.

## Project structure

```
specs/             Rules for contributors and AI agents: commits, CSS, Figma
scripts/           Build scripts (token generation)
public/            Favicons and static images
src/
  api/             PokéAPI calls
  components/
    icons/         Line icons, and pixel icons in the Gold theme
    modals/        The details dialog, one folder per theme
  composables/     State shared by the app: theme, color mode, favorites, data
  styles/
    tokens/        Design tokens: base.ts, and one file per theme in themes/
    generated/     Build output (gitignored, never edit by hand)
  types/
  utils/           Small helpers
```
