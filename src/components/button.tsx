import type { ComponentConfig } from '@measured/puck'
import type { ButtonProps } from '../types'
import { Button as UIButton } from '../ui/button'
import { createColorPickerField } from '../fields/color-picker-field'
import { cn } from '../utils'

export const Button: ComponentConfig<ButtonProps> = {
  label: 'Button',
  fields: {
    label: {
      type: 'text',
      label: 'Button Label',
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
      label: 'Vertical Padding',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Small', value: 'sm' },
        { label: 'Medium', value: 'md' },
        { label: 'Large', value: 'lg' },
      ],
    },
    customColor: createColorPickerField({
      label: 'Custom Background Color',
    }),
    textColor: createColorPickerField({
      label: 'Custom Text Color',
    }),
  },
  defaultProps: {
    label: 'Click Here',
    href: '#',
    targetBlank: false,
    align: 'left',
    variant: 'default',
    size: 'default',
    paddingY: 'sm',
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
  }) => {
    const isFull = align === 'full'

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
          className={cn(isFull && 'w-full')}
        >
          <a
            href={href || '#'}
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

