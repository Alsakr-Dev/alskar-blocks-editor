import { FieldTab, type ComponentConfig } from '@puckeditor/core'
import type { SpacerProps } from '../types'
import { createResponsiveSliderField } from '../fields/responsive-slider-field'
import {
  buildResponsivePropertyCss,
  clampCssNumber,
  isResponsiveObject,
  readResponsiveNumber,
  toInstanceClass,
} from '../responsive'

export const Spacer: ComponentConfig<SpacerProps> = {
  label: 'Spacer',
  fields: {
    heightPx: createResponsiveSliderField({
      label: 'Height',
      min: 8,
      max: 512,
      step: 2,
      unit: 'px',
      fallback: 32,
      description: 'Per-device height. Devices without a value inherit the Desktop value.',
    }),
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
  renderFields: ({ fields }) => (
    <>
      <FieldTab label="Content">{fields.heightPx}</FieldTab>
      <FieldTab label="Style">{fields.divider}</FieldTab>
      <FieldTab label="Advanced">{fields.dividerWidth}</FieldTab>
    </>
  ),
  defaultProps: {
    heightPx: 32,
    divider: 'none',
    dividerWidth: 'content',
  },
  render: ({ heightPx = 32, divider = 'none', dividerWidth = 'content', id }) => {
    const widthMap: Record<string, string> = {
      content: 'max-w-7xl mx-auto px-6',
      full: 'w-full px-0',
      compact: 'max-w-xs mx-auto px-4',
    }

    const resolved = readResponsiveNumber(heightPx, 32)
    const isResponsive = isResponsiveObject(heightPx)
    const widthClass = widthMap[dividerWidth] || widthMap.content

    // Per-device heights only: scoped media-query CSS (values are clamped numbers)
    const instanceClass = toInstanceClass('alskar-spacer', id, `h${JSON.stringify(resolved)}`)
    const responsiveCss = isResponsive
      ? buildResponsivePropertyCss(instanceClass, 'min-height', resolved, { min: 0, max: 512 })
      : ''

    return (
      <>
        {responsiveCss && <style>{responsiveCss}</style>}
        <div
          className={`w-full flex items-center justify-center transition-all ${responsiveCss ? instanceClass : ''}`}
          style={responsiveCss ? undefined : { minHeight: `${clampCssNumber(resolved.desktop, 0, 512)}px` }}
          aria-hidden="true"
        >
          {divider === 'none' && (
            <div className="w-full h-full pointer-events-none" />
          )}

          {divider === 'solid' && (
            <div className={`w-full ${widthClass}`}>
              <div className="w-full border-t border-border/60" />
            </div>
          )}

          {divider === 'dashed' && (
            <div className={`w-full ${widthClass}`}>
              <div className="w-full border-t border-dashed border-border/80" />
            </div>
          )}

          {divider === 'gradient' && (
            <div className={`w-full ${widthClass}`}>
              <div className="w-full h-px bg-gradient-to-r from-transparent via-lime-500/50 to-transparent" />
            </div>
          )}
        </div>
      </>
    )
  },
}
