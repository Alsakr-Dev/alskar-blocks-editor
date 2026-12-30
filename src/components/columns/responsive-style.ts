import {
  buildResponsiveBlockCss,
  clampCssNumber,
  isResponsiveObject,
  readResponsiveNumber,
  toInstanceClass,
  type ResolvedResponsiveNumber,
  type ResponsiveNumber,
} from '../../responsive'

export interface ColumnsResponsiveInput {
  id?: string
  paddingMode?: 'preset' | 'custom'
  paddingLinked?: boolean
  paddingTop?: ResponsiveNumber
  paddingRight?: ResponsiveNumber
  paddingBottom?: ResponsiveNumber
  paddingLeft?: ResponsiveNumber
  marginLinked?: boolean
  marginTop?: ResponsiveNumber
  marginRight?: ResponsiveNumber
  marginBottom?: ResponsiveNumber
  marginLeft?: ResponsiveNumber
  /** Content width per device in px; 0 = follow the `maxWidth` preset. */
  contentWidth?: ResponsiveNumber
  /** Custom gap per device in px; unset = follow `gapFallback`. */
  gapPx?: ResponsiveNumber
  /** Fallback gap (px) when gapPx is unset entirely (legacy preset value). */
  gapFallback?: number
}

export interface ColumnsSideValues {
  top: ResolvedResponsiveNumber
  right: ResolvedResponsiveNumber
  bottom: ResolvedResponsiveNumber
  left: ResolvedResponsiveNumber
}

export interface ColumnsResponsiveStyle {
  /** Scoped media-query CSS for the responsive families (empty when none). */
  css: string
  /** Classes to add to the elements that receive each family (empty = not responsive). */
  classes: {
    padding: string
    margin: string
    /** Wrapper element that receives the per-device content width. */
    width: string
    /** Grid element that receives the per-device gap. */
    gap: string
  }
  /** Whether each family is rendered via scoped CSS (else inline style). */
  responsive: {
    padding: boolean
    margin: boolean
    width: boolean
    gap: boolean
  }
  /** Effective values for the inline-style (non-responsive) path. */
  resolved: {
    padding: { top: number; right: number; bottom: number; left: number }
    margin: { top: number; right: number; bottom: number; left: number }
    contentWidth: number
    gap: number
  }
}

const pxFormatter = (min: number, max: number) => (value: number) =>
  `${clampCssNumber(value, min, max)}px`

export function buildColumnsResponsiveStyle(
  input: ColumnsResponsiveInput
): ColumnsResponsiveStyle {
  const seed = JSON.stringify(input)
  const baseClass = toInstanceClass('alskar-columns', input.id, seed)

  const paddingTop = readResponsiveNumber(input.paddingTop, 0)
  const paddingRight = readResponsiveNumber(input.paddingRight, 0)
  const paddingBottom = readResponsiveNumber(input.paddingBottom, 0)
  const paddingLeft = readResponsiveNumber(input.paddingLeft, 0)

  const isCustomPadding = input.paddingMode === 'custom'
  const paddingLinked = input.paddingLinked !== false

  const paddingResolved: ColumnsSideValues = paddingLinked
    ? { top: paddingTop, right: paddingTop, bottom: paddingTop, left: paddingTop }
    : { top: paddingTop, right: paddingRight, bottom: paddingBottom, left: paddingLeft }

  const marginTop = readResponsiveNumber(input.marginTop, 0)
  const marginRight = readResponsiveNumber(input.marginRight, 0)
  const marginBottom = readResponsiveNumber(input.marginBottom, 0)
  const marginLeft = readResponsiveNumber(input.marginLeft, 0)

  const marginLinked = input.marginLinked !== false
  const marginResolved: ColumnsSideValues = marginLinked
    ? { top: marginTop, right: marginTop, bottom: marginTop, left: marginTop }
    : { top: marginTop, right: marginRight, bottom: marginBottom, left: marginLeft }

  const gapPx = readResponsiveNumber(input.gapPx, input.gapFallback ?? 6)
  const contentWidth = readResponsiveNumber(input.contentWidth, 0)

  const responsive = {
    padding: isCustomPadding && [paddingTop, paddingRight, paddingBottom, paddingLeft].some(isResponsiveObject),
    margin: [marginTop, marginRight, marginBottom, marginLeft].some(isResponsiveObject),
    gap: isResponsiveObject(input.gapPx),
    width: isResponsiveObject(input.contentWidth),
  }

  const cssParts: string[] = []

  if (responsive.padding) {
    cssParts.push(
      buildResponsiveBlockCss(`${baseClass}-p`, [
        { property: 'padding-top', values: paddingResolved.top, format: pxFormatter(0, 200) },
        { property: 'padding-right', values: paddingResolved.right, format: pxFormatter(0, 200) },
        { property: 'padding-bottom', values: paddingResolved.bottom, format: pxFormatter(0, 200) },
        { property: 'padding-left', values: paddingResolved.left, format: pxFormatter(0, 200) },
      ])
    )
  }

  if (responsive.margin) {
    cssParts.push(
      buildResponsiveBlockCss(`${baseClass}-m`, [
        { property: 'margin-top', values: marginResolved.top, format: pxFormatter(0, 200) },
        { property: 'margin-right', values: marginResolved.right, format: pxFormatter(0, 200) },
        { property: 'margin-bottom', values: marginResolved.bottom, format: pxFormatter(0, 200) },
        { property: 'margin-left', values: marginResolved.left, format: pxFormatter(0, 200) },
      ])
    )
  }

  if (responsive.gap) {
    cssParts.push(
      buildResponsiveBlockCss(`${baseClass}-g`, [
        { property: 'gap', values: gapPx, format: pxFormatter(0, 64) },
      ])
    )
  }

  if (responsive.width) {
    cssParts.push(
      buildResponsiveBlockCss(`${baseClass}-w`, [
        {
          property: 'max-width',
          values: contentWidth,
          // 0 = no custom width -> unconstrained (100%) instead of a broken max-width: 0
          format: (value) =>
            clampCssNumber(value, 0, 1600) > 0
              ? `${clampCssNumber(value, 0, 1600)}px`
              : '100%',
        },
      ])
    )
  }

  return {
    css: cssParts.filter(Boolean).join('\n'),
    classes: {
      padding: responsive.padding ? `${baseClass}-p` : '',
      margin: responsive.margin ? `${baseClass}-m` : '',
      width: responsive.width ? `${baseClass}-w` : '',
      gap: responsive.gap ? `${baseClass}-g` : '',
    },
    responsive,
    resolved: {
      padding: {
        top: paddingResolved.top.mobile,
        right: paddingResolved.right.mobile,
        bottom: paddingResolved.bottom.mobile,
        left: paddingResolved.left.mobile,
      },
      margin: {
        top: marginResolved.top.mobile,
        right: marginResolved.right.mobile,
        bottom: marginResolved.bottom.mobile,
        left: marginResolved.left.mobile,
      },
      contentWidth: contentWidth.desktop,
      gap: gapPx.mobile,
    },
  }
}
