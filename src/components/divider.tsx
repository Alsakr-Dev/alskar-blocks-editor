import type { ComponentConfig } from '@measured/puck'
import type { DividerProps } from '../types'
import { createColorPickerField } from '../fields/color-picker-field'
import { cn } from '../utils'

export const Divider: ComponentConfig<DividerProps> = {
  label: 'Divider',
  fields: {
    style: {
      type: 'select',
      label: 'Line Style',
      options: [
        { label: 'Solid Line', value: 'solid' },
        { label: 'Dashed Line', value: 'dashed' },
        { label: 'Dotted Line', value: 'dotted' },
        { label: 'Gradient Glow', value: 'gradient' },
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
    },
    color: createColorPickerField({
      label: 'Line Color',
    }),
  },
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
    }

    const thicknessClasses: Record<string, string> = {
      thin: 'border-t',
      medium: 'border-t-2',
      thick: 'border-t-4',
    }

    const hasBadge = Boolean(label && label.trim().length > 0)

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
            <div
              className={cn(
                'grow',
                thicknessClasses[thickness] || 'border-t',
                borderStyleClasses[style] || 'border-solid',
                !color && 'border-border'
              )}
              style={color ? { borderColor: color } : undefined}
            />
            <span className="shrink-0 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground select-none">
              {label}
            </span>
            <div
              className={cn(
                'grow',
                thicknessClasses[thickness] || 'border-t',
                borderStyleClasses[style] || 'border-solid',
                !color && 'border-border'
              )}
              style={color ? { borderColor: color } : undefined}
            />
          </div>
        ) : style === 'gradient' ? (
          <div
            className={cn(
              'h-[2px] rounded-full',
              widthClasses[width] || 'w-full',
              alignClasses[align] || 'mx-auto',
              !color && 'bg-gradient-to-r from-transparent via-border to-transparent'
            )}
            style={
              color
                ? {
                    background: `linear-gradient(to right, transparent, ${color}, transparent)`,
                  }
                : undefined
            }
          />
        ) : (
          <div
            className={cn(
              widthClasses[width] || 'w-full',
              alignClasses[align] || 'mx-auto',
              thicknessClasses[thickness] || 'border-t',
              borderStyleClasses[style] || 'border-solid',
              !color && 'border-border'
            )}
            style={color ? { borderColor: color } : undefined}
          />
        )}
      </div>
    )
  },
}

