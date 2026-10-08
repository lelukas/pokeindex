import { gold } from './themes/gold.ts'
import { sword } from './themes/sword.ts'

export { tokens } from './base.ts'
export type { ThemeOverrides } from './base.ts'

/** Every theme by id, which is the value of `<html data-theme>`. */
export const themes = { sword, gold } as const
