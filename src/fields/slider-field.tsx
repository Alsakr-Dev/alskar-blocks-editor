import { FieldLabel, type CustomField } from '@puckeditor/core'
import { cn } from '../utils'
import { Slider } from '../ui/slider'
import { Input } from '../ui/input'

export interface SliderFieldOptions {
  label?: string
  min?: number
  max?: number
  step?: number
  /** Unit suffix shown next to the input, e.g. "px", "%". */
  unit?: string
  description?: string
}

function SliderFieldRender({
  value,
  onChange,
  label = 'Value',
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  description,
}: {
  value: any
  onChange: (val: any) => void
  label?: string
  min?: number
  max?: number
  step?: number
  unit?: string
  description?: string
}) {
  const numValue = typeof value === 'number' && !Number.isNaN(value) ? value : 0

  const handleInputChange = (raw: string) => {
    if (raw === '') {
      onChange(min)
      return
    }
    const parsed = Number.parseFloat(raw)
    if (Number.isNaN(parsed)) return
    onChange(Math.min(Math.max(parsed, min), max))
  }

  return (
    <FieldLabel label={label}>
      <div className="flex items-center gap-2.5 pt-1">
        <Slider
          value={[numValue]}
          min={min}
          max={max}
          step={step}
          onValueChange={(vals) => onChange(vals[0])}
          className="flex-1"
        />
        <div className="flex shrink-0 items-center">
          <Input
            type="number"
            min={min}
            max={max}
            step={step}
            value={numValue}
            onChange={(e) => handleInputChange(e.target.value)}
            className={cn('h-7 w-14 text-xs px-2 text-right bg-background', unit && 'rounded-r-none')}
          />
          {unit && (
            <span className="inline-flex h-7 items-center rounded-r-md border border-l-0 border-border bg-muted px-2 text-[10px] font-medium text-muted-foreground">
              {unit}
            </span>
          )}
        </div>
      </div>
      {description && (
        <p className="mt-1 text-[10px] text-muted-foreground/75 leading-tight">{description}</p>
      )}
    </FieldLabel>
  )
}

/**
 * Slider + numeric input custom field for numeric props
 * (width, height, opacity, radius, spacing, etc.).
 */
export function createSliderField(
  options: SliderFieldOptions = {}
): CustomField<number | undefined> {
  const {
    label = 'Value',
    min = 0,
    max = 100,
    step = 1,
    unit = '',
    description,
  } = options

  return {
    type: 'custom',
    label,
    render: ({ value, onChange }) => (
      <SliderFieldRender
        value={value}
        onChange={onChange}
        label={label}
        min={min}
        max={max}
        step={step}
        unit={unit}
        description={description}
      />
    ),
  }
}
