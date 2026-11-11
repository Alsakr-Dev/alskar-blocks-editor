import type { ComponentConfig } from '@measured/puck'
import type { SpacerProps } from '../types'

export const Spacer: ComponentConfig<SpacerProps> = {
  label: 'Spacer',
  fields: {
    size: {
      type: 'select',
      label: 'Height',
      options: [
        { label: 'Extra Small', value: 'xs' },
        { label: 'Small', value: 'sm' },
        { label: 'Medium', value: 'md' },
        { label: 'Large', value: 'lg' },
        { label: 'Extra Large', value: 'xl' },
        { label: 'Huge', value: '2xl' },
        { label: 'Section Break', value: '3xl' },
      ],
    },
    divider: {
      type: 'select',
      label: 'Divider Line',
      options: [
        { label: 'None (Empty Space)', value: 'none' },
        { label: 'Solid Line', value: 'solid' },
        { label: 'Dashed Line', value: 'dashed' },
        { label: 'Gradient Glow', value: 'gradient' },
      ],
    },
    dividerWidth: {
      type: 'select',
      label: 'Divider Width',
      options: [
        { label: 'Standard Width', value: 'content' },
        { label: 'Full Width', value: 'full' },
        { label: 'Compact', value: 'compact' },
      ],
    },
  },
  defaultProps: {
    size: 'md',
    divider: 'none',
    dividerWidth: 'content',
  },
  render: ({ size = 'md', divider = 'none', dividerWidth = 'content' }) => {
    const heightMap: Record<string, string> = {
      'xs': 'min-h-[8px] py-1',
      'sm': 'min-h-[16px] py-2',
      'md': 'min-h-[32px] py-4',
      'lg': 'min-h-[48px] py-6',
      'xl': 'min-h-[64px] py-8',
      '2xl': 'min-h-[96px] py-12',
      '3xl': 'min-h-[128px] py-16',
    }

    const widthMap: Record<string, string> = {
      content: 'max-w-7xl mx-auto px-6',
      full: 'w-full px-0',
      compact: 'max-w-xs mx-auto px-4',
    }

    const currentHeight = heightMap[size] || heightMap.md
    const currentWidth = widthMap[dividerWidth] || widthMap.content

    return (
      <div
        className={`w-full flex items-center justify-center transition-all ${currentHeight}`}
        aria-hidden="true"
      >
        {divider === 'none' && (
          <div className="w-full h-full pointer-events-none" />
        )}

        {divider === 'solid' && (
          <div className={`w-full ${currentWidth}`}>
            <div className="w-full border-t border-border/60" />
          </div>
        )}

        {divider === 'dashed' && (
          <div className={`w-full ${currentWidth}`}>
            <div className="w-full border-t border-dashed border-border/80" />
          </div>
        )}

        {divider === 'gradient' && (
          <div className={`w-full ${currentWidth}`}>
            <div className="w-full h-px bg-gradient-to-r from-transparent via-lime-500/50 to-transparent" />
          </div>
        )}
      </div>
    )
  },
}
