import type { CSSProperties } from 'react'
import { DropZone, type PuckComponent } from '@puckeditor/core'
import type { ContainerProps } from '../../types'
import { readResponsiveNumber, responsiveGridColsClass } from '../../responsive'
import { sanitizeCssUrl, safeColorOr } from '../../utils'
import {
  BORDER_PRESET_CLASS,
  CONTENT_POSITION_CLASS,
  GAP_CLASS,
  GRID_JUSTIFY_ITEMS_CLASS,
  ITEMS_ALIGN_CLASS,
  JUSTIFY_CLASS,
  MAX_WIDTH_CLASS,
  OVERLAY_CLASS,
  PADDING_X_CLASS,
  PADDING_Y_CLASS,
  RADIUS_CLASS,
  RESET_INNER_CLASS,
  SHADOW_CLASS,
  TEXT_ALIGN_CLASS,
  VISIBILITY_CLASS,
} from './helpers'
import { buildContainerResponsiveStyle } from './responsive-style'

export const renderContainer: PuckComponent<ContainerProps> = (props) => {
  const {
    id,
    widthMode = 'full-bleed',
    maxWidth = '7xl',
    contentWidth = 0,
    display = 'block',
    gridColumns = 3,
    gridJustifyItems = 'stretch',
    flexDirection = 'row',
    flexDirectionMobile = 'column',
    reverseOnMobile = false,
    visibility = 'all',
    flexWrap = 'wrap',
    justifyContent = 'start',
    alignItems = 'stretch',
    gap = '6',
    gapPx,
    backgroundColor = 'transparent',
    backgroundImage = '',
    backgroundOverlay = 'none',
    backgroundSize = 'cover',
    backgroundPosition = 'center',
    background = 'transparent',
    gradientFrom = '',
    gradientTo = '',
    gradientAngle = 135,
    paddingMode = 'preset',
    paddingY = 'md',
    paddingX = 'md',
    paddingLinked = true,
    paddingTop,
    paddingRight,
    paddingBottom,
    paddingLeft,
    marginLinked = true,
    marginTop = 0,
    marginRight = 0,
    marginBottom = 0,
    marginLeft = 0,
    minHeightMode = 'none',
    minHeight = 0,
    contentPosition = 'middle',
    borderWidthPx = 0,
    borderStyle = 'solid',
    borderColor = '',
    borderRadius = 'none',
    borderRadiusPx,
    overflow = 'hidden',
    zIndex = 0,
    shadow = 'none',
    contentAlign = 'left',
  } = props

  const maxWClass = MAX_WIDTH_CLASS[maxWidth] || 'max-w-7xl'

  // Padding presets (active when paddingMode = 'preset', the default mode)
  const pyClass = PADDING_Y_CLASS[paddingY] || 'py-6 sm:py-8 md:py-10'
  const pxClass = PADDING_X_CLASS[paddingX] || 'px-4 sm:px-6 md:px-8'

  const isCustomPadding = paddingMode === 'custom'

  // Per-device styles for width / min-height / custom padding / margin / gap / border / radius
  const responsiveStyle = buildContainerResponsiveStyle({
    id,
    display,
    gapPx,
    borderWidthPx,
    borderRadiusPx,
    minHeightMode,
    contentWidth,
    minHeight,
    paddingMode,
    paddingLinked,
    paddingTop,
    paddingRight,
    paddingBottom,
    paddingLeft,
    marginLinked,
    marginTop,
    marginRight,
    marginBottom,
    marginLeft,
  })
  const { responsive, classes, resolved } = responsiveStyle

  // Content width (px) — inline fallback when not per-device
  const contentWidthStyle: CSSProperties | undefined =
    !responsive.width && resolved.contentWidth > 0
      ? { maxWidth: `${resolved.contentWidth}px` }
      : undefined

  // Custom per-side padding — inline fallback when not per-device
  const paddingStyle: CSSProperties =
    isCustomPadding && !responsive.padding
      ? {
          padding: `${resolved.padding.top || 0}px ${resolved.padding.right || 0}px ${
            resolved.padding.bottom || 0
          }px ${resolved.padding.left || 0}px`,
        }
      : {}

  // Margin (per-side) — inline fallback when not per-device
  const marginStyle: CSSProperties = responsive.margin
    ? {}
    : marginLinked === false
      ? {
          margin: `${resolved.margin.top || 0}px ${resolved.margin.right || 0}px ${
            resolved.margin.bottom || 0
          }px ${resolved.margin.left || 0}px`,
        }
      : resolved.margin.top
        ? { margin: `${resolved.margin.top}px` }
        : {}

  // Min height — inline fallback when not per-device
  const minHeightStyle: CSSProperties = responsive.minHeight
    ? {}
    : minHeightMode === 'px' && resolved.minHeight > 0
      ? { minHeight: `${resolved.minHeight}px` }
      : minHeightMode === 'vh' && resolved.minHeight > 0
        ? { minHeight: `${Math.min(100, resolved.minHeight)}vh` }
        : {}
  const isMinHeightActive = responsiveStyle.minHeightActive

  // Visibility control
  const visibilityClass = VISIBILITY_CLASS[visibility] || ''

  // Preset surface style
  const borderPresetClass = BORDER_PRESET_CLASS[background] || ''

  // Custom border overrides preset border (border-width moves to CSS when responsive)
  const customBorderStyle: CSSProperties = responsiveStyle.borderActive
    ? responsive.borderWidth
      ? {
          borderStyle,
          borderColor: borderColor || 'var(--border)',
        }
      : {
          border: `${resolved.borderWidthPx}px ${borderStyle} ${borderColor || 'var(--border)'}`,
        }
    : {}

  // Custom corner radius (px) wins over preset (inline fallback when non-responsive)
  const borderRadiusStyle: CSSProperties =
    !responsive.borderRadius && resolved.borderRadiusPx > 0
      ? { borderRadius: `${resolved.borderRadiusPx}px` }
      : {}

  const radiusClass = RADIUS_CLASS[borderRadius] || 'rounded-none'
  const shadowClass = SHADOW_CLASS[shadow] || ''
  const alignClass = TEXT_ALIGN_CLASS[contentAlign] || 'text-left'

  // Overlay styles
  const overlayClass = OVERLAY_CLASS[backgroundOverlay] || ''

  // Dynamic Inline Styles for Color, Gradient & Image
  const customStyle: CSSProperties = {}

  if (backgroundColor && backgroundColor !== 'transparent') {
    customStyle.backgroundColor = backgroundColor
  }

  // Custom gradient background (linear-gradient with angle)
  if (background === 'gradient-custom') {
    // Validate colors so user input can't break out of the CSS value.
    const gradientAngleSafe = Math.max(0, Math.min(360, Number(gradientAngle) || 135))
    customStyle.backgroundImage = `linear-gradient(${gradientAngleSafe}deg, ${safeColorOr(
      gradientFrom,
      '#0f172a'
    )}, ${safeColorOr(gradientTo, '#22c55e')})`
  }

  if (backgroundImage) {
    // Escape quotes/backslashes so input can't break out of url("...").
    const safeBackgroundImage = sanitizeCssUrl(backgroundImage)
    if (safeBackgroundImage) {
      customStyle.backgroundImage = `url("${safeBackgroundImage}")`
      customStyle.backgroundSize = backgroundSize || 'cover'
      customStyle.backgroundPosition = backgroundPosition || 'center'
      customStyle.backgroundRepeat = 'no-repeat'
    }
  }

  // Overflow & z-index
  const overflowClass = overflow === 'visible' ? 'overflow-visible' : 'overflow-hidden'
  const zIndexStyle: CSSProperties = zIndex ? { zIndex } : {}

  const contentPositionClass = CONTENT_POSITION_CLASS[contentPosition] || 'justify-center'

  // Gap preset classes — fallback when the gapPx slider is unset (gapPx overrides via inline style)
  const gapClass = GAP_CLASS[gap] || 'gap-4 sm:gap-6'

  // Flex layout classes with mobile direction & reverse option
  const flexWrapClass = flexWrap === 'nowrap' ? 'flex-nowrap' : 'flex-wrap'
  const justifyClass = JUSTIFY_CLASS[justifyContent] || 'justify-start'
  const itemsAlignClass = ITEMS_ALIGN_CLASS[alignItems] || 'items-stretch'
  const gridJustifyItemsClass =
    GRID_JUSTIFY_ITEMS_CLASS[gridJustifyItems] || 'justify-items-stretch'

  // Construct DropZone layout style & class
  let layoutClass = 'w-full'
  const dropZoneStyle: CSSProperties = {}

  // Custom gap (px) wins over the preset for flex & grid (inline fallback when non-responsive)
  if (gapPx !== undefined && display !== 'block' && !responsive.gap) {
    dropZoneStyle.gap = `${resolved.gapPx}px`
  }

  if (display === 'grid') {
    const cols = readResponsiveNumber(gridColumns, 3)
    layoutClass = `grid w-full ${responsiveGridColsClass(cols)} ${gridJustifyItemsClass} ${gapClass}`
    // justifyContent also works on grid (aligns the tracks)
    if (justifyContent !== 'start') layoutClass += ` ${justifyClass}`
  } else if (display === 'flex') {
    const isDesktopRow = flexDirection === 'row'
    const mobDir = flexDirectionMobile === 'same' ? flexDirection : flexDirectionMobile

    const mobileDirClass = mobDir === 'column'
      ? (reverseOnMobile ? 'flex-col-reverse' : 'flex-col')
      : (reverseOnMobile ? 'flex-row-reverse' : 'flex-row')

    const desktopDirClass = isDesktopRow ? 'md:flex-row' : 'md:flex-col'

    // Every block renders a `w-full` root wrapper. Inside a flex container that
    // makes each child claim a full line (with flex-wrap they all stack like a
    // column regardless of flex-direction). Force direct children to size to
    // their content so a flexible row actually lays items out side by side and
    // only wraps when the line is genuinely full.
    // NOTE: relies on Tailwind sorting arbitrary-variant utilities after plain
    // ones (verified: `w-auto` rule comes after `w-full` in generated CSS).
    const childWidthClass = '[&>*]:w-auto'

    layoutClass = `flex ${mobileDirClass} ${desktopDirClass} ${flexWrapClass} ${justifyClass} ${itemsAlignClass} ${gapClass} ${childWidthClass} w-full`
  }

  // Mode 1: Box / Kartu Terpusat (Contained Card)
  if (widthMode === 'contained') {
    return (
      <>
        {responsiveStyle.css && <style>{responsiveStyle.css}</style>}
        <div
          style={{ ...marginStyle }}
          className={`w-full mx-auto px-4 sm:px-6 ${isCustomPadding ? 'py-0' : pyClass} ${visibilityClass} ${classes.margin}`}
        >
          <div
            style={{ ...customStyle, ...paddingStyle, ...customBorderStyle, ...borderRadiusStyle, ...minHeightStyle, ...zIndexStyle }}
            className={`w-full mx-auto relative ${overflowClass} ${maxWClass} ${borderPresetClass} ${
              isCustomPadding ? '' : `${pxClass} ${pyClass}`
            } ${radiusClass} ${shadowClass} ${alignClass} ${
              isMinHeightActive ? 'flex flex-col' : ''
            } ${classes.padding} ${classes.minHeight} ${classes.surface} ${RESET_INNER_CLASS} transition-all`}
          >
            {/* Background Image Dark Overlay */}
            {backgroundImage && overlayClass && (
              <div className={`absolute inset-0 z-0 pointer-events-none ${overlayClass}`} />
            )}

            <div
              className={`relative z-1 w-full ${
                isMinHeightActive ? `flex grow flex-col ${contentPositionClass}` : ''
              }`}
            >
              <DropZone
                zone="default"
                disallow={['Hero']}
                className={`${layoutClass} ${classes.gap}`}
                style={dropZoneStyle}
              />
            </div>
          </div>
        </div>
      </>
    )
  }

  // Mode 2: Section Lebar Penuh (Full Bleed: background 100% layar, konten di tengah)
  return (
    <>
      {responsiveStyle.css && <style>{responsiveStyle.css}</style>}
      <section
        style={{ ...customStyle, ...paddingStyle, ...customBorderStyle, ...borderRadiusStyle, ...minHeightStyle, ...zIndexStyle, ...marginStyle }}
        className={`w-full relative flex flex-col ${overflowClass} ${borderPresetClass} ${
          isCustomPadding ? 'py-0' : pyClass
        } ${radiusClass} ${shadowClass} ${visibilityClass} ${classes.padding} ${classes.minHeight} ${classes.margin} ${classes.surface} transition-all`}
      >
        {/* Background Image Dark Overlay */}
        {backgroundImage && overlayClass && (
          <div className={`absolute inset-0 z-0 pointer-events-none ${overlayClass}`} />
        )}

        <div
          style={{ ...contentWidthStyle }}
          className={`w-full mx-auto relative z-1 ${
            isMinHeightActive ? `flex grow flex-col ${contentPositionClass}` : ''
          } ${maxWClass} ${isCustomPadding ? '' : pxClass} ${alignClass} ${classes.width} ${RESET_INNER_CLASS}`}
        >
          <DropZone
            zone="default"
            disallow={['Hero']}
            className={`${layoutClass} ${classes.gap}`}
            style={dropZoneStyle}
          />
        </div>
      </section>
    </>
  )
}
