import { FieldTab, type ComponentConfig } from '@puckeditor/core'
import type { BadgeProps } from '../types'
import { createColorPickerField } from '../fields/color-picker-field'
import { createSliderField } from '../fields/slider-field'
import { createTypographyField } from '../fields/typography-field'
import { cn, normalizeLinkHref, safeColorOr } from '../utils'
import { typographyClassNames } from '../typography'

export const Badge: ComponentConfig<BadgeProps> = {
  label: 'Badge',
  fields: {
    label: {
      type: 'text',
      label: 'Badge Text',
      // Inline editing: klik teks langsung di canvas
      contentEditable: true,
      placeholder: 'Badge',
    },
    href: {
      type: 'text',
      label: 'Link URL (Optional)',
    },
    targetBlank: {
      type: 'radio',
      label: 'Open In',
      options: [
        { label: 'Same Window', value: false },
        { label: 'New Tab (_blank)', value: true },
      ],
    },
    dot: {
      type: 'radio',
      label: 'Indicator Dot',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Dot', value: 'solid' },
        { label: 'Pulsing', value: 'pulse' },
      ],
    },
    variant: {
      type: 'select',
      label: 'Visual Style',
      options: [
        { label: 'Primary (Default)', value: 'default' },
        { label: 'Secondary', value: 'secondary' },
        { label: 'Muted', value: 'muted' },
        { label: 'Outline', value: 'outline' },
        { label: 'Destructive', value: 'destructive' },
        { label: 'Custom', value: 'custom' },
      ],
    },
    customColor: createColorPickerField({
      label: 'Custom Background Color',
    }),
    textColor: createColorPickerField({
      label: 'Custom Text Color',
    }),
    size: {
      type: 'select',
      label: 'Size',
      options: [
        { label: 'Small', value: 'sm' },
        { label: 'Standard (Default)', value: 'default' },
        { label: 'Large', value: 'lg' },
      ],
    },
    typography: createTypographyField({
      label: 'Typography',
    }),
    borderStyle: {
      type: 'select',
      label: 'Border Type',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Solid', value: 'solid' },
        { label: 'Dashed', value: 'dashed' },
        { label: 'Dotted', value: 'dotted' },
        { label: 'Double', value: 'double' },
      ],
    },
    borderWidthPx: createSliderField({
      label: 'Border Width',
      min: 0,
      max: 12,
      step: 1,
      unit: 'px',
    }),
    borderColor: createColorPickerField({
      label: 'Border Color',
    }),
    borderRadiusPx: createSliderField({
      label: 'Corner Radius',
      min: 0,
      max: 64,
      step: 1,
      unit: 'px',
      description: '0 = pill (fully rounded)',
    }),
    paddingXPx: createSliderField({
      label: 'Padding Horizontal',
      min: 0,
      max: 48,
      step: 2,
      unit: 'px',
      description: '0 = follow size preset',
    }),
    paddingYPx: createSliderField({
      label: 'Padding Vertical',
      min: 0,
      max: 24,
      step: 2,
      unit: 'px',
      description: '0 = follow size preset',
    }),
    align: {
      type: 'radio',
      label: 'Alignment',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Center', value: 'center' },
        { label: 'Right', value: 'right' },
      ],
    },
    paddingY: {
      type: 'select',
      label: 'Vertical Spacing',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Small', value: 'sm' },
        { label: 'Medium', value: 'md' },
        { label: 'Large', value: 'lg' },
      ],
    },
  },
  renderFields: ({ fields }) => (
    <>
      <FieldTab label="Content">
        {fields.label}
        {fields.href}
        {fields.targetBlank}
        {fields.dot}
      </FieldTab>
      <FieldTab label="Style">
        {fields.variant}
        {fields.size}
        {fields.typography}
        {fields.customColor}
        {fields.textColor}
        <div className="border-t border-border pt-2">
          {fields.borderStyle}
          {fields.borderWidthPx}
          {fields.borderColor}
          {fields.borderRadiusPx}
          {fields.paddingXPx}
          {fields.paddingYPx}
        </div>
      </FieldTab>
      <FieldTab label="Advanced">
        {fields.align}
        {fields.paddingY}
      </FieldTab>
    </>
  ),
  defaultProps: {
    label: 'New',
    href: '',
    targetBlank: false,
    align: 'left',
    variant: 'default',
    size: 'default',
    dot: 'none',
    paddingY: 'none',
    typography: {},
    borderStyle: 'none',
    borderWidthPx: 1,
    borderRadiusPx: 0,
    paddingXPx: 0,
    paddingYPx: 0,
  },
  render: ({
    label = 'New',
    href = '',
    targetBlank = false,
    align = 'left',
    variant = 'default',
    size = 'default',
    dot = 'none',
    customColor,
    textColor,
    paddingY = 'none',
    typography,
    borderStyle = 'none',
    borderWidthPx = 1,
    borderColor,
    borderRadiusPx = 0,
    paddingXPx = 0,
    paddingYPx = 0,
  }) => {
    // Sanitize before rendering: blocks `javascript:` and other unsafe schemes.
    const safeHref = normalizeLinkHref(href)

    const alignClasses: Record<string, string> = {
      left: 'justify-start',
      center: 'justify-center',
      right: 'justify-end',
    }

    const paddingClasses: Record<string, string> = {
      none: 'py-0',
      sm: 'py-2',
      md: 'py-4',
      lg: 'py-8',
    }

    const variantClasses: Record<string, string> = {
      default: 'bg-primary text-primary-foreground',
      secondary: 'bg-secondary text-secondary-foreground',
      muted: 'bg-muted text-muted-foreground',
      outline: 'border border-border text-foreground',
      destructive: 'bg-destructive text-white',
      custom: 'text-foreground',
    }

    const sizeClasses: Record<string, string> = {
      sm: 'px-2 py-0.5 text-xs',
      default: 'px-3 py-1 text-sm',
      lg: 'px-4 py-1.5 text-base',
    }

    const dotSizeClasses: Record<string, string> = {
      sm: 'size-1.5',
      default: 'size-2',
      lg: 'size-2.5',
    }

    const customStyle: React.CSSProperties = {}

    if (variant === 'custom') {
      if (customColor) customStyle.backgroundColor = safeColorOr(customColor, 'transparent')
      if (textColor) customStyle.color = safeColorOr(textColor, 'inherit')
    }

    // Border / radius / padding overrides (safe numeric values inline).
    if (borderStyle !== 'none' && borderWidthPx > 0) {
      customStyle.borderWidth = `${Math.max(0, Math.min(12, borderWidthPx))}px`
      customStyle.borderStyle = borderStyle
      if (borderColor) customStyle.borderColor = safeColorOr(borderColor, 'currentColor')
    }
    if (borderRadiusPx > 0) {
      customStyle.borderRadius = `${Math.max(0, Math.min(999, borderRadiusPx))}px`
    }
    if (paddingXPx > 0) customStyle.paddingLeft = customStyle.paddingRight = `${Math.min(48, paddingXPx)}px`
    if (paddingYPx > 0) customStyle.paddingTop = customStyle.paddingBottom = `${Math.min(24, paddingYPx)}px`

    const dotSize = dotSizeClasses[size] || 'size-2'

    const renderDot = () => {
      if (dot === 'solid') {
        return (
          <span
            aria-hidden="true"
            className={cn('shrink-0 rounded-full bg-current', dotSize)}
          />
        )
      }
      if (dot === 'pulse') {
        return (
          <span aria-hidden="true" className={cn('relative flex shrink-0', dotSize)}>
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-75" />
            <span className={cn('relative inline-flex rounded-full bg-current', dotSize)} />
          </span>
        )
      }
      return null
    }

    const badgeClasses = cn(
      'inline-flex max-w-full items-center gap-1.5 whitespace-nowrap whitespace-nowrap rounded-full font-medium',
      variantClasses[variant] || 'bg-primary text-primary-foreground',
      sizeClasses[size] || 'px-3 py-1 text-sm',
      typographyClassNames(typography)
    )

    const badge = (
      <span className={badgeClasses} style={customStyle}>
        {renderDot()}
        {label}
      </span>
    )

    return (
      <div
        className={cn(
          'flex w-full ',
          alignClasses[align] || 'justify-start',
          paddingClasses[paddingY] || 'py-0'
        )}
      >
        {safeHref ? (
          <a
            href={safeHref}
            target={targetBlank ? '_blank' : undefined}
            rel={targetBlank ? 'noreferrer noopener' : undefined}
          >
            {badge}
          </a>
        ) : (
          badge
        )}
      </div>
    )
  },
}
