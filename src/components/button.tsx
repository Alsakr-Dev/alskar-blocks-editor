import { FieldTab, type ComponentConfig } from '@puckeditor/core'
import type { ButtonProps } from '../types'
import { Button as UIButton } from '../ui/button'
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
const BUTTON_SIZE_MD_CLASS: Record<'sm' | 'default' | 'lg' | 'xl', string> = {
  sm: 'md:h-8 md:px-3 md:text-xs',
  default: 'md:h-9 md:px-4 md:text-sm',
  lg: 'md:h-11 md:px-6 md:text-base',
  xl: 'md:h-14 md:px-8 md:text-lg',
}

const BUTTON_SIZE_XL_CLASS: Record<'sm' | 'default' | 'lg' | 'xl', string> = {
  sm: 'xl:h-8 xl:px-3 xl:text-xs',
  default: 'xl:h-9 xl:px-4 xl:text-sm',
  lg: 'xl:h-11 xl:px-6 xl:text-base',
  xl: 'xl:h-14 xl:px-8 xl:text-lg',
}

export const Button: ComponentConfig<ButtonProps> = {
  label: 'Button',
  fields: {
    label: {
      type: 'text',
      label: 'Button Label',
      // Inline editing: klik teks langsung di canvas
      contentEditable: true,
      placeholder: 'Button',
    },
    href: {
      type: 'text',
      label: 'Link URL (href)',
    },
    targetBlank: {
      type: 'radio',
      label: 'Open In',
      options: [
        { label: 'Same Window', value: false },
        { label: 'New Tab (_blank)', value: true },
      ],
    },
    variant: {
      type: 'select',
      label: 'Visual Style',
      options: [
        { label: 'Primary (Default)', value: 'default' },
        { label: 'Secondary', value: 'secondary' },
        { label: 'Outline', value: 'outline' },
        { label: 'Ghost', value: 'ghost' },
        { label: 'Destructive', value: 'destructive' },
        { label: 'Link', value: 'link' },
      ],
    },
    size: createResponsiveSelectField<'sm' | 'default' | 'lg' | 'xl'>({
      label: 'Button Size',
      fallback: 'default',
      options: [
        { label: 'Small', value: 'sm' },
        { label: 'Standard (Default)', value: 'default' },
        { label: 'Large', value: 'lg' },
        { label: 'Extra Large', value: 'xl' },
      ],
    }),
    typography: createTypographyField({
      label: 'Typography',
    }),
    customColor: createColorPickerField({
      label: 'Custom Background Color',
    }),
    textColor: createColorPickerField({
      label: 'Custom Text Color',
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
    }),
    paddingXPx: createResponsiveSliderField({
      label: 'Padding Horizontal',
      min: 0,
      max: 96,
      step: 2,
      unit: 'px',
      fallback: 0,
      description: '0 = follow size preset',
    }),
    paddingYPx: createResponsiveSliderField({
      label: 'Padding Vertical',
      min: 0,
      max: 48,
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
        { label: 'Full Width', value: 'full' },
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
    label: 'Click Here',
    href: '#',
    targetBlank: false,
    align: 'left',
    variant: 'default',
    size: 'default',
    paddingY: 'sm',
    typography: {},
    borderStyle: 'none',
    borderWidthPx: 1,
    borderRadiusPx: 0,
    paddingXPx: 0,
    paddingYPx: 0,
  },
  render: ({
    id,
    label = 'Click Here',
    href = '#',
    targetBlank = false,
    align = 'left',
    variant = 'default',
    size = 'default',
    customColor,
    textColor,
    paddingY = 'sm',
    typography,
    borderStyle = 'none',
    borderWidthPx = 1,
    borderColor,
    borderRadiusPx = 0,
    paddingXPx = 0,
    paddingYPx = 0,
  }) => {
    const isFull = align === 'full'
    // Sanitize before rendering: blocks `javascript:` and other unsafe schemes.
    const safeHref = normalizeLinkHref(href) || '#'

    const alignClasses: Record<string, string> = {
      left: 'justify-start',
      center: 'justify-center',
      right: 'justify-end',
      full: 'justify-center',
    }

    const paddingClasses: Record<string, string> = {
      none: 'py-0',
      sm: 'py-2',
      md: 'py-4',
      lg: 'py-8',
      xl: 'py-8',
    }

    const resolvedSize = readResponsiveSelect(size, 'default')
    const isResponsiveSize = isResponsiveSelectObject(size)
    const sizeClasses = isResponsiveSize
      ? cn(
          resolvedSize.tablet !== resolvedSize.mobile && BUTTON_SIZE_MD_CLASS[resolvedSize.tablet],
          resolvedSize.desktop !== resolvedSize.tablet && BUTTON_SIZE_XL_CLASS[resolvedSize.desktop]
        )
      : ''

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
      'alskar-btn',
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
            { property: 'padding-left', values: paddingXResolved, min: 0, max: 96 },
            { property: 'padding-right', values: paddingXResolved, min: 0, max: 96 },
          ]
        : []),
      ...(responsivePaddingY
        ? [
            { property: 'padding-top', values: paddingYResolved, min: 0, max: 48 },
            { property: 'padding-bottom', values: paddingYResolved, min: 0, max: 48 },
          ]
        : []),
    ]

    const responsiveCss = [
      blockDeclarations.length ? buildResponsiveBlockCss(instanceClass, blockDeclarations) : '',
      optionalDeclarations.length ? buildResponsiveOptionalBlockCss(instanceClass, optionalDeclarations) : '',
    ]
      .filter(Boolean)
      .join('\n')

    const customStyle: React.CSSProperties = {
      ...(customColor ? { backgroundColor: safeColorOr(customColor, 'transparent') } : {}),
      ...(textColor ? { color: safeColorOr(textColor, 'inherit') } : {}),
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
      const px = clampCssNumber(paddingXResolved.desktop, 0, 96)
      customStyle.paddingLeft = customStyle.paddingRight = `${px}px`
    }
    if (!responsivePaddingY && paddingYResolved.desktop > 0) {
      const py = clampCssNumber(paddingYResolved.desktop, 0, 48)
      customStyle.paddingTop = customStyle.paddingBottom = `${py}px`
    }

    return (
      <>
        {responsiveCss && <style>{responsiveCss}</style>}
        <div
          className={cn(
            'w-full flex',
            alignClasses[align] || 'justify-start',
            paddingClasses[paddingY] || 'py-2'
          )}
        >
          <UIButton
            variant={variant}
            size={isResponsiveSize ? resolvedSize.mobile : resolvedSize.desktop}
            asChild
            style={customStyle}
            className={cn(
              sizeClasses,
              isFull && 'w-full',
              typographyClassNames(typography),
              responsiveCss && instanceClass
            )}
          >
            <a
              href={safeHref}
              target={targetBlank ? '_blank' : undefined}
              rel={targetBlank ? 'noreferrer noopener' : undefined}
            >
              {label}
            </a>
          </UIButton>
        </div>
      </>
    )
  },
}

export const ButtonBlock = Button
