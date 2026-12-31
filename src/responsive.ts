/**
 * Responsive value helpers (Elementor-style per-device values).
 *
 * A responsive prop is either a plain number (applies to all devices —
 * legacy/compact form) or an object keyed by device with cascade:
 * mobile inherits tablet, tablet inherits desktop.
 *
 * Breakpoints are kept in sync with the Tailwind config used by host apps:
 * mobile = base (<768px), tablet = md (768–1279px), desktop = xl (>=1280px).
 */

export type ResponsiveDevice = 'desktop' | 'tablet' | 'mobile'

export type ResponsiveNumber = number | Partial<Record<ResponsiveDevice, number>>

/** Tailwind breakpoints mirrored by host apps (md / xl). */
export const BREAKPOINTS = { tablet: 768, desktop: 1280 } as const

export interface ResolvedResponsiveNumber {
  desktop: number
  tablet: number
  mobile: number
  /** Whether each device has its own explicit value in the stored data. */
  explicit: Record<ResponsiveDevice, boolean>
}

export function isResponsiveObject(
  value: ResponsiveNumber | undefined
): value is Partial<Record<ResponsiveDevice, number>> {
  return typeof value === 'object' && value !== null
}

/**
 * Resolve a responsive value into effective per-device numbers,
 * following the cascade mobile <- tablet <- desktop <- fallback.
 */
export function readResponsiveNumber(
  value: ResponsiveNumber | undefined,
  fallback = 0
): ResolvedResponsiveNumber {
  const desktopRaw = isResponsiveObject(value) ? value.desktop : typeof value === 'number' ? value : undefined
  const tabletRaw = isResponsiveObject(value) ? value.tablet : undefined
  const mobileRaw = isResponsiveObject(value) ? value.mobile : undefined

  const desktop = desktopRaw ?? fallback
  const tablet = tabletRaw ?? desktop
  const mobile = mobileRaw ?? tablet

  return {
    desktop,
    tablet,
    mobile,
    explicit: {
      desktop: desktopRaw !== undefined,
      tablet: tabletRaw !== undefined,
      mobile: mobileRaw !== undefined,
    },
  }
}

/**
 * Set the value for one device. Legacy plain numbers are promoted to
 * `{ desktop: <number> }` so the other devices can diverge freely.
 * Collapses back to a plain number when only the desktop key remains.
 */
export function setResponsiveDevice(
  value: ResponsiveNumber | undefined,
  device: ResponsiveDevice,
  num: number
): ResponsiveNumber {
  const base: Partial<Record<ResponsiveDevice, number>> = isResponsiveObject(value)
    ? { ...value }
    : typeof value === 'number'
      ? { desktop: value }
      : {}
  base[device] = num
  return collapseResponsive(base)
}

/** Remove the explicit value for one device so it inherits again. */
export function resetResponsiveDevice(
  value: ResponsiveNumber | undefined,
  device: ResponsiveDevice
): ResponsiveNumber | undefined {
  if (!isResponsiveObject(value)) return value
  const base = { ...value }
  delete base[device]
  return collapseResponsive(base)
}

function collapseResponsive(
  base: Partial<Record<ResponsiveDevice, number>>
): ResponsiveNumber {
  const keys = Object.keys(base).filter(
    (k) => typeof base[k as ResponsiveDevice] === 'number'
  ) as ResponsiveDevice[]
  if (keys.length === 1 && keys[0] === 'desktop') return base.desktop as number
  return base
}

/* ------------------------------------------------------------------ */
/* Discrete (string) values — same per-device model as numbers above   */
/* ------------------------------------------------------------------ */

export type ResponsiveSelectValue<V extends string = string> =
  | V
  | Partial<Record<ResponsiveDevice, V>>

export interface ResolvedResponsiveSelect<V extends string> {
  desktop: V
  tablet: V
  mobile: V
  /** Whether each device has its own explicit value in the stored data. */
  explicit: Record<ResponsiveDevice, boolean>
}

export function isResponsiveSelectObject<V extends string>(
  value: ResponsiveSelectValue<V> | undefined
): value is Partial<Record<ResponsiveDevice, V>> {
  return typeof value === 'object' && value !== null
}

/**
 * Resolve a discrete responsive value into effective per-device values,
 * following the cascade mobile <- tablet <- desktop <- fallback.
 */
export function readResponsiveSelect<V extends string>(
  value: ResponsiveSelectValue<V> | undefined,
  fallback: V
): ResolvedResponsiveSelect<V> {
  const desktopRaw = isResponsiveSelectObject(value)
    ? value.desktop
    : typeof value === 'string'
      ? (value as V)
      : undefined
  const tabletRaw = isResponsiveSelectObject(value) ? value.tablet : undefined
  const mobileRaw = isResponsiveSelectObject(value) ? value.mobile : undefined

  const desktop = desktopRaw ?? fallback
  const tablet = tabletRaw ?? desktop
  const mobile = mobileRaw ?? tablet

  return {
    desktop,
    tablet,
    mobile,
    explicit: {
      desktop: desktopRaw !== undefined,
      tablet: tabletRaw !== undefined,
      mobile: mobileRaw !== undefined,
    },
  }
}

/**
 * Set the value for one device. Legacy plain strings are promoted to
 * `{ desktop: <value> }`. Unlike the numeric helpers the result is NOT
 * collapsed back to a plain string, so "customized on one device" stays
 * distinguishable from legacy data. Returns undefined when every device
 * was cleared.
 */
export function setResponsiveSelectDevice<V extends string>(
  value: ResponsiveSelectValue<V> | undefined,
  device: ResponsiveDevice,
  val: V | ''
): ResponsiveSelectValue<V> | undefined {
  const base: Partial<Record<ResponsiveDevice, V>> = isResponsiveSelectObject(value)
    ? { ...value }
    : typeof value === 'string'
      ? { desktop: value as V }
      : {}
  if (val === '') {
    delete base[device]
  } else {
    base[device] = val as V
  }
  const keys = Object.keys(base).filter(
    (k) => base[k as ResponsiveDevice] !== undefined
  ) as ResponsiveDevice[]
  if (!keys.length) return undefined
  return base as ResponsiveSelectValue<V>
}

/** Clamp a numeric CSS value from user data before it reaches a style string. */
export function clampCssNumber(num: unknown, min: number, max: number): number {
  const n = Math.round(Number(num) || 0)
  return Math.min(max, Math.max(min, n))
}

/* ------------------------------------------------------------------ */
/* Grid columns — quantized 1–12, safe as literal Tailwind classes     */
/* (dynamic class strings would never be scanned by the host's Tailwind) */
/* ------------------------------------------------------------------ */

const GRID_COLS_BASE: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  5: 'grid-cols-5',
  6: 'grid-cols-6',
  7: 'grid-cols-7',
  8: 'grid-cols-8',
  9: 'grid-cols-9',
  10: 'grid-cols-10',
  11: 'grid-cols-11',
  12: 'grid-cols-12',
}

const GRID_COLS_MD: Record<number, string> = {
  1: 'md:grid-cols-1',
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'md:grid-cols-4',
  5: 'md:grid-cols-5',
  6: 'md:grid-cols-6',
  7: 'md:grid-cols-7',
  8: 'md:grid-cols-8',
  9: 'md:grid-cols-9',
  10: 'md:grid-cols-10',
  11: 'md:grid-cols-11',
  12: 'md:grid-cols-12',
}

const GRID_COLS_XL: Record<number, string> = {
  1: 'xl:grid-cols-1',
  2: 'xl:grid-cols-2',
  3: 'xl:grid-cols-3',
  4: 'xl:grid-cols-4',
  5: 'xl:grid-cols-5',
  6: 'xl:grid-cols-6',
  7: 'xl:grid-cols-7',
  8: 'xl:grid-cols-8',
  9: 'xl:grid-cols-9',
  10: 'xl:grid-cols-10',
  11: 'xl:grid-cols-11',
  12: 'xl:grid-cols-12',
}

/** Literal Tailwind classes for per-device grid column counts (base/md/xl). */
export function responsiveGridColsClass(cols: ResolvedResponsiveNumber): string {
  const m = clampCssNumber(cols.mobile, 1, 12)
  const t = clampCssNumber(cols.tablet, 1, 12)
  const d = clampCssNumber(cols.desktop, 1, 12)
  return `${GRID_COLS_BASE[m]} ${GRID_COLS_MD[t]} ${GRID_COLS_XL[d]}`
}

/* ------------------------------------------------------------------ */
/* Free px values — per-instance <style> with media queries            */
/* ------------------------------------------------------------------ */

/** Build a stable, XSS-safe CSS class fragment from an id or fallback data. */
export function toInstanceClass(prefix: string, id: string | undefined, fallbackSeed: string): string {
  const safe = String(id || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32)
  return safe ? `${prefix}-${safe}` : `${prefix}-${hashString(fallbackSeed)}`
}

function hashString(input: string): string {
  let h = 0
  for (let i = 0; i < input.length; i++) {
    h = (h * 31 + input.charCodeAt(i)) | 0
  }
  return Math.abs(h).toString(36)
}

/**
 * Build one scoped CSS block for several numeric properties
 * (base, tablet >=768px, desktop >=1280px). Values are formatted/clamped
 * by the caller, so the output cannot be injected with arbitrary CSS.
 */
export interface ResponsiveCssDeclaration {
  property: string
  values: ResolvedResponsiveNumber
  /** Formats a single numeric value into a full CSS value (unit included). */
  format: (value: number) => string
}

export function buildResponsiveBlockCss(
  className: string,
  declarations: ResponsiveCssDeclaration[]
): string {
  const base: string[] = []
  const tablet: string[] = []
  const desktop: string[] = []

  for (const declaration of declarations) {
    if (!/^[a-zA-Z-]+$/.test(declaration.property)) continue
    const { values } = declaration
    base.push(`${declaration.property}: ${declaration.format(values.mobile)};`)
    if (values.tablet !== values.mobile) {
      tablet.push(`${declaration.property}: ${declaration.format(values.tablet)};`)
    }
    if (values.desktop !== values.tablet) {
      desktop.push(`${declaration.property}: ${declaration.format(values.desktop)};`)
    }
  }

  if (!base.length) return ''

  return [
    `.${className} { ${base.join(' ')} }`,
    tablet.length
      ? `@media (min-width: ${BREAKPOINTS.tablet}px) { .${className} { ${tablet.join(' ')} } }`
      : '',
    desktop.length
      ? `@media (min-width: ${BREAKPOINTS.desktop}px) { .${className} { ${desktop.join(' ')} } }`
      : '',
  ]
    .filter(Boolean)
    .join('\n')
}

/**
 * Build a media-query CSS string for a single numeric property
 * (mobile base, tablet >=768px, desktop >=1280px).
 */
export function buildResponsivePropertyCss(
  className: string,
  property: string,
  values: ResolvedResponsiveNumber,
  opts: { min: number; max: number; unit?: string }
): string {
  const unit = opts.unit ?? 'px'
  return buildResponsiveBlockCss(className, [
    {
      property,
      values,
      format: (value) => `${clampCssNumber(value, opts.min, opts.max)}${unit}`,
    },
  ])
}

/**
 * Like `buildResponsiveBlockCss`, but a value `<= 0` means "follow preset":
 * skipped on mobile, and reverted with `revert-layer` on larger tiers when
 * the preceding tier emitted an explicit override.
 */
export interface ResponsiveOptionalCssDeclaration {
  property: string
  values: ResolvedResponsiveNumber
  min: number
  max: number
  unit?: string
}

export function buildResponsiveOptionalBlockCss(
  className: string,
  declarations: ResponsiveOptionalCssDeclaration[]
): string {
  const base: string[] = []
  const tablet: string[] = []
  const desktop: string[] = []

  for (const declaration of declarations) {
    if (!/^[a-zA-Z-]+$/.test(declaration.property)) continue
    const unit = declaration.unit ?? 'px'
    const m = clampCssNumber(declaration.values.mobile, declaration.min, declaration.max)
    const t = clampCssNumber(declaration.values.tablet, declaration.min, declaration.max)
    const d = clampCssNumber(declaration.values.desktop, declaration.min, declaration.max)

    if (m > 0) base.push(`${declaration.property}: ${m}${unit};`)
    if (t !== m) {
      tablet.push(`${declaration.property}: ${t > 0 ? `${t}${unit}` : 'revert-layer'};`)
    }
    if (d !== t) {
      desktop.push(`${declaration.property}: ${d > 0 ? `${d}${unit}` : 'revert-layer'};`)
    }
  }

  return [
    base.length ? `.${className} { ${base.join(' ')} }` : '',
    tablet.length
      ? `@media (min-width: ${BREAKPOINTS.tablet}px) { .${className} { ${tablet.join(' ')} } }`
      : '',
    desktop.length
      ? `@media (min-width: ${BREAKPOINTS.desktop}px) { .${className} { ${desktop.join(' ')} } }`
      : '',
  ]
    .filter(Boolean)
    .join('\n')
}
