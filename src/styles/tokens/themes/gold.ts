import type { ThemeOverrides } from '../base.ts'

export const gold = {
  color: {
    canvas: '#ffffff',
    'on-canvas': '#000000',
    'on-surface': '#000000',
    ink: '#000000',                     // Bar fill
    'surface-muted': '#d8d8d8',         // Bar track, sprite placeholder
    'on-surface-muted': '#555555',      // Numbers and labels
    line: '#000000',                    // Every border is black
    'line-muted': '#d8d8d8',            // Divider between the rows of a list
    primary: '#000000',                 // Buttons, focus, selected tab
    'primary-hover': '#555555',
    accent: '#000000',                  // App bar
    'on-accent': '#ffffff',             // Text on the app bar
    'icon-height': '#000000',           // Icons are monochrome
    'icon-weight': '#000000',
    'icon-ability': '#000000',
    'icon-hidden-ability': '#000000',
    backdrop: 'rgb(0 0 0 / 0.6)',         // Lighter tone of the modal overlay
    'backdrop-strong': 'rgb(0 0 0 / 0.8)', // Darker tone: the two make a checker
  },

  // The badge is black with white text, so every type shares one color.
  type: {
    normal: '#000000',
    fire: '#000000',
    water: '#000000',
    electric: '#000000',
    grass: '#000000',
    ice: '#000000',
    fighting: '#000000',
    poison: '#000000',
    ground: '#000000',
    flying: '#000000',
    psychic: '#000000',
    bug: '#000000',
    rock: '#000000',
    ghost: '#000000',
    dragon: '#000000',
    dark: '#000000',
    steel: '#000000',
    fairy: '#000000',
  },

  radius: {
    sm: '0',
    md: '0',
    lg: '0',
    full: '0',
  },

  'border-width': {
    1: '2px',
    2: '4px',
    3: '4px',
  },

  // The double frame: a white line between two black ones, drawn inside the border.
  shadow: {
    card: 'inset 0 0 0 2px var(--color-surface), inset 0 0 0 4px var(--color-line)',
    'card-hover': 'inset 0 0 0 2px var(--color-surface), inset 0 0 0 4px var(--color-line), 0 0 0 6px var(--color-line)',
    menu: 'inset 0 0 0 2px var(--color-surface), inset 0 0 0 4px var(--color-line)',
    modal: 'none',
  },

  // Silkscreen is crisp on an 8px grid, and only has regular and bold.
  'font-family': {
    sans: "'Silkscreen', monospace",
  },

//   'font-size': {
//     xs: '1rem',     // 16px
//     sm: '1rem',     // 16px
//     md: '1rem',     // 16px
//     lg: '1.5rem',   // 24px
//     xl: '1.5rem',   // 24px
//     '2xl': '1.5rem', // 24px
//     '3xl': '2rem',  // 32px
//   },

  'line-height': {
    xs: '1rem',     // 16px
    sm: '1.25rem',  // 20px
    md: '1.5rem',   // 24px
    lg: '1.5rem',   // 24px
    xl: '1.5rem',   // 24px
    '2xl': '2rem',  // 32px
    '3xl': '2.5rem', // 40px
  },

  'font-weight': {
    medium: 400,
    semibold: 700,
  },
} as const satisfies ThemeOverrides

// The palette inverted: white on black, and the app bar turns white.
export const goldDark = {
  color: {
    canvas: '#000000',
    'on-canvas': '#ffffff',
    surface: '#000000',
    'on-surface': '#ffffff',
    ink: '#ffffff',
    'surface-muted': '#3a3a3a',
    'on-surface-muted': '#bbbbbb',
    line: '#ffffff',
    'line-muted': '#555555',
    primary: '#ffffff',
    'primary-hover': '#bbbbbb',
    'on-primary': '#000000',
    'on-type': '#000000',
    accent: '#ffffff',
    'on-accent': '#000000',
    'icon-height': '#ffffff',
    'icon-weight': '#ffffff',
    'icon-ability': '#ffffff',
    'icon-hidden-ability': '#ffffff',
    backdrop: 'rgb(255 255 255 / 0.25)',
    'backdrop-strong': 'rgb(255 255 255 / 0.4)',
  },

  type: Object.fromEntries(Object.keys(gold.type).map((name) => [name, '#ffffff'])) as Record<keyof typeof gold.type, string>,
} as const satisfies ThemeOverrides
