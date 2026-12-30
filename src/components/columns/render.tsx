import type { CSSProperties } from 'react'
import { DropZone, type PuckComponent } from '@puckeditor/core'
import type { ColumnsProps } from '../../types'
import { readResponsiveNumber, responsiveGridColsClass, clampCssNumber } from '../../responsive'
import {
  COLUMNS_ALIGN_CLASS,
  COLUMNS_BG_PADDING_CLASS,
  COLUMNS_BG_VISUAL_CLASS,
  COLUMNS_MAX_WIDTH_CLASS,
  COLUMNS_PADDING_Y_CLASS,
  LEGACY_GAP_NUMBER,
} from './helpers'
import { buildColumnsResponsiveStyle } from './responsive-style'

export const renderColumns: PuckComponent<ColumnsProps> = ({
  id,
  title,
  subtitle,
  headerAlign = 'left',
  columns = '3',
  gridColumns,
  gapPx,
  gap,
  verticalAlign = 'start',
  paddingMode = 'preset',
  paddingY = 'md',
  paddingLinked = true,
  paddingTop,
  paddingRight,
  paddingBottom,
  paddingLeft,
  marginLinked = true,
  marginTop,
  marginRight,
  marginBottom,
  marginLeft,
  contentWidth,
  maxWidth = '6xl',
  background = 'transparent',
}) => {
  const maxWClass = COLUMNS_MAX_WIDTH_CLASS[maxWidth] || 'max-w-7xl'

  const isCustomPadding = paddingMode === 'custom'

  // Per-device styles for columns / custom gap / custom padding / margin
  const responsiveStyle = buildColumnsResponsiveStyle({
    id,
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
    gapPx,
    gapFallback: gap !== undefined ? LEGACY_GAP_NUMBER[gap] : undefined,
    contentWidth,
  })
  const { responsive, classes, resolved } = responsiveStyle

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

  // Layout presets
  const gridColsClass: Record<string, string> = {
    '1': 'grid grid-cols-1',
    '2': 'grid grid-cols-1 md:grid-cols-2',
    '3': 'grid grid-cols-1 md:grid-cols-3',
    '4': 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4',
    'split-left-wide': 'grid grid-cols-1 md:grid-cols-3',
    'split-right-wide': 'grid grid-cols-1 md:grid-cols-3',
  }

  // Per-device column count (responsive slider) — overrides the Layout preset.
  // Quantized values must stay as literal Tailwind classes via responsiveGridColsClass.
  const colsResolved = readResponsiveNumber(gridColumns, 0)
  const gridColsResponsive =
    colsResolved.desktop > 0 || colsResolved.tablet > 0 || colsResolved.mobile > 0

  const alignClass = COLUMNS_ALIGN_CLASS[verticalAlign] || 'items-start'
  const pyClass = isCustomPadding ? '' : COLUMNS_PADDING_Y_CLASS[paddingY] || 'py-8'
  const bgVisualClass = COLUMNS_BG_VISUAL_CLASS[background] || ''
  // Preset padding is suppressed in custom mode so the per-side values win
  const bgPaddingClass = isCustomPadding ? '' : COLUMNS_BG_PADDING_CLASS[background] || ''

  // Custom gap (px) — inline style when not per-device (there is no preset class anymore)
  const dropZoneStyle: CSSProperties = {}
  if (!responsive.gap) {
    dropZoneStyle.gap = `${clampCssNumber(resolved.gap, 0, 64)}px`
  }

  const gridClass = gridColsResponsive
    ? `grid w-full ${responsiveGridColsClass(colsResolved)}`
    : `${gridColsClass[columns] || gridColsClass['3']}`

  // Content width (px) — inline fallback when not per-device
  const contentWidthStyle: CSSProperties | undefined =
    !responsive.width && resolved.contentWidth > 0
      ? { maxWidth: `${resolved.contentWidth}px` }
      : undefined

  return (
    <>
      {responsiveStyle.css && <style>{responsiveStyle.css}</style>}
      <div
        style={{ ...marginStyle, ...contentWidthStyle }}
        className={`w-full mx-auto px-6 ${maxWClass} ${pyClass} ${classes.margin} ${classes.width} [&_[data-puck-dropzone]_.puck-container]:px-0 [&_[data-puck-dropzone]_.puck-container]:py-1 [&_[data-puck-dropzone]_.puck-container]:max-w-full`}
      >
        <div
          style={{ ...paddingStyle }}
          className={`${bgVisualClass} ${bgPaddingClass} ${classes.padding}`}
        >
          {(title || subtitle) && (
            <div
              className={`mb-8 ${headerAlign === 'center' ? 'text-center' : 'text-left'}`}
            >
              {title && (
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-2xl">
                  {subtitle}
                </p>
              )}
            </div>
          )}

          <div
            style={dropZoneStyle}
            className={`${gridClass} ${alignClass} w-full ${classes.gap}`}
          >
            {columns === '1' && (
              <div className="w-full min-w-0">
                <DropZone zone="column-1" disallow={['Hero', 'Columns']} />
              </div>
            )}

            {columns === '2' && (
              <>
                <div className="w-full min-w-0">
                  <DropZone zone="column-1" disallow={['Hero', 'Columns']} />
                </div>
                <div className="w-full min-w-0">
                  <DropZone zone="column-2" disallow={['Hero', 'Columns']} />
                </div>
              </>
            )}

            {columns === '3' && (
              <>
                <div className="w-full min-w-0">
                  <DropZone zone="column-1" disallow={['Hero', 'Columns']} />
                </div>
                <div className="w-full min-w-0">
                  <DropZone zone="column-2" disallow={['Hero', 'Columns']} />
                </div>
                <div className="w-full min-w-0">
                  <DropZone zone="column-3" disallow={['Hero', 'Columns']} />
                </div>
              </>
            )}

            {columns === '4' && (
              <>
                <div className="w-full min-w-0">
                  <DropZone zone="column-1" disallow={['Hero', 'Columns']} />
                </div>
                <div className="w-full min-w-0">
                  <DropZone zone="column-2" disallow={['Hero', 'Columns']} />
                </div>
                <div className="w-full min-w-0">
                  <DropZone zone="column-3" disallow={['Hero', 'Columns']} />
                </div>
                <div className="w-full min-w-0">
                  <DropZone zone="column-4" disallow={['Hero', 'Columns']} />
                </div>
              </>
            )}

            {columns === 'split-left-wide' && (
              <>
                <div className="w-full min-w-0 md:col-span-2">
                  <DropZone zone="column-1" disallow={['Hero', 'Columns']} />
                </div>
                <div className="w-full min-w-0 md:col-span-1">
                  <DropZone zone="column-2" disallow={['Hero', 'Columns']} />
                </div>
              </>
            )}

            {columns === 'split-right-wide' && (
              <>
                <div className="w-full min-w-0 md:col-span-1">
                  <DropZone zone="column-1" disallow={['Hero', 'Columns']} />
                </div>
                <div className="w-full min-w-0 md:col-span-2">
                  <DropZone zone="column-2" disallow={['Hero', 'Columns']} />
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
