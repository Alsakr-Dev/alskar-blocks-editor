/**
 * Shared typography style model (Elementor-style) — reusable across blocks.
 *
 * Every prop uses an empty string ('') as "default / inherit" so that unset
 * typography never overrides host or variant classes. All values map to
 * LITERAL Tailwind classes (see typographyClassNames) so the host's
 * `@source` scan picks them up from `dist/` — never build class strings
 * dynamically.
 */

export interface TypographyStyle {
  /** '' = inherit. */
  fontFamily?: '' | 'sans' | 'serif' | 'mono'
  /** '' = inherit. Tailwind text size presets (sm..9xl). */
  fontSize?: '' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl' | '8xl' | '9xl'
  /** Per-device size overrides (quantized presets). Unset device inherits the next larger tier. */
  fontSizeDesktop?: FontSizeValue
  fontSizeTablet?: FontSizeValue
  fontSizeMobile?: FontSizeValue
  /** '' = inherit. */
  fontWeight?: '' | 'thin' | 'extralight' | 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold' | 'black'
  /** 'none' = no transform. */
  textTransform?: '' | 'none' | 'uppercase' | 'lowercase' | 'capitalize'
  /** '' = normal. */
  fontStyle?: '' | 'normal' | 'italic'
  /** '' = none. */
  textDecoration?: '' | 'none' | 'underline' | 'overline' | 'line-through'
  /** '' = inherit. */
  letterSpacing?: '' | 'tighter' | 'tight' | 'normal' | 'wide' | 'wider' | 'widest'
  /** '' = inherit. */
  lineHeight?: '' | 'none' | 'tight' | 'snug' | 'normal' | 'relaxed' | 'loose'
}

/** Quantized font size preset (no empty/default value). */
export type FontSizeValue = Exclude<NonNullable<TypographyStyle['fontSize']>, ''>

export const FONT_SIZE_CLASSES: Record<FontSizeValue, string> = {
  sm: 'text-sm',
  base: 'text-base',
  lg: 'text-lg',
  xl: 'text-xl',
  '2xl': 'text-2xl',
  '3xl': 'text-3xl',
  '4xl': 'text-4xl',
  '5xl': 'text-5xl',
  '6xl': 'text-6xl',
  '7xl': 'text-7xl',
  '8xl': 'text-8xl',
  '9xl': 'text-9xl',
}

/** Tier-prefixed literal maps (dynamic prefixing would break the host's Tailwind scan). */
const FONT_SIZE_MD_CLASSES: Record<FontSizeValue, string> = {
  sm: 'md:text-sm',
  base: 'md:text-base',
  lg: 'md:text-lg',
  xl: 'md:text-xl',
  '2xl': 'md:text-2xl',
  '3xl': 'md:text-3xl',
  '4xl': 'md:text-4xl',
  '5xl': 'md:text-5xl',
  '6xl': 'md:text-6xl',
  '7xl': 'md:text-7xl',
  '8xl': 'md:text-8xl',
  '9xl': 'md:text-9xl',
}

const FONT_SIZE_XL_CLASSES: Record<FontSizeValue, string> = {
  sm: 'xl:text-sm',
  base: 'xl:text-base',
  lg: 'xl:text-lg',
  xl: 'xl:text-xl',
  '2xl': 'xl:text-2xl',
  '3xl': 'xl:text-3xl',
  '4xl': 'xl:text-4xl',
  '5xl': 'xl:text-5xl',
  '6xl': 'xl:text-6xl',
  '7xl': 'xl:text-7xl',
  '8xl': 'xl:text-8xl',
  '9xl': 'xl:text-9xl',
}

/**
 * Mobile-first literal font-size classes from per-device size overrides
 * (base = mobile, md: = tablet, xl: = desktop). Devices without an explicit
 * value inherit the next larger tier; when no per-device value is set the
 * single `fontSize` is used as-is.
 */
export function typographyFontSizeClass(typo?: TypographyStyle | null): string {
  if (!typo) return ''
  const desktop = typo.fontSizeDesktop || typo.fontSize || ''
  const tablet = typo.fontSizeTablet || desktop
  const mobile = typo.fontSizeMobile || tablet
  if (!desktop && !tablet && !mobile) return ''
  const classes: string[] = [FONT_SIZE_CLASSES[mobile as FontSizeValue]]
  if (tablet && tablet !== mobile) classes.push(FONT_SIZE_MD_CLASSES[tablet as FontSizeValue])
  if (desktop && desktop !== tablet) classes.push(FONT_SIZE_XL_CLASSES[desktop as FontSizeValue])
  return classes.filter(Boolean).join(' ')
}

const FONT_FAMILY_CLASSES: Record<NonNullable<TypographyStyle['fontFamily']>, string> = {
  '': '',
  sans: 'font-sans',
  serif: 'font-serif',
  mono: 'font-mono',
}

const FONT_WEIGHT_CLASSES: Record<NonNullable<TypographyStyle['fontWeight']>, string> = {
  '': '',
  thin: 'font-thin',
  extralight: 'font-extralight',
  light: 'font-light',
  normal: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
  extrabold: 'font-extrabold',
  black: 'font-black',
}

const TEXT_TRANSFORM_CLASSES: Record<NonNullable<TypographyStyle['textTransform']>, string> = {
  '': '',
  none: '',
  uppercase: 'uppercase',
  lowercase: 'lowercase',
  capitalize: 'capitalize',
}

const FONT_STYLE_CLASSES: Record<NonNullable<TypographyStyle['fontStyle']>, string> = {
  '': '',
  normal: '',
  italic: 'italic',
}

const TEXT_DECORATION_CLASSES: Record<NonNullable<TypographyStyle['textDecoration']>, string> = {
  '': '',
  none: '',
  underline: 'underline',
  overline: 'overline',
  'line-through': 'line-through',
}

const LETTER_SPACING_CLASSES: Record<NonNullable<TypographyStyle['letterSpacing']>, string> = {
  '': '',
  tighter: 'tracking-tighter',
  tight: 'tracking-tight',
  normal: '',
  wide: 'tracking-wide',
  wider: 'tracking-wider',
  widest: 'tracking-widest',
}

const LINE_HEIGHT_CLASSES: Record<NonNullable<TypographyStyle['lineHeight']>, string> = {
  '': '',
  none: 'leading-none',
  tight: 'leading-tight',
  snug: 'leading-snug',
  normal: '',
  relaxed: 'leading-relaxed',
  loose: 'leading-loose',
}

/** True when the value carries no explicit setting at all. */
export function isTypographyEmpty(typo?: TypographyStyle | null): boolean {
  if (!typo) return true
  return Object.values(typo).every((value) => !value)
}

/**
 * Build literal Tailwind classes from a typography style. Only explicitly
 * set values produce classes, so unset typography never fights the base
 * styles (cn/tailwind-merge handles the rest).
 */
export function typographyClassNames(typo?: TypographyStyle | null): string[] {
  if (!typo) return []
  const classes: string[] = []
  const fontFamily = FONT_FAMILY_CLASSES[typo.fontFamily || '']
  const fontWeight = FONT_WEIGHT_CLASSES[typo.fontWeight || '']
  const textTransform = TEXT_TRANSFORM_CLASSES[typo.textTransform || '']
  const fontStyle = FONT_STYLE_CLASSES[typo.fontStyle || '']
  const textDecoration = TEXT_DECORATION_CLASSES[typo.textDecoration || '']
  const letterSpacing = LETTER_SPACING_CLASSES[typo.letterSpacing || '']
  const lineHeight = LINE_HEIGHT_CLASSES[typo.lineHeight || '']
  if (fontFamily) classes.push(fontFamily)
  if (typo.fontSize) classes.push(FONT_SIZE_CLASSES[typo.fontSize])
  if (fontWeight) classes.push(fontWeight)
  if (textTransform) classes.push(textTransform)
  if (fontStyle) classes.push(fontStyle)
  if (textDecoration) classes.push(textDecoration)
  if (letterSpacing) classes.push(letterSpacing)
  if (lineHeight) classes.push(lineHeight)
  return classes
}
