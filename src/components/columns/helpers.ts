/** Literal class maps for the Columns block (kept as records so the
 *  host's Tailwind @source scan picks every class up from dist/). */

/** Legacy numeric gap values from the removed `gap` preset (old data fallback). */
export const LEGACY_GAP_NUMBER: Record<string, number> = {
  '0': 0,
  '4': 4,
  '6': 6,
  '8': 8,
  '12': 12,
}

export const COLUMNS_ALIGN_CLASS: Record<string, string> = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
}

export const COLUMNS_MAX_WIDTH_CLASS: Record<string, string> = {
  '6xl': 'max-w-7xl',
  '7xl': 'max-w-7xl',
  '4xl': 'max-w-4xl',
  full: 'max-w-full',
}

/** Visual-only part of the background preset (no padding). */
export const COLUMNS_BG_VISUAL_CLASS: Record<string, string> = {
  muted: 'bg-muted/40 rounded-sm border border-border/40',
  slate: 'bg-[#021024]/80 text-white rounded-sm border border-white/10 shadow-xl',
  bordered: 'rounded-sm border-2 border-dashed border-border/80',
}

/** Padding part of the background preset (suppressed in custom padding mode). */
export const COLUMNS_BG_PADDING_CLASS: Record<string, string> = {
  muted: 'p-6 sm:p-8',
  slate: 'p-6 sm:p-8',
  bordered: 'p-6 sm:p-8',
}

export const COLUMNS_PADDING_Y_CLASS: Record<string, string> = {
  none: 'py-0',
  sm: 'py-4',
  md: 'py-8',
  lg: 'py-16',
}
