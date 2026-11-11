import { FieldLabel, type CustomField } from '@measured/puck'
import { Palette, RotateCcw, Check } from 'lucide-react'
import { useRef } from 'react'
import { Input } from '../ui/input'

export interface ColorPickerFieldOptions {
  label?: string
  description?: string
  defaultColor?: string
  presets?: { label: string; value: string }[]
}

export const DEFAULT_PRESETS = [
  { label: 'Transparent', value: 'transparent' },
  { label: 'Pure White', value: '#ffffff' },
  { label: 'Light Muted', value: '#f8fafc' },
  { label: 'Cool Gray', value: '#e2e8f0' },
  { label: 'Lime Dark', value: '#062c2b' },
  { label: 'Emerald Dark', value: '#022c22' },
  { label: 'Navy Slate', value: '#021024' },
  { label: 'Slate Dark', value: '#0f172a' },
  { label: 'Zinc Dark', value: '#18181b' },
  { label: 'Deep Black', value: '#000000' },
]

export const TEXT_COLOR_PRESETS = [
  { label: 'Default', value: '' },
  { label: 'White', value: '#ffffff' },
  { label: 'Black', value: '#000000' },
  { label: 'Muted Gray', value: '#64748b' },
  { label: 'Dark Slate', value: '#1e293b' },
  { label: 'Lime Accent', value: '#84cc16' },
  { label: 'Emerald Green', value: '#10b981' },
  { label: 'Cyan Blue', value: '#06b6d4' },
  { label: 'Amber Yellow', value: '#f59e0b' },
]

function ColorPickerFieldRender({
  value,
  onChange,
  label = 'Background Color',
  description = 'Pick a color from the palette or enter a HEX code.',
  presets = DEFAULT_PRESETS,
}: {
  value: string | undefined
  onChange: (val: string) => void
  label?: string
  description?: string
  presets?: { label: string; value: string }[]
}) {
  const colorInputRef = useRef<HTMLInputElement>(null)
  const currentColor = value || 'transparent'
  const isTransparent = currentColor === 'transparent' || !currentColor

  // Safe hex color for HTML5 input type="color" (must be valid 7-char hex)
  const pickerColor =
    isTransparent || !currentColor.startsWith('#') || currentColor.length !== 7
      ? '#ffffff'
      : currentColor

  const handleHexChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value)
  }

  return (
    <FieldLabel label={label} icon={<Palette className="w-3.5 h-3.5" />}>
      <div className="space-y-2.5 pt-1">
        {/* Color preview box + Native Color Picker + Hex Input */}
        <div className="flex items-center gap-2">
          {/* Swatch & Picker trigger */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => colorInputRef.current?.click()}
              className="w-9 h-9 rounded-lg border-2 border-border/80 shadow-xs flex items-center justify-center overflow-hidden cursor-pointer transition-colors relative"
              title="Click to open color picker"
              style={{
                backgroundColor: isTransparent ? '#ffffff' : currentColor,
                backgroundImage: isTransparent
                  ? 'linear-gradient(45deg, #e5e7eb 25%, transparent 25%), linear-gradient(-45deg, #e5e7eb 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #e5e7eb 75%), linear-gradient(-45deg, transparent 75%, #e5e7eb 75%)'
                  : 'none',
                backgroundSize: '8px 8px',
                backgroundPosition: '0 0, 0 4px, 4px -4px, -4px 0px',
              }}
            >
              {isTransparent ? (
                <div className="w-full h-0.5 bg-red-500 rotate-45 transform" />
              ) : null}
            </button>

            {/* Hidden native input color */}
            <input
              ref={colorInputRef}
              type="color"
              value={pickerColor}
              onChange={(e) => onChange(e.target.value)}
              className="absolute inset-0 opacity-0 pointer-events-none w-0 h-0"
            />
          </div>

          {/* Hex Input */}
          <div className="flex-1 relative">
            <Input
              type="text"
              value={currentColor}
              onChange={handleHexChange}
              placeholder="#ffffff or transparent"
              className="h-9 text-xs font-mono bg-background"
            />
          </div>

          {/* Reset / Clear button */}
          <button
            type="button"
            onClick={() => onChange('transparent')}
            className="h-9 px-2.5 rounded-lg border border-border bg-muted/40 hover:bg-muted text-muted-foreground hover:text-foreground text-xs flex items-center gap-1 cursor-pointer transition-colors"
            title="Reset to transparent"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="text-[11px]">Reset</span>
          </button>
        </div>

        {/* Preset Color Swatches */}
        <div className="space-y-1">
          <span className="text-[10px] font-medium text-muted-foreground block">
            Color Presets:
          </span>
          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            {presets.map((preset) => {
              const active = currentColor === preset.value
              const presetTransparent = preset.value === 'transparent'

              return (
                <button
                  key={preset.value}
                  type="button"
                  onClick={() => onChange(preset.value)}
                  className={`w-6 h-6 rounded-md border flex items-center justify-center transition-all cursor-pointer relative ${
                    active
                      ? ' ring-1 scale-110 shadow-xs'
                      : 'border-border/70 hover:scale-105 hover:border-foreground/40'
                  }`}
                  style={{
                    backgroundColor: presetTransparent ? '#ffffff' : preset.value,
                    backgroundImage: presetTransparent
                      ? 'linear-gradient(45deg, #cbd5e1 25%, transparent 25%), linear-gradient(-45deg, #cbd5e1 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #cbd5e1 75%), linear-gradient(-45deg, transparent 75%, #cbd5e1 75%)'
                      : 'none',
                    backgroundSize: '6px 6px',
                    backgroundPosition: '0 0, 0 3px, 3px -3px, -3px 0px',
                  }}
                  title={preset.label}
                >
                  {presetTransparent && (
                    <div className="w-full h-0.5 bg-red-400 rotate-45 transform" />
                  )}
                  {active && !presetTransparent && (
                    <Check
                      className={`w-3.5 h-3.5 stroke-3 ${
                        preset.value === '#ffffff' ||
                        preset.value === '#f8fafc' ||
                        preset.value === '#e2e8f0'
                          ? 'text-black'
                          : 'text-white'
                      }`}
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {description && (
          <p className="text-[10px] text-muted-foreground/75 leading-tight">{description}</p>
        )}
      </div>
    </FieldLabel>
  )
}

export function createColorPickerField(options: ColorPickerFieldOptions = {}): CustomField<any> {
  const {
    label = 'Background Color',
    description = 'Pick a color from the palette or enter a HEX code.',
    presets = DEFAULT_PRESETS,
  } = options

  return {
    type: 'custom',
    label,
    render: ({ value, onChange }) => (
      <ColorPickerFieldRender
        value={value}
        onChange={onChange}
        label={label}
        description={description}
        presets={presets}
      />
    ),
  }
}
