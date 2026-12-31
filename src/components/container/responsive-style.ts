import {
  buildResponsiveBlockCss,
  clampCssNumber,
  isResponsiveObject,
  readResponsiveNumber,
  toInstanceClass,
  type ResolvedResponsiveNumber,
  type ResponsiveNumber,
} from '../../responsive'

export interface ContainerResponsiveInput {
  id?: string
  display?: 'block' | 'flex' | 'grid'
  gapPx?: ResponsiveNumber
  borderWidthPx?: ResponsiveNumber
  borderRadiusPx?: ResponsiveNumber
  minHeightMode?: 'none' | 'px' | 'vh'
  contentWidth?: ResponsiveNumber
  minHeight?: ResponsiveNumber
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
}

export interface SideValues {
  top: ResolvedResponsiveNumber
  right: ResolvedResponsiveNumber
  bottom: ResolvedResponsiveNumber
  left: ResolvedResponsiveNumber
}

export interface ContainerResponsiveStyle {
  /** Scoped media-query CSS for the responsive families (empty when none). */
  css: string
  /** Class to add to the element that receives each family (empty = not responsive). */
  classes: {
    /** Element that receives custom padding. */
    padding: string
    /** Element that receives margin. */
    margin: string
    /** Inner content element that receives max-width. */
    width: string
    /** Section/card element that receives min-height. */
    minHeight: string
    /** DropZone element that receives gap. */
    gap: string
    /** Section/card element that receives border-width / border-radius. */
    surface: string
  }
  /** Whether each family is rendered via scoped CSS (else inline style). */
  responsive: {
    padding: boolean
    margin: boolean
    width: boolean
    minHeight: boolean
    gap: boolean
    borderWidth: boolean
    borderRadius: boolean
  }
  /** Effective values for the inline-style (non-responsive) path. */
  resolved: {
    padding: { top: number; right: number; bottom: number; left: number }
    margin: { top: number; right: number; bottom: number; left: number }
    contentWidth: number
    minHeight: number
    gapPx: number
    borderWidthPx: number
    borderRadiusPx: number
  }
  /** Whether any min-height tier is greater than zero (drives flex layout). */
  minHeightActive: boolean
  /** Whether any border-width tier is greater than zero. */
  borderActive: boolean
}

const pxFormatter = (min: number, max: number) => (value: number) =>
  `${clampCssNumber(value, min, max)}px`

export function buildContainerResponsiveStyle(
  input: ContainerResponsiveInput
): ContainerResponsiveStyle {
  const seed = JSON.stringify(input)
  const baseClass = toInstanceClass('alskar-container', input.id, seed)

  const paddingTop = readResponsiveNumber(input.paddingTop, 0)
  const paddingRight = readResponsiveNumber(input.paddingRight, 0)
  const paddingBottom = readResponsiveNumber(input.paddingBottom, 0)
  const paddingLeft = readResponsiveNumber(input.paddingLeft, 0)

  const isCustomPadding = input.paddingMode === 'custom'
  const paddingLinked = input.paddingLinked !== false

  const paddingResolved: SideValues = paddingLinked
    ? { top: paddingTop, right: paddingTop, bottom: paddingTop, left: paddingTop }
    : { top: paddingTop, right: paddingRight, bottom: paddingBottom, left: paddingLeft }

  const marginTop = readResponsiveNumber(input.marginTop, 0)
  const marginRight = readResponsiveNumber(input.marginRight, 0)
  const marginBottom = readResponsiveNumber(input.marginBottom, 0)
  const marginLeft = readResponsiveNumber(input.marginLeft, 0)

  const marginLinked = input.marginLinked !== false
  const marginResolved: SideValues = marginLinked
    ? { top: marginTop, right: marginTop, bottom: marginTop, left: marginTop }
    : { top: marginTop, right: marginRight, bottom: marginBottom, left: marginLeft }

  const contentWidth = readResponsiveNumber(input.contentWidth, 0)
  const minHeight = readResponsiveNumber(input.minHeight, 0)
  const gapPx = readResponsiveNumber(input.gapPx, 0)
  const borderWidthPx = readResponsiveNumber(input.borderWidthPx, 0)
  const borderRadiusPx = readResponsiveNumber(input.borderRadiusPx, 0)

  const borderActive = Math.max(borderWidthPx.mobile, borderWidthPx.tablet, borderWidthPx.desktop) > 0

  const responsive = {
    padding:
      isCustomPadding &&
      [input.paddingTop, input.paddingRight, input.paddingBottom, input.paddingLeft].some(isResponsiveObject),
    margin: [input.marginTop, input.marginRight, input.marginBottom, input.marginLeft].some(isResponsiveObject),
    width: isResponsiveObject(input.contentWidth),
    minHeight:
      input.minHeightMode !== undefined &&
      input.minHeightMode !== 'none' &&
      isResponsiveObject(input.minHeight),
    gap: input.display !== 'block' && isResponsiveObject(input.gapPx),
    borderWidth: borderActive && isResponsiveObject(input.borderWidthPx),
    borderRadius:
      isResponsiveObject(input.borderRadiusPx) &&
      Math.max(borderRadiusPx.mobile, borderRadiusPx.tablet, borderRadiusPx.desktop) > 0,
  }

  const minHeightActive =
    input.minHeightMode === 'px' || input.minHeightMode === 'vh'
      ? Math.max(minHeight.mobile, minHeight.tablet, minHeight.desktop) > 0
      : false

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

  if (responsive.width) {
    cssParts.push(
      buildResponsiveBlockCss(`${baseClass}-w`, [
        {
          property: 'max-width',
          values: contentWidth,
          // 0 = no custom width -> unconstrained (100%) instead of a broken max-width: 0
          format: (value) =>
            clampCssNumber(value, 0, 4000) > 0
              ? `${clampCssNumber(value, 0, 4000)}px`
              : '100%',
        },
      ])
    )
  }

  if (responsive.minHeight) {
    const isVh = input.minHeightMode === 'vh'
    const minFormatter = isVh
      ? (value: number) => `${clampCssNumber(value, 0, 100)}vh`
      : pxFormatter(0, 1200)
    cssParts.push(
      buildResponsiveBlockCss(`${baseClass}-h`, [
        { property: 'min-height', values: minHeight, format: minFormatter },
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

  const surfaceDeclarations = [
    ...(responsive.borderWidth
      ? [{ property: 'border-width', values: borderWidthPx, format: pxFormatter(0, 16) }]
      : []),
    ...(responsive.borderRadius
      ? [{ property: 'border-radius', values: borderRadiusPx, format: pxFormatter(0, 64) }]
      : []),
  ]

  if (surfaceDeclarations.length) {
    cssParts.push(buildResponsiveBlockCss(`${baseClass}-s`, surfaceDeclarations))
  }

  return {
    css: cssParts.filter(Boolean).join('\n'),
    classes: {
      padding: responsive.padding ? `${baseClass}-p` : '',
      margin: responsive.margin ? `${baseClass}-m` : '',
      width: responsive.width ? `${baseClass}-w` : '',
      minHeight: responsive.minHeight ? `${baseClass}-h` : '',
      gap: responsive.gap ? `${baseClass}-g` : '',
      surface: surfaceDeclarations.length ? `${baseClass}-s` : '',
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
      minHeight: minHeight.desktop,
      gapPx: gapPx.desktop,
      borderWidthPx: borderWidthPx.desktop,
      borderRadiusPx: borderRadiusPx.desktop,
    },
    minHeightActive,
    borderActive,
  }
}
