import { FieldTab, FieldGroup, type ComponentConfig } from '@puckeditor/core'
import type { IconProps } from '../types'
import { createIconPickerField, resolveIconOption } from '../fields/icon-picker-field'
import { createColorPickerField, TEXT_COLOR_PRESETS } from '../fields/color-picker-field'
import { createSliderField } from '../fields/slider-field'
import { createResponsiveSliderField } from '../fields/responsive-slider-field'
import {
  buildResponsiveBlockCss,
  clampCssNumber,
  isResponsiveObject,
  readResponsiveNumber,
  toInstanceClass,
} from '../responsive'
import { cn, normalizeLinkHref } from '../utils'

export const Icon: ComponentConfig<IconProps> = {
  label: 'Icon',
  fields: {
    icon: createIconPickerField({ label: 'Icon' }),
    href: { type: 'text', label: 'Link URL (Optional)' },
    targetBlank: { type: 'radio', label: 'Open Link In', options: [
      { label: 'Same Tab', value: 'same' },
      { label: 'New Tab', value: 'blank' },
    ] },
    iconColor: createColorPickerField({
      label: 'Icon Color',
      presets: TEXT_COLOR_PRESETS,
    }),
    sizePx: createResponsiveSliderField({
      label: 'Icon Size',
      min: 16,
      max: 256,
      step: 2,
      unit: 'px',
      fallback: 24,
    }),
    strokeWidth: createSliderField({
      label: 'Stroke Width',
      min: 0.5,
      max: 3,
      step: 0.25,
    }),
    backgroundColor: createColorPickerField({
      label: 'Background Color',
    }),
    paddingPx: createResponsiveSliderField({
      label: 'Padding',
      min: 0,
      max: 64,
      step: 2,
      unit: 'px',
      fallback: 12,
    }),
    borderRadiusPx: createResponsiveSliderField({
      label: 'Corner Radius',
      min: 0,
      max: 48,
      step: 1,
      unit: 'px',
      fallback: 8,
    }),
    shadow: { type: 'select', label: 'Shadow', options: [
      { label: 'None', value: 'none' },
      { label: 'Small', value: 'sm' },
      { label: 'Medium', value: 'md' },
      { label: 'Large', value: 'lg' },
    ] },
    align: { type: 'radio', label: 'Alignment', options: [
      { label: 'Left', value: 'left' },
      { label: 'Center', value: 'center' },
      { label: 'Right', value: 'right' },
    ] },
    maxWidth: { type: 'select', label: 'Content Width', options: [
      { label: 'Full Width', value: 'full' },
      { label: 'Max 2XL', value: '2xl' },
      { label: 'Max 3XL', value: '3xl' },
      { label: 'Max 4XL', value: '4xl' },
      { label: 'Max 5XL', value: '5xl' },
      { label: 'Max 6XL', value: '6xl' },
    ] },
    paddingY: { type: 'select', label: 'Vertical Spacing', options: [
      { label: 'None', value: 'none' },
      { label: 'Small', value: 'sm' },
      { label: 'Standard', value: 'md' },
      { label: 'Large', value: 'lg' },
    ] },
  },
  renderFields: ({ fields }) => (
    <>
      <FieldTab label="Content">
        {fields.icon}
        <FieldGroup label="Link">
          {fields.href}
          {fields.targetBlank}
        </FieldGroup>
      </FieldTab>
      <FieldTab label="Style">
        <FieldGroup label="Icon">
          {fields.iconColor}
          {fields.sizePx}
          {fields.strokeWidth}
        </FieldGroup>
        <FieldGroup label="Background">
          {fields.backgroundColor}
          {fields.paddingPx}
          {fields.borderRadiusPx}
          {fields.shadow}
        </FieldGroup>
      </FieldTab>
      <FieldTab label="Advanced">
        {fields.align}
        {fields.maxWidth}
        {fields.paddingY}
      </FieldTab>
    </>
  ),
  defaultProps: {
    icon: 'Sparkles',
    href: '',
    targetBlank: 'same',
    iconColor: '#021024',
    sizePx: 24,
    strokeWidth: 2,
    backgroundColor: 'transparent',
    paddingPx: 12,
    borderRadiusPx: 8,
    shadow: 'none',
    align: 'center',
    maxWidth: 'full',
    paddingY: 'none',
  },
  render: ({
    id,
    icon = 'Sparkles',
    href = '',
    targetBlank = 'same',
    iconColor,
    sizePx = 24,
    strokeWidth = 2,
    backgroundColor,
    paddingPx = 12,
    borderRadiusPx = 8,
    shadow = 'none',
    align = 'center',
    maxWidth = 'full',
    paddingY = 'none',
  }) => {
    const { icon: LucideIcon } = resolveIconOption(icon)

    const alignClasses: Record<string, string> = {
      left: 'justify-start',
      center: 'justify-center',
      right: 'justify-end',
    }

    const maxWidthClasses: Record<string, string> = {
      full: '',
      '2xl': 'max-w-2xl',
      '3xl': 'max-w-3xl',
      '4xl': 'max-w-4xl',
      '5xl': 'max-w-5xl',
      '6xl': 'max-w-6xl',
    }

    const spacingClasses: Record<string, string> = {
      none: 'py-0',
      sm: 'py-2',
      md: 'py-4',
      lg: 'py-8',
    }

    const shadowClasses: Record<string, string> = {
      none: '',
      sm: 'shadow-sm',
      md: 'shadow-md',
      lg: 'shadow-lg',
    }

    const sizeResolved = readResponsiveNumber(sizePx, 24)
    const paddingResolved = readResponsiveNumber(paddingPx, 12)
    const radiusResolved = readResponsiveNumber(borderRadiusPx, 8)

    const responsiveSize = isResponsiveObject(sizePx)
    const responsivePadding = isResponsiveObject(paddingPx)
    const responsiveRadius = isResponsiveObject(borderRadiusPx)

    const baseClass = toInstanceClass(
      'alskar-icon',
      id,
      JSON.stringify({ sizeResolved, paddingResolved, radiusResolved })
    )
    const boxClass = `${baseClass}-box`
    const svgClass = `${baseClass}-svg`

    const boxDeclarations = [
      ...(responsivePadding
        ? [
            {
              property: 'padding',
              values: paddingResolved,
              format: (v: number) => `${clampCssNumber(v, 0, 64)}px`,
            },
          ]
        : []),
      ...(responsiveRadius
        ? [
            {
              property: 'border-radius',
              values: radiusResolved,
              format: (v: number) => `${clampCssNumber(v, 0, 48)}px`,
            },
          ]
        : []),
    ]

    const svgDeclarations = responsiveSize
      ? [
          {
            property: 'width',
            values: sizeResolved,
            format: (v: number) => `${clampCssNumber(v, 16, 256)}px`,
          },
          {
            property: 'height',
            values: sizeResolved,
            format: (v: number) => `${clampCssNumber(v, 16, 256)}px`,
          },
        ]
      : []

    const responsiveCss = [
      boxDeclarations.length ? buildResponsiveBlockCss(boxClass, boxDeclarations) : '',
      svgDeclarations.length ? buildResponsiveBlockCss(svgClass, svgDeclarations) : '',
    ]
      .filter(Boolean)
      .join('\n')

    const badge = (
      <span
        className={cn(
          'inline-flex items-center justify-center',
          shadowClasses[shadow],
          boxDeclarations.length > 0 && boxClass
        )}
        style={{
          color: iconColor || undefined,
          backgroundColor: backgroundColor || undefined,
          ...(responsivePadding ? {} : { padding: clampCssNumber(paddingResolved.desktop, 0, 64) }),
          ...(responsiveRadius ? {} : { borderRadius: clampCssNumber(radiusResolved.desktop, 0, 48) }),
        }}
      >
        <LucideIcon
          size={responsiveSize ? undefined : clampCssNumber(sizeResolved.desktop, 16, 256)}
          className={responsiveSize ? svgClass : undefined}
          strokeWidth={strokeWidth}
          aria-hidden="true"
        />
      </span>
    )

    // Sanitize at the source: blocks `javascript:` and other unsafe schemes.
    const safeHref = normalizeLinkHref(href)

    return (
      <>
        {responsiveCss && <style>{responsiveCss}</style>}
        <div className={cn('w-full', spacingClasses[paddingY])}>
          <div className={cn('flex', maxWidthClasses[maxWidth], alignClasses[align])}>
            {safeHref ? (
              <a
                href={safeHref}
                target={targetBlank === 'blank' ? '_blank' : undefined}
                rel={targetBlank === 'blank' ? 'noopener noreferrer' : undefined}
                className="inline-flex transition-transform hover:scale-105"
              >
                {badge}
              </a>
            ) : (
              badge
            )}
          </div>
        </div>
      </>
    )
  },
}
