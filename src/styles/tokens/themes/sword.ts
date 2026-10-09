import { dark, type ThemeOverrides } from '../base.ts'

export const sword = {
  color: {
    primary: '#000000',                 // Card hover border, buttons, focus
    'surface-muted': '#ebece9',         // Card header and footer, tablist, bar track
    'line-muted': '#e2e2e2',            // Divider between the labels of a table
    accent: '#e63948',                  // Dialog front stripe, app bar
    'on-accent': '#ffffff',             // Text on the app bar
    'accent-dark': '#ca2d39',           // Dialog back stripe
    'primary-hover': '#404040',
    'shade-alpha': '0.45',              // How much black darkens a type color
    'type-shade': 'rgb(0 0 0 / var(--color-shade-alpha))',  // Darker half of a type badge
    'tint-1': 'rgb(223 255 253)',       // Dialog backdrop gradient, from the top right
    'tint-2': 'rgb(225 250 248)',
    'tint-3': 'rgb(232 235 235)',
    'tint-4': 'rgb(233 233 233)',
  },

  // How far the diagonal edge of a slanted piece (type badge, tab, filter tag, app bar) cuts into it.
  slant: {
    sm: '0.5rem',
    md: '0.625rem',
    lg: '2.4rem',
  },

  // Background color of each Sword / Shield type icon (PokéAPI sprites), so a badge blends with its icon.
  type: {
    normal: '#9099a1',
    fire: '#ff9c54',
    water: '#4d90d5',
    electric: '#f3d23b',
    grass: '#63bb5b',
    ice: '#74cec0',
    fighting: '#ce4069',
    poison: '#ab6ac8',
    ground: '#d97746',
    flying: '#8fa8dd',
    psychic: '#f97176',
    bug: '#90c12c',
    rock: '#c7b78b',
    ghost: '#5269ac',
    dragon: '#0a6dc4',
    dark: '#5a5366',
    steel: '#5a8ea1',
    fairy: '#ec8fe6',
  },
} as const satisfies ThemeOverrides

export const swordDark = {
  color: {
    ...dark.color,
    canvas: '#050505',
    surface: '#050505',
    primary: '#ffffff',
    'primary-hover': '#bfbfbf',
    'on-primary': '#000000',
    'surface-muted': '#26292e',
    'line-muted': '#3a3d42',
    accent: '#6e1820',
    'on-accent': '#ffffff',
    'accent-dark': '#521219',
    'shade-alpha': '0.45',
    'type-shade': 'rgb(0 0 0 / var(--color-shade-alpha))',
    'tint-1': 'rgb(15 42 44)',
    'tint-2': 'rgb(16 36 38)',
    'tint-3': 'rgb(24 28 30)',
    'tint-4': 'rgb(26 26 26)',
  },
} as const satisfies ThemeOverrides
