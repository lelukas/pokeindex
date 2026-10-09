# CSS

Styling rules for this repository. Read this before writing or changing any CSS.

## Class naming

Classes are always **kebab-case**. Modifiers use `--`.

**Rule of thumb:** if the `<style>` block has `scoped`, use plain classes. If it does
not, use BEM with a namespace.

| Context                                  | `<style>`    | Naming                              | Example                     |
| ---------------------------------------- | ------------ | ----------------------------------- | --------------------------- |
| Vue component                            | `scoped`     | Plain classes (no `__`)             | `.card`, `.card--active`    |
| Global CSS (`global.css`, shared layout) | not scoped   | BEM with a namespace (`block__el`)  | `.pokedex-grid__item`       |

### Vue components (`scoped`)

Vue's scoping already prevents collisions, so do not use `__` for child elements.

```css
/* ✅ plain classes, scoped handles the isolation */
.card { }
.card--active { }
.title { }
.image--large { }

/* ❌ camelCase */
.activeCard { }

/* ❌ __element is unnecessary with scoped */
.card__title { }
```

Toggle modifiers in the template with the array or object syntax:

```vue
<div class="card" :class="{ 'card--active': isActive }">
```

### Global CSS (not scoped)

BEM with a unique namespace is mandatory. Generic names collide.

```css
/* ✅ */
.pokedex-grid { }
.pokedex-grid__item { }
.pokedex-grid__item--selected { }

/* ❌ generic, can collide */
.container { }
.item { }
```

## Design tokens

Tokens live in `src/styles/tokens/` (`base.ts`, plus one file per theme in `themes/`) and are generated into
`src/styles/generated/` by `npm run tokens`. **Never edit the generated files.**
To add or change a value, edit the file in `tokens/` and run `npm run tokens`.

| Group          | CSS variable                      | Notes                                                    |
| -------------- | --------------------------------- | -------------------------------------------------------- |
| `color`        | `--color-canvas`, `--color-line`  | Semantic: `canvas`, `surface`, `line`, `primary`, `on-*` |
| `type`         | `--type-fire`, `--type-water`     | One per Pokémon type. Key matches PokéAPI `type.name`    |
| `spacing`      | `--spacing-4`                     | 4px scale: key = px / 4. `0.5` becomes `--spacing-0-5`   |
| `radius`       | `--radius-md`                     |                                                          |
| `border-width` | `--border-width-1`                |                                                          |
| `shadow`       | `--shadow-card`                   |                                                          |
| `font-family`  | `--font-family-sans`              | Inter                                                    |
| `font-size`    | `--font-size-md`                  | Shares keys with `line-height`                           |
| `line-height`  | `--line-height-md`                | Use the pair: `--font-size-lg` with `--line-height-lg`   |
| `font-weight`  | `--font-weight-semibold`          |                                                          |

### Dark mode

`<html>` carries `data-theme` (the theme) and `data-mode` (`light` or `dark`). Components use the same
`var(--color-*)` in both modes: never write a color for one mode in a component. Dark values live in
`tokens/`: `dark` in `base.ts` for the default theme, and `<theme>Dark` in each theme file (spread
`dark.color` and override what differs). A theme's dark set must cover every `color` key that its
light set overrides, because the dark block does not inherit from the light one.

Type colors are applied dynamically from the API data:

```vue
<span class="badge" :style="{ background: `var(--type-${type.name}, var(--color-on-surface-muted))` }">
```

The fallback covers types that have no color in the design (`stellar`, `unknown`).

## Value hierarchy

Priority for size values: **tokens > rem > px**.

1. **Tokens first.** Check `src/styles/generated/tokens.css` before writing any value.
2. **`rem` when there is no token or mixin.** Use it for dimensions that have no token.
3. **`px` only for fine adjustments.** Acceptable where the value should not scale with
   the user's font size: `position: absolute | fixed` offsets, overlap offsets and
   hairline widths (`1px`).

```css
/* ✅ token available */
.card {
  padding: var(--spacing-4);
  color: var(--color-on-surface);
  border-radius: var(--radius-lg);
}

/* ✅ no token, use rem */
.card {
  min-block-size: 15.125rem; /* 242px */
}

/* ✅ positional fine adjustment, px is fine */
.badge {
  position: absolute;
  inset-block-start: -4px;
}

/* ❌ token exists but was ignored */
.card {
  padding: 1rem;       /* use var(--spacing-4) */
  color: #64748b;      /* use var(--color-on-surface-muted) */
  border-radius: 8px;  /* use var(--radius-lg) */
}

/* ❌ rem available but px was used */
.card {
  min-block-size: 242px; /* use 15.125rem */
}
```

> `1rem = 16px`. To convert: `px / 16 = rem`.

> **Figma paddings include the 1px border.** `padding: 13` with a 1px stroke is
> `padding: var(--spacing-3)` (12px) plus a 1px border. Subtract the border before
> choosing a spacing token.

## Responsiveness: mobile-first

Base styles, with no media query, are the **mobile** layout. Media queries only adapt
the component to larger screens.

### Breakpoints

Defined in `src/styles/tokens/base.ts` and generated into
`src/styles/generated/breakpoints.pcss` as custom media:

| Name   | Query              |
| ------ | ------------------ |
| `--sm` | `(width >= 0px)`   |
| `--md` | `(width >= 768px)` |
| `--lg` | `(width >= 992px)` |
| `--xl` | `(width >= 1200px)`|
| `--xxl`| `(width >= 1400px)`|

Always use `@media (--name)`. Never hardcode `min-width` or `max-width`.

```css
/* ✅ mobile is the default, queries add larger screens */
.card {
  flex-direction: column;
  padding: var(--spacing-4);

  @media (--md) {
    flex-direction: row;
    padding: var(--spacing-6);
  }

  @media (--lg) {
    padding: var(--spacing-8);
  }
}

/* ❌ desktop-first: mobile becomes the exception */
.card { flex-direction: row; }
@media (max-width: 768px) { .card { flex-direction: column; } }

/* ❌ hardcoded min-width instead of the custom media */
@media (min-width: 768px) { .card { } }
```

### Nesting

Nest the `@media` inside its selector. This keeps responsive behavior next to the base
rule and avoids orphan media queries. `postcss-nested` bubbles the query up, so
declarations go straight inside the `@media`, without a wrapping `&`.

```css
/* ✅ nested */
.card {
  flex-direction: column;

  @media (--md) {
    flex-direction: row;
  }
}

/* ❌ separate section for a simple override */
.card { flex-direction: column; }
@media (--md) { .card { flex-direction: row; } }
```

Use a separate responsive block at the **end of the file** only when several selectors
change together inside the same `@media` **and** at least one of these applies:

| Condition                                  | Example                                                       |
| ------------------------------------------ | ------------------------------------------------------------- |
| **Visibility toggle** at the same breakpoint | `.desktop-grid { display: grid; }` / `.mobile-grid { display: none; }` |
| **Full layout restructure**                | `grid-template-areas` that repositions whole sections         |
| **Multi-ancestor selector** (more than 2 levels) | `.parent .child img`                                    |
| **Pseudo-class combined with a breakpoint** | `> *:nth-child(3) { display: block; }` on desktop only       |

```css
/* ✅ separate block justified by a layout restructure */
/* ── Desktop ── */
@media (--lg) {
  .section {
    display: grid;
    grid-template-areas: 'panel track' 'panel nav';
  }
  .panel { grid-area: panel; }
  .track { grid-area: track; }
  .nav   { grid-area: nav; }
}
```

Outside these cases, keep the `@media` nested in the selector.

## Mixins

`src/styles/mixins.pcss` holds reusable layouts built on tokens and breakpoints. Check
it before writing a layout by hand.

New mixins must use tokens and the generated breakpoints, and stay mobile-first.

## Imports

Use the `@/` path alias (maps to `src/`) instead of long relative paths.

```ts
// ✅
import { usePokemonList } from '@/composables/usePokemonList'
import type { Pokemon } from '@/types'

// ❌
import { usePokemonList } from '../../../composables/usePokemonList'
```
