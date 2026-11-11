import type { ComponentConfig } from '@measured/puck'
import type { HeadingProps } from '../types'
import { createColorPickerField, TEXT_COLOR_PRESETS } from '../fields/color-picker-field'

export interface ExtendedHeadingProps extends HeadingProps {
  title?: string
  size?: string
}

export const Heading: ComponentConfig<HeadingProps> = {
  label: 'Heading',
  fields: {
    text: {
      type: 'textarea',
      label: 'Heading Text',
    },
    level: {
      type: 'select',
      label: 'Heading Level',
      options: [
        { label: 'H1 - Page Title', value: 'h1' },
        { label: 'H2 - Section Title', value: 'h2' },
        { label: 'H3 - Subtitle', value: 'h3' },
        { label: 'H4 - Small Heading', value: 'h4' },
        { label: 'H5', value: 'h5' },
        { label: 'H6', value: 'h6' },
      ],
    },
    color: createColorPickerField({
      label: 'Text Color',
      description: 'Choose a text color or enter a custom HEX value.',
      presets: TEXT_COLOR_PRESETS,
    }),
    align: {
      type: 'radio',
      label: 'Text Alignment',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Center', value: 'center' },
        { label: 'Right', value: 'right' },
      ],
    },
    style: {
      type: 'select',
      label: 'Visual Style',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'Lime Luxury Gradient', value: 'gradient-lime' },
        { label: 'Outline', value: 'outline' },
        { label: 'Muted Gray', value: 'muted' },
      ],
    },
    accentBar: {
      type: 'select',
      label: 'Accent Bar',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Gradient Accent Bar', value: 'gradient' },
        { label: 'Solid Accent Bar', value: 'solid' },
      ],
    },
    maxWidth: {
      type: 'select',
      label: 'Maximum Width',
      options: [
        { label: 'Full', value: 'full' },
        { label: 'Extra Wide', value: '5xl' },
        { label: 'Wide', value: '4xl' },
        { label: 'Medium', value: '3xl' },
        { label: 'Compact', value: '2xl' },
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
  defaultProps: {
    text: 'A Stunning Heading',
    level: 'h2',
    color: '',
    align: 'center',
    style: 'default',
    accentBar: 'gradient',
    maxWidth: '4xl',
    paddingY: 'md',
  },
  render: ({
    text,
    title,
    level = 'h2',
    size,
    color = '',
    align = 'center',
    style = 'default',
    accentBar = 'gradient',
    maxWidth = '4xl',
    paddingY = 'md',
  }: ExtendedHeadingProps) => {
    // Backward compatibility: support both 'text' and legacy 'title'
    const headingText = text || title || 'A Stunning Heading'

    // Backward compatibility: support both 'level' and legacy 'size'
    const currentLevel = (level || (size === 'display' ? 'h1' : size) || 'h2') as string

    const headingTagMap: Record<string, 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'> = {
      h1: 'h1',
      h2: 'h2',
      h3: 'h3',
      h4: 'h4',
      h5: 'h5',
      h6: 'h6',
    }
    const HeadingTag = headingTagMap[currentLevel] || 'h2'

    const headingSizeClass: Record<string, string> = {
      h1: 'text-4xl sm:text-5xl md:text-6xl lg:text-7xl',
      h2: 'text-3xl sm:text-4xl md:text-5xl',
      h3: 'text-2xl sm:text-3xl md:text-4xl',
      h4: 'text-xl sm:text-2xl md:text-3xl',
      h5: 'text-lg sm:text-xl md:text-2xl',
      h6: 'text-base sm:text-lg md:text-xl',
    }

    const isCustomColor = Boolean(color && color !== 'transparent')
    const customTextStyle: React.CSSProperties = isCustomColor ? { color } : {}

    const headingStyleClass: Record<string, string> = {
      'default': isCustomColor
        ? 'font-bold tracking-tight'
        : 'text-foreground font-bold tracking-tight',
      'gradient-lime': isCustomColor
        ? 'font-bold tracking-tight'
        : 'text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-lime-600 to-lime-500 dark:from-white dark:via-lime-200 dark:to-lime-500 font-bold tracking-tight',
      'outline':
        'text-transparent font-extrabold tracking-tight [-webkit-text-stroke:2px_var(--color-lime-500)]',
      'muted': isCustomColor
        ? 'font-semibold tracking-tight'
        : 'text-muted-foreground font-semibold tracking-tight',
    }

    const alignClass: Record<string, string> = {
      left: 'text-left',
      center: 'text-center',
      right: 'text-right',
    }

    const alignBarClass: Record<string, string> = {
      left: 'mr-auto',
      center: 'mx-auto',
      right: 'ml-auto',
    }

    const maxWClass: Record<string, string> = {
      full: 'max-w-full',
      '5xl': 'max-w-5xl',
      '4xl': 'max-w-4xl',
      '3xl': 'max-w-3xl',
      '2xl': 'max-w-2xl',
    }

    const pyClass: Record<string, string> = {
      none: 'py-0',
      sm: 'py-2 sm:py-3',
      md: 'py-4 sm:py-6',
      lg: 'py-8 sm:py-12',
    }

    const selectedSizeClass = headingSizeClass[currentLevel] || 'text-3xl sm:text-4xl md:text-5xl'
    const selectedStyleClass = headingStyleClass[style as string] || 'text-foreground font-bold tracking-tight'
    const selectedAlignClass = alignClass[align as string] || 'text-center'
    const selectedAlignBarClass = alignBarClass[align as string] || 'mx-auto'
    const selectedMaxWClass = maxWClass[maxWidth as string] || 'max-w-4xl'
    const selectedPyClass = pyClass[paddingY as string] || 'py-4 sm:py-6'

    return (
      <div className={`w-full ${selectedPyClass}`}>
        <div className={`mx-auto px-4 sm:px-6 ${selectedMaxWClass} ${selectedAlignClass}`}>
          <HeadingTag
            style={customTextStyle}
            className={`${selectedSizeClass} ${selectedStyleClass} transition-all`}
          >
            {headingText}
          </HeadingTag>

          {accentBar !== 'none' && (
            <div
              className={`mt-4 h-1 max-w-xs rounded-full ${
                accentBar === 'gradient'
                  ? 'bg-gradient-to-r from-transparent via-lime-500 to-transparent'
                  : 'bg-lime-500'
              } ${selectedAlignBarClass}`}
              aria-hidden="true"
            />
          )}
        </div>
      </div>
    )
  },
}
