import { dark } from './base.ts'
import { gold, goldDark } from './themes/gold.ts'
import { sword, swordDark } from './themes/sword.ts'

export { dark, tokens } from './base.ts'
export type { ThemeOverrides } from './base.ts'

/** Every theme by id, which is the value of `<html data-theme>`. */
export const themes = { sword, gold } as const

/** The dark set of every theme by id, applied when `<html data-mode>` is `dark`. */
export const darkThemes = { default: dark, sword: swordDark, gold: goldDark } as const
