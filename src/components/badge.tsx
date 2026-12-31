import { FieldTab, type ComponentConfig } from '@puckeditor/core'
import type { BadgeProps } from '../types'
import { createColorPickerField } from '../fields/color-picker-field'
import { createResponsiveSelectField } from '../fields/responsive-select-field'
import { createResponsiveSliderField } from '../fields/responsive-slider-field'
import { createTypographyField } from '../fields/typography-field'
import {
  buildResponsiveBlockCss,
  buildResponsiveOptionalBlockCss,
  clampCssNumber,
  isResponsiveObject,
  isResponsiveSelectObject,
  readResponsiveNumber,
  readResponsiveSelect,
  toInstanceClass,
} from '../responsive'
import { cn, normalizeLinkHref, safeColorOr } from '../utils'
import { typographyClassNames } from '../typography'

// Literal Tailwind class maps (scanned statically by host @source)
const BADGE_SIZE_BASE: Record<'sm' | 'default' | 'lg', string> = {
  sm: 'px-2 py-0.5 text-xs',
  default: 'px-3 py-1 text-sm',
  lg: 'px-4 py-1.5 text-base',
}

const BADGE_SIZE_MD: Record<'sm' | 'default' | 'lg', string> = {
  sm: 'md:px-2 md:py-0.5 md:text-xs',
  default: 'md:px-3 md:py-1 md:text-sm',
  lg: 'md:px-4 md:py-1.5 md:text-base',
}

const BADGE_SIZE_XL: Record<'sm' | 'default' | 'lg', string> = {
  sm: 'xl:px-2 xl:py-0.5 xl:text-xs',
  default: 'xl:px-3 xl:py-1 xl:text-sm',
  lg: 'xl:px-4 xl:py-1.5 xl:text-base',
}

const DOT_SIZE_BASE: Record<'sm' | 'default' | 'lg', string> = {
  sm: 'size-1.5',
  default: 'size-2',
  lg: 'size-2.5',
}

const DOT_SIZE_MD: Record<'sm' | 'default' | 'lg', string> = {
  sm: 'md:size-1.5',
  default: 'md:size-2',
  lg: 'md:size-2.5',
}

const DOT_SIZE_XL: Record<'sm' | 'default' | 'lg', string> = {
  sm: 'xl:size-1.5',
  default: 'xl:size-2',
  lg: 'xl:size-2.5',
}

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
    size: createResponsiveSelectField<'sm' | 'default' | 'lg'>({
      label: 'Size',
      fallback: 'default',
      options: [
        { label: 'Small', value: 'sm' },
        { label: 'Standard (Default)', value: 'default' },
        { label: 'Large', value: 'lg' },
      ],
    }),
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
    borderWidthPx: createResponsiveSliderField({
      label: 'Border Width',
      min: 0,
      max: 12,
      step: 1,
      unit: 'px',
      fallback: 1,
    }),
    borderColor: createColorPickerField({
      label: 'Border Color',
    }),
    borderRadiusPx: createResponsiveSliderField({
      label: 'Corner Radius',
      min: 0,
      max: 64,
      step: 1,
      unit: 'px',
      fallback: 0,
      description: '0 = pill (fully rounded)',
    }),
    paddingXPx: createResponsiveSliderField({
      label: 'Padding Horizontal',
      min: 0,
      max: 48,
      step: 2,
      unit: 'px',
      fallback: 0,
      description: '0 = follow size preset',
    }),
    paddingYPx: createResponsiveSliderField({
      label: 'Padding Vertical',
      min: 0,
      max: 24,
      step: 2,
      unit: 'px',
      fallback: 0,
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
    id,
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

    const resolvedSize = readResponsiveSelect(size, 'default')
    const isResponsiveSize = isResponsiveSelectObject(size)
    const sizeClass = isResponsiveSize
      ? cn(
          BADGE_SIZE_BASE[resolvedSize.mobile],
          resolvedSize.tablet !== resolvedSize.mobile && BADGE_SIZE_MD[resolvedSize.tablet],
          resolvedSize.desktop !== resolvedSize.tablet && BADGE_SIZE_XL[resolvedSize.desktop]
        )
      : BADGE_SIZE_BASE[resolvedSize.desktop] || 'px-3 py-1 text-sm'

    const dotSize = isResponsiveSize
      ? cn(
          DOT_SIZE_BASE[resolvedSize.mobile],
          resolvedSize.tablet !== resolvedSize.mobile && DOT_SIZE_MD[resolvedSize.tablet],
          resolvedSize.desktop !== resolvedSize.tablet && DOT_SIZE_XL[resolvedSize.desktop]
        )
      : DOT_SIZE_BASE[resolvedSize.desktop] || 'size-2'

    const borderWidthResolved = readResponsiveNumber(borderWidthPx, 1)
    const borderRadiusResolved = readResponsiveNumber(borderRadiusPx, 0)
    const paddingXResolved = readResponsiveNumber(paddingXPx, 0)
    const paddingYResolved = readResponsiveNumber(paddingYPx, 0)

    const hasBorder =
      borderStyle !== 'none' &&
      Math.max(borderWidthResolved.mobile, borderWidthResolved.tablet, borderWidthResolved.desktop) > 0
    const responsiveBorderWidth = hasBorder && isResponsiveObject(borderWidthPx)
    const responsiveRadius =
      isResponsiveObject(borderRadiusPx) &&
      Math.max(borderRadiusResolved.mobile, borderRadiusResolved.tablet, borderRadiusResolved.desktop) > 0
    const responsivePaddingX =
      isResponsiveObject(paddingXPx) &&
      Math.max(paddingXResolved.mobile, paddingXResolved.tablet, paddingXResolved.desktop) > 0
    const responsivePaddingY =
      isResponsiveObject(paddingYPx) &&
      Math.max(paddingYResolved.mobile, paddingYResolved.tablet, paddingYResolved.desktop) > 0

    const instanceClass = toInstanceClass(
      'alskar-badge',
      id,
      JSON.stringify({ borderWidthResolved, borderRadiusResolved, paddingXResolved, paddingYResolved })
    )

    const blockDeclarations = [
      ...(responsiveBorderWidth
        ? [
            {
              property: 'border-width',
              values: borderWidthResolved,
              format: (v: number) => `${clampCssNumber(v, 0, 12)}px`,
            },
          ]
        : []),
      ...(responsiveRadius
        ? [
            {
              property: 'border-radius',
              values: borderRadiusResolved,
              format: (v: number) => `${clampCssNumber(v, 0, 999)}px`,
            },
          ]
        : []),
    ]

    const optionalDeclarations = [
      ...(responsivePaddingX
        ? [
            { property: 'padding-left', values: paddingXResolved, min: 0, max: 48 },
            { property: 'padding-right', values: paddingXResolved, min: 0, max: 48 },
          ]
        : []),
      ...(responsivePaddingY
        ? [
            { property: 'padding-top', values: paddingYResolved, min: 0, max: 24 },
            { property: 'padding-bottom', values: paddingYResolved, min: 0, max: 24 },
          ]
        : []),
    ]

    const responsiveCss = [
      blockDeclarations.length ? buildResponsiveBlockCss(instanceClass, blockDeclarations) : '',
      optionalDeclarations.length ? buildResponsiveOptionalBlockCss(instanceClass, optionalDeclarations) : '',
    ]
      .filter(Boolean)
      .join('\n')

    const customStyle: React.CSSProperties = {}

    if (variant === 'custom') {
      if (customColor) customStyle.backgroundColor = safeColorOr(customColor, 'transparent')
      if (textColor) customStyle.color = safeColorOr(textColor, 'inherit')
    }

    // Border / radius / padding overrides (inline only when non-responsive).
    if (hasBorder) {
      if (!responsiveBorderWidth) {
        customStyle.borderWidth = `${clampCssNumber(borderWidthResolved.desktop, 0, 12)}px`
      }
      customStyle.borderStyle = borderStyle
      if (borderColor) customStyle.borderColor = safeColorOr(borderColor, 'currentColor')
    }
    if (!responsiveRadius && borderRadiusResolved.desktop > 0) {
      customStyle.borderRadius = `${clampCssNumber(borderRadiusResolved.desktop, 0, 999)}px`
    }
    if (!responsivePaddingX && paddingXResolved.desktop > 0) {
      const px = clampCssNumber(paddingXResolved.desktop, 0, 48)
      customStyle.paddingLeft = customStyle.paddingRight = `${px}px`
    }
    if (!responsivePaddingY && paddingYResolved.desktop > 0) {
      const py = clampCssNumber(paddingYResolved.desktop, 0, 24)
      customStyle.paddingTop = customStyle.paddingBottom = `${py}px`
    }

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
      'inline-flex max-w-full items-center gap-1.5 whitespace-nowrap rounded-full font-medium',
      variantClasses[variant] || 'bg-primary text-primary-foreground',
      sizeClass,
      typographyClassNames(typography),
      responsiveCss && instanceClass
    )

    const badge = (
      <span className={badgeClasses} style={customStyle}>
        {renderDot()}
        {label}
      </span>
    )

    return (
      <>
        {responsiveCss && <style>{responsiveCss}</style>}
        <div
          className={cn(
            'flex w-full',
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
      </>
    )
  },
}
