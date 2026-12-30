import { FieldTab, type ComponentConfig } from '@puckeditor/core'
import type { ButtonProps } from '../types'
import { Button as UIButton } from '../ui/button'
import { createColorPickerField } from '../fields/color-picker-field'
import { createSliderField } from '../fields/slider-field'
import { createTypographyField } from '../fields/typography-field'
import { cn, normalizeLinkHref } from '../utils'
import { typographyClassNames } from '../typography'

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
    size: {
      type: 'select',
      label: 'Button Size',
      options: [
        { label: 'Small', value: 'sm' },
        { label: 'Standard (Default)', value: 'default' },
        { label: 'Large', value: 'lg' },
        { label: 'Extra Large', value: 'xl' },
      ],
    },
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
    }),
    paddingXPx: createSliderField({
      label: 'Padding Horizontal',
      min: 0,
      max: 96,
      step: 2,
      unit: 'px',
      description: '0 = follow size preset',
    }),
    paddingYPx: createSliderField({
      label: 'Padding Vertical',
      min: 0,
      max: 48,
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

    const customStyle: React.CSSProperties = {
      ...(customColor ? { backgroundColor: customColor } : {}),
      ...(textColor ? { color: textColor } : {}),
    }

    // Border / radius / padding overrides (safe numeric values inline).
    if (borderStyle !== 'none' && borderWidthPx > 0) {
      customStyle.borderWidth = `${Math.max(0, Math.min(12, borderWidthPx))}px`
      customStyle.borderStyle = borderStyle
      if (borderColor) customStyle.borderColor = borderColor
    }
    if (borderRadiusPx > 0) {
      customStyle.borderRadius = `${Math.max(0, Math.min(999, borderRadiusPx))}px`
    }
    if (paddingXPx > 0) customStyle.paddingLeft = customStyle.paddingRight = `${Math.min(96, paddingXPx)}px`
    if (paddingYPx > 0) customStyle.paddingTop = customStyle.paddingBottom = `${Math.min(48, paddingYPx)}px`

    return (
      <div
        className={cn(
          'w-full flex',
          alignClasses[align] || 'justify-start',
          paddingClasses[paddingY] || 'py-2'
        )}
      >
        <UIButton
          variant={variant}
          size={size}
          asChild
          style={customStyle}
          className={cn(isFull && 'w-full', typographyClassNames(typography))}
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
    )
  },
}

export const ButtonBlock = Button
