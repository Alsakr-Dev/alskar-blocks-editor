import { useState } from 'react'
import { FieldLabel, type CustomField } from '@puckeditor/core'
import { Monitor, RotateCcw, Smartphone, Tablet } from 'lucide-react'
import { cn } from '../utils'
import {
  type ResponsiveDevice,
  type ResponsiveSelectValue,
  readResponsiveSelect,
  setResponsiveSelectDevice,
} from '../responsive'

export interface ResponsiveSelectFieldOptions<V extends string = string> {
  label?: string
  /** Options for each device (value '' is handled as "inherit"). */
  options: { label: string; value: V }[]
  /** Value assumed when no device has an explicit value. */
  fallback?: V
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

function ResponsiveSelectFieldRender({
  value,
  onChange,
  label = 'Value',
  options,
  fallback = '',
  description,
}: {
  value: any
  onChange: (val: any) => void
  label?: string
  options: { label: string; value: string }[]
  fallback?: string
  description?: string
}) {
  const [device, setDevice] = useState<ResponsiveDevice>('desktop')
  const resolved = readResponsiveSelect(value as ResponsiveSelectValue, fallback)
  const current = resolved[device]
  const isExplicit = resolved.explicit[device]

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
      <div className="flex items-center gap-2 pt-1">
        <select
          value={current}
          aria-label={`${label} (${deviceLabel(device)})`}
          onChange={(e) =>
            onChange(setResponsiveSelectDevice(value, device, e.target.value))
          }
          className={cn(
            'h-8 w-full rounded-md border border-border bg-background px-2 text-xs text-foreground',
            'cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-ring',
            !isExplicit && 'text-muted-foreground'
          )}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {isExplicit && (
          <button
            type="button"
            title={`Reset ${deviceLabel(device)} value so it inherits`}
            aria-label={`Reset ${deviceLabel(device)} value`}
            onClick={() => onChange(setResponsiveSelectDevice(value, device, ''))}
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
 * Select custom field with per-device values (Desktop / Tablet / Mobile),
 * stored as `{ desktop, tablet, mobile }` with cascade. Plain strings
 * (legacy data) apply to every device until a device is customized.
 */
export function createResponsiveSelectField<V extends string = string>(
  options: ResponsiveSelectFieldOptions<V>
): CustomField<ResponsiveSelectValue<V> | undefined> {
  const { label = 'Value', options: selectOptions, fallback, description } = options
  return {
    type: 'custom',
    label,
    render: ({ value, onChange }) => (
      <ResponsiveSelectFieldRender
        value={value}
        onChange={onChange}
        label={label}
        options={selectOptions as { label: string; value: string }[]}
        fallback={fallback}
        description={description}
      />
    ),
  }
}
