import { useId, type ReactNode } from 'react'
import { FieldTab, type ComponentConfig } from '@puckeditor/core'
import type { DividerProps } from '../types'
import { createColorPickerField } from '../fields/color-picker-field'
import { cn } from '../utils'

/**
 * Styles rendered via CSS border. Everything else is drawn
 * as a repeating SVG pattern (wavy, zigzag, arrows, etc.).
 */
const CSS_LINE_STYLES = new Set(['solid', 'dashed', 'dotted', 'gradient'])

/** Repeating tile (24x12 units) for each decorative divider style. */
const PATTERN_TILES: Record<string, ReactNode> = {
  // Line
  double: (
    <>
      <line x1="0" y1="4" x2="24" y2="4" />
      <line x1="0" y1="9" x2="24" y2="9" />
    </>
  ),
  curly: (
    <path d="M0 6 c3 -6 6 -6 6 0 c0 6 3 6 3 0 c0 -6 3 -6 3 0 c0 6 3 6 3 0 c0 -6 3 -6 3 0 c0 6 3 6 3 0" />
  ),
  curved: <path d="M0 10 Q12 -2 24 10" />,
  slashes: (
    <>
      <line x1="2" y1="10" x2="9" y2="2" />
      <line x1="10" y1="10" x2="17" y2="2" />
    </>
  ),
  squared: <rect x="7" y="2.5" width="10" height="7" />,
  wavy: <path d="M0 6 q6 -6 12 0 q6 6 12 0" />,
  zigzag: <path d="M0 10 L6 2 L12 10 L18 2 L24 10" />,
  // Pattern
  multiple: (
    <>
      <line x1="0" y1="3.5" x2="24" y2="3.5" />
      <line x1="0" y1="6.5" x2="24" y2="6.5" />
      <line x1="0" y1="9.5" x2="24" y2="9.5" />
    </>
  ),
  arrows: <path d="M0 6 H15 M11 2 L17 6 L11 10" />,
  pluses: <path d="M12 2 V10 M8 6 H16" />,
  rhombus: <path d="M12 2 L18 6 L12 10 L6 6 Z" />,
  parallelogram: <path d="M7 3 H21 L17 9 H3 Z" />,
  rectangles: <rect x="6" y="2.5" width="12" height="7" />,
  // Tribal
  tribal: <path d="M0 6 H12 M8 2 L13 6 L8 10 M14 2 L19 6 L14 10 M20 6 H24" />,
}

/** Decorative divider rendered as a horizontally repeating SVG pattern. */
function DividerPattern({
  style,
  color,
  strokeWidth,
  className,
}: {
  style: string
  color: string
  strokeWidth: number
  className?: string
}) {
  const patternId = `divider-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const tile = PATTERN_TILES[style] || PATTERN_TILES.wavy

  return (
    <svg
      className={cn('block h-3 w-full', className)}
      aria-hidden="true"
      role="presentation"
    >
      <defs>
        <pattern id={patternId} width="24" height="12" patternUnits="userSpaceOnUse">
          <g
            stroke={color}
            strokeWidth={strokeWidth}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {tile}
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="12" fill={`url(#${patternId})`} />
    </svg>
  )
}

export const Divider: ComponentConfig<DividerProps> = {
  label: 'Divider',
  fields: {
    style: {
      type: 'select',
      label: 'Line Style',
      options: [
        // Line
        { label: 'Solid', value: 'solid' },
        { label: 'Double', value: 'double' },
        { label: 'Dotted', value: 'dotted' },
        { label: 'Dashed', value: 'dashed' },
        { label: 'Curly', value: 'curly' },
        { label: 'Curved', value: 'curved' },
        { label: 'Slashes', value: 'slashes' },
        { label: 'Squared', value: 'squared' },
        { label: 'Wavy', value: 'wavy' },
        { label: 'Zigzag', value: 'zigzag' },
        // Pattern
        { label: 'Multiple', value: 'multiple' },
        { label: 'Arrows', value: 'arrows' },
        { label: 'Pluses', value: 'pluses' },
        { label: 'Rhombus', value: 'rhombus' },
        { label: 'Parallelogram', value: 'parallelogram' },
        { label: 'Rectangles', value: 'rectangles' },
        // Tribal
        { label: 'Tribal', value: 'tribal' },
      ],
    },
    thickness: {
      type: 'select',
      label: 'Thickness',
      options: [
        { label: 'Thin (1px)', value: 'thin' },
        { label: 'Medium (2px)', value: 'medium' },
        { label: 'Thick (4px)', value: 'thick' },
      ],
    },
    width: {
      type: 'select',
      label: 'Width',
      options: [
        { label: 'Full Width (100%)', value: 'full' },
        { label: 'Wide (75%)', value: 'wide' },
        { label: 'Medium (50%)', value: 'medium' },
        { label: 'Narrow (25%)', value: 'narrow' },
      ],
    },
    align: {
      type: 'radio',
      label: 'Alignment',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Center', value: 'center' },
        { label: 'Right', value: 'right' },
      ],
    },
    spacing: {
      type: 'select',
      label: 'Vertical Spacing',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Small', value: 'sm' },
        { label: 'Standard', value: 'md' },
        { label: 'Large', value: 'lg' },
        { label: 'Extra Large', value: 'xl' },
      ],
    },
    label: {
      type: 'text',
      label: 'Badge / Text Label (Optional)',
      // Inline editing: klik teks langsung di canvas
      contentEditable: true,
      placeholder: 'Label',
    },
    color: createColorPickerField({
      label: 'Line Color',
    }),
  },
  renderFields: ({ fields }) => (
    <>
      <FieldTab label="Content">{fields.label}</FieldTab>
      <FieldTab label="Style">
        {fields.style}
        {fields.thickness}
        {fields.color}
      </FieldTab>
      <FieldTab label="Advanced">
        {fields.width}
        {fields.align}
        {fields.spacing}
      </FieldTab>
    </>
  ),
  defaultProps: {
    style: 'solid',
    thickness: 'thin',
    width: 'full',
    align: 'center',
    spacing: 'md',
    label: '',
  },
  render: ({
    style = 'solid',
    thickness = 'thin',
    width = 'full',
    align = 'center',
    spacing = 'md',
    color,
    label,
  }) => {
    const widthClasses: Record<string, string> = {
      full: 'w-full',
      wide: 'w-3/4',
      medium: 'w-1/2',
      narrow: 'w-1/4',
    }

    const alignClasses: Record<string, string> = {
      left: 'mr-auto',
      center: 'mx-auto',
      right: 'ml-auto',
    }

    const spacingClasses: Record<string, string> = {
      none: 'py-0',
      sm: 'py-2',
      md: 'py-4',
      lg: 'py-8',
      xl: 'py-12',
    }

    const borderStyleClasses: Record<string, string> = {
      solid: 'border-solid',
      dashed: 'border-dashed',
      dotted: 'border-dotted',
      gradient: 'border-solid',
    }

    const thicknessClasses: Record<string, string> = {
      thin: 'border-t',
      medium: 'border-t-2',
      thick: 'border-t-4',
    }

    const patternStrokeWidths: Record<string, number> = {
      thin: 1,
      medium: 2,
      thick: 3,
    }

    const isCssStyle = CSS_LINE_STYLES.has(style)
    const isPattern = style in PATTERN_TILES

    /** Renders one side of the divider line (CSS border or SVG pattern). */
    const renderLine = (withGrow: boolean) => {
      if (isCssStyle) {
        return (
          <div
            className={cn(
              withGrow && 'grow',
              thicknessClasses[thickness] || 'border-t',
              borderStyleClasses[style] || 'border-solid',
              !color && 'border-border'
            )}
            style={color ? { borderColor: color } : undefined}
          />
        )
      }

      if (isPattern) {
        return (
          <div className={cn(withGrow && 'grow')}>
            <DividerPattern
              style={style}
              color={color || 'currentColor'}
              strokeWidth={patternStrokeWidths[thickness] || 1}
              className={!color ? 'text-muted-foreground' : undefined}
            />
          </div>
        )
      }

      return null
    }

    // Saat inline editing aktif, `label` bisa berupa React element di mode
    // editor — hanya jalankan .trim() untuk string.
    const hasBadge = typeof label === 'string' ? label.trim().length > 0 : Boolean(label)

    return (
      <div className={cn('w-full', spacingClasses[spacing] || 'py-4')}>
        {hasBadge ? (
          <div
            className={cn(
              'relative flex items-center',
              widthClasses[width] || 'w-full',
              alignClasses[align] || 'mx-auto'
            )}
          >
            {renderLine(true)}
            <span className="shrink-0 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground select-none">
              {label}
            </span>
            {renderLine(true)}
          </div>
        ) : (
          <div className={cn(widthClasses[width] || 'w-full', alignClasses[align] || 'mx-auto')}>
            {renderLine(false)}
          </div>
        )}
      </div>
    )
  },
}
