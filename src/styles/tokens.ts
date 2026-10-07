// Single source of truth for the design tokens. Edit here and run `npm run tokens`.
// Keys with a dot (e.g. '0.5') become `--spacing-0-5` in CSS and `Spacing0_5` in TS.
// `Figma:` comments give the style name in the design file, for traceability.

export const tokens = {
  color: {
    canvas: '#f9fafb',              // Figma: Athens Gray · page background
    'on-canvas': '#020817',         // Figma: Black Pearl
    surface: '#ffffff',             // Figma: White · cards, buttons, modal
    'on-surface': '#020817',        // Figma: Black Pearl
    'surface-muted': '#f1f5f9',     // Figma: Catskill White · Tablist, bar track
    'on-surface-muted': '#64748b',  // Figma: Slate Gray · e.g. "#001"
    line: '#e2e8f0',                // Figma: Mystic · borders
    primary: '#2563eb',             // Figma: Royal Blue · Load More
    'primary-hover': '#64748b',     // Figma: Slate Gray · Load More hover
    'on-primary': '#ffffff',        // Figma: White
    'on-type': '#ffffff',           // Figma: White · text on a filled type tag
    ink: '#0f172a',                 // Figma: Ebony
    'icon-height': '#60a5fa',       // Figma: Malibu
    'icon-weight': '#4ade80',       // Figma: Shamrock
    'icon-ability': '#facc15',      // Figma: Candlelight
    'icon-hidden-ability': '#a890f0', // Figma: Portage
    backdrop: 'rgb(0 0 0 / 0.5)',   // Not in the design · modal overlay
  },

  type: {
    normal: '#a8a878',    // Figma: Hillary
    fire: '#f08030',      // Figma: Jaffa
    water: '#6890f0',     // Figma: Cornflower Blue
    electric: '#f8d030',  // Figma: Saffron
    grass: '#78c850',     // Figma: Mantis
    ice: '#98d8d8',       // Figma: Aqua Island
    fighting: '#c03028',  // Figma: Tall Poppy
    poison: '#a040a0',    // Figma: Plum
    ground: '#e0c068',    // Figma: Equator
    flying: '#a890f0',    // Figma: Portage
    psychic: '#f85888',   // Figma: French Rose
    bug: '#a8b820',       // Figma: Citron
    rock: '#b8a038',      // Figma: Roti
    ghost: '#705898',     // Figma: Scampi
    dragon: '#7038f8',    // Figma: Electric Violet
    dark: '#705848',      // Figma: Tobacco Brown
    steel: '#b8b8d0',     // Figma: Lavender Gray
    fairy: '#ee99ac',     // Figma: Wewak
  },

  spacing: {
    0.5: '0.125rem',  // 2px
    1: '0.25rem',     // 4px
    1.5: '0.375rem',  // 6px
    2: '0.5rem',      // 8px
    3: '0.75rem',     // 12px
    4: '1rem',        // 16px
    6: '1.5rem',      // 24px
    8: '2rem',        // 32px
  },

  radius: {
    sm: '0.25rem',   // 4px
    md: '0.375rem',  // 6px
    lg: '0.5rem',    // 8px
    full: '9999px',
  },

  size: {
    card: '16.25rem',      // 260px · Pokémon card width (Figma: 261, so five fit in 1368px)
    container: '87.5rem',  // 1400px · page container max width
  },

  'border-width': {
    1: '1px',
    2: '2px',
    3: '3px',
  },

  shadow: {
    card: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    'card-hover': '0 2px 4px -2px rgb(0 0 0 / 0.1), 0 4px 6px -1px rgb(0 0 0 / 0.1)',
    menu: '0 2px 4px -2px rgb(0 0 0 / 0.1), 0 4px 6px -1px rgb(0 0 0 / 0.1)',
    modal: '0 4px 6px -4px rgb(0 0 0 / 0.1), 0 10px 15px -3px rgb(0 0 0 / 0.1)',
  },

  'font-family': {
    sans: "'Inter Variable', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
  },

  'font-size': {
    xs: '0.75rem',      // 12px
    sm: '0.875rem',     // 14px
    md: '1rem',         // 16px
    lg: '1.125rem',     // 18px
    xl: '1.25rem',      // 20px
    '2xl': '1.5rem',    // 24px
    '3xl': '1.875rem',  // 30px
  },

  'line-height': {
    xs: '1rem',        // 16px
    sm: '1.25rem',     // 20px
    md: '1.5rem',      // 24px
    lg: '1.75rem',     // 28px
    xl: '1.75rem',     // 28px
    '2xl': '2rem',     // 32px
    '3xl': '2.25rem',  // 36px
  },

  'font-weight': {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },

  breakpoint: {
    sm: '(width >= 0px)',
    md: '(width >= 768px)',
    lg: '(width >= 992px)',
    xl: '(width >= 1200px)',
    xxl: '(width >= 1400px)',
  },
} as const

/**
 * Per-theme overrides, emitted under `[data-theme='<name>']`. Same groups and keys as
 * `tokens`, but only the values that differ: the rest are inherited from `:root`.
 * A key that is not in `tokens` (like `type-shade`) is only for that theme's own rules.
 */
export const themes = {
  sword: {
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
  },
} as const
