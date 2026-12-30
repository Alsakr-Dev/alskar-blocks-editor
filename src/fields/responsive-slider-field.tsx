import { useState } from 'react'
import { FieldLabel, type CustomField } from '@puckeditor/core'
import { Monitor, RotateCcw, Smartphone, Tablet } from 'lucide-react'
import { cn } from '../utils'
import { Slider } from '../ui/slider'
import { Input } from '../ui/input'
import {
  type ResponsiveDevice,
  type ResponsiveNumber,
  readResponsiveNumber,
  resetResponsiveDevice,
  setResponsiveDevice,
} from '../responsive'

export interface ResponsiveSliderFieldOptions {
  label?: string
  min?: number
  max?: number
  step?: number
  /** Unit suffix shown next to the input, e.g. "px". */
  unit?: string
  /** Value assumed when no device has an explicit value. */
  fallback?: number
  description?: string
}

const DEVICE_ORDER: Array<{ key: ResponsiveDevice; label: string; icon: typeof Monitor }> = [
  { key: 'desktop', label: 'Desktop', icon: Monitor },
  { key: 'tablet', label: 'Tablet', icon: Tablet },
  { key: 'mobile', label: 'Mobile', icon: Smartphone },
]

function DeviceSwitch({
  device,
  onSelect,
  explicit,
}: {
  device: ResponsiveDevice
  onSelect: (device: ResponsiveDevice) => void
  explicit: Record<ResponsiveDevice, boolean>
}) {
  return (
    <div className="flex items-center gap-0.5" role="group" aria-label="Target device">
      {DEVICE_ORDER.map(({ key, label, icon: Icon }) => {
        const isActive = key === device
        return (
          <button
            key={key}
            type="button"
            title={`${label}${explicit[key] ? '' : ' (inherits)'}`}
            aria-label={`Edit ${label} value`}
            aria-pressed={isActive}
            onClick={() => onSelect(key)}
            className={cn(
              'inline-flex size-6 items-center justify-center rounded-md transition-colors cursor-pointer',
              isActive
                ? 'bg-lime-500/15 text-lime-600 dark:text-lime-400'
                : explicit[key]
                  ? 'text-foreground/70 hover:bg-muted hover:text-foreground'
                  : 'text-muted-foreground/50 hover:bg-muted hover:text-foreground'
            )}
          >
            <Icon size={13} aria-hidden="true" />
          </button>
        )
      })}
    </div>
  )
}

function ResponsiveSliderFieldRender({
  value,
  onChange,
  label = 'Value',
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  fallback,
  description,
}: {
  value: any
  onChange: (val: any) => void
  label?: string
  min?: number
  max?: number
  step?: number
  unit?: string
  fallback?: number
  description?: string
}) {
  const [device, setDevice] = useState<ResponsiveDevice>('desktop')
  const resolved = readResponsiveNumber(value, fallback ?? min)
  const current = resolved[device]
  const isExplicit = resolved.explicit[device]

  const emit = (num: number) => onChange(setResponsiveDevice(value, device, num))

  const handleInputChange = (raw: string) => {
    if (raw === '') return
    const parsed = Number.parseFloat(raw)
    if (!Number.isNaN(parsed)) {
      emit(Math.min(max, Math.max(min, parsed)))
    }
  }

  // Which device the current value is inherited from (cascade: mobile <- tablet <- desktop)
  const inheritsFrom: ResponsiveDevice | null = isExplicit
    ? null
    : device === 'mobile'
      ? (resolved.explicit.tablet ? 'tablet' : 'desktop')
      : device === 'tablet'
        ? 'desktop'
        : null

  const deviceLabel = (key: ResponsiveDevice) =>
    DEVICE_ORDER.find((d) => d.key === key)?.label ?? key

  return (
    <FieldLabel
      label={label}
      endIcon={
        <DeviceSwitch device={device} onSelect={setDevice} explicit={resolved.explicit} />
      }
    >
      <div className="flex items-center gap-2.5 pt-1">
        <Slider
          value={[current]}
          min={min}
          max={max}
          step={step}
          onValueChange={(vals) => emit(vals[0])}
          className="flex-1"
        />
        <div className="flex shrink-0 items-center">
          <Input
            type="number"
            min={min}
            max={max}
            step={step}
            value={current}
            onChange={(e) => handleInputChange(e.target.value)}
            className={cn(
              'h-7 w-14 text-xs px-2 text-right bg-background',
              !isExplicit && 'text-muted-foreground',
              unit && 'rounded-r-none'
            )}
          />
          {unit && (
            <span className="inline-flex h-7 items-center rounded-r-md border border-l-0 border-border bg-muted px-2 text-[10px] font-medium text-muted-foreground">
              {unit}
            </span>
          )}
        </div>
        {isExplicit && (
          <button
            type="button"
            title={`Reset ${deviceLabel(device)} value so it inherits`}
            aria-label={`Reset ${deviceLabel(device)} value`}
            onClick={() => onChange(resetResponsiveDevice(value, device))}
            className="inline-flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
          >
            <RotateCcw size={12} aria-hidden="true" />
          </button>
        )}
      </div>
      {inheritsFrom && (
        <p className="mt-1 text-[10px] text-muted-foreground/75 leading-tight">
          Inherits the {deviceLabel(inheritsFrom)} value
        </p>
      )}
      {description && (
        <p className="mt-1 text-[10px] text-muted-foreground/75 leading-tight">{description}</p>
      )}
    </FieldLabel>
  )
}

/**
 * Slider custom field with per-device values (Desktop / Tablet / Mobile),
 * stored as `{ desktop, tablet, mobile }` with cascade. Plain numbers
 * (legacy data) apply to every device until a device is customized.
 */
export function createResponsiveSliderField(
  options: ResponsiveSliderFieldOptions = {}
): CustomField<ResponsiveNumber | undefined> {
  const {
    label = 'Value',
    min = 0,
    max = 100,
    step = 1,
    unit = '',
    fallback,
    description,
  } = options

  return {
    type: 'custom',
    label,
    render: ({ value, onChange }) => (
      <ResponsiveSliderFieldRender
        value={value}
        onChange={onChange}
        label={label}
        min={min}
        max={max}
        step={step}
        unit={unit}
        fallback={fallback}
        description={description}
      />
    ),
  }
}
