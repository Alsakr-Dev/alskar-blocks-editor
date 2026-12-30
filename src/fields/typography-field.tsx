import { useState } from 'react'
import { FieldLabel, type CustomField } from '@puckeditor/core'
import { ChevronDown, RotateCcw } from 'lucide-react'
import {
  type FontSizeValue,
  type TypographyStyle,
  typographyClassNames,
  isTypographyEmpty,
} from '../typography'
import { cn } from '../utils'

const FONT_SIZE_PRESETS: { label: string; value: FontSizeValue }[] = [
  { label: 'Small', value: 'sm' },
  { label: 'Base (16px)', value: 'base' },
  { label: 'Large (18px)', value: 'lg' },
  { label: 'XL (20px)', value: 'xl' },
  { label: '2XL (24px)', value: '2xl' },
  { label: '3XL (30px)', value: '3xl' },
  { label: '4XL (36px)', value: '4xl' },
  { label: '5XL (48px)', value: '5xl' },
  { label: '6XL (60px)', value: '6xl' },
  { label: '7XL (72px)', value: '7xl' },
  { label: '8XL (96px)', value: '8xl' },
  { label: '9XL (128px)', value: '9xl' },
]

/** Styled native select used inside the typography panel. */
function TypoSelect({
  value,
  onChange,
  options,
  ariaLabel,
}: {
  value: string
  onChange: (value: string) => void
  options: { label: string; value: string }[]
  ariaLabel: string
}) {
  return (
    <select
      value={value}
      aria-label={ariaLabel}
      onChange={(e) => onChange(e.target.value)}
      className={cn(
        'h-8 w-full rounded-md border border-border bg-background px-2 text-xs text-foreground',
        'cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-ring'
      )}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-24 shrink-0 text-[10px] font-medium text-muted-foreground">
        {label}
      </span>
      {children}
    </div>
  )
}

/** Sub-controls rendered inside the expanded typography panel. */
function TypographyControls({
  value,
  onChange,
  responsiveSize,
}: {
  value: Required<Pick<TypographyStyle, never>> & TypographyStyle
  onChange: (patch: TypographyStyle) => void
  responsiveSize?: boolean
}) {
  const classes = typographyClassNames(value)
  const sizeOptions = [
    { label: 'Default', value: '' },
    ...FONT_SIZE_PRESETS,
  ]

  return (
    <div className="flex flex-col gap-2">
      {/* Live preview */}
      <div
        className={cn(
          'flex h-12 items-center justify-center rounded-md border border-border bg-muted/30',
          classes
        )}
      >
        <span className="text-foreground">Aa Bb Cc</span>
      </div>

      <Row label="Family">
        <TypoSelect
          ariaLabel="Font family"
          value={value.fontFamily || ''}
          onChange={(fontFamily) => onChange({ ...value, fontFamily: fontFamily as TypographyStyle['fontFamily'] })}
          options={[
            { label: 'Default', value: '' },
            { label: 'Sans Serif', value: 'sans' },
            { label: 'Serif', value: 'serif' },
            { label: 'Monospace', value: 'mono' },
          ]}
        />
      </Row>
      {responsiveSize ? (
        <>
          <Row label="Size (Desktop)">
            <TypoSelect
              ariaLabel="Font size desktop"
              value={value.fontSizeDesktop || ''}
              onChange={(v) => onChange({ ...value, fontSizeDesktop: (v || undefined) as FontSizeValue | undefined })}
              options={sizeOptions}
            />
          </Row>
          <Row label="Size (Tablet)">
            <TypoSelect
              ariaLabel="Font size tablet"
              value={value.fontSizeTablet || ''}
              onChange={(v) => onChange({ ...value, fontSizeTablet: (v || undefined) as FontSizeValue | undefined })}
              options={[{ label: 'Same as Desktop', value: '' }, ...FONT_SIZE_PRESETS]}
            />
          </Row>
          <Row label="Size (Mobile)">
            <TypoSelect
              ariaLabel="Font size mobile"
              value={value.fontSizeMobile || ''}
              onChange={(v) => onChange({ ...value, fontSizeMobile: (v || undefined) as FontSizeValue | undefined })}
              options={[{ label: 'Same as Tablet / Desktop', value: '' }, ...FONT_SIZE_PRESETS]}
            />
          </Row>
        </>
      ) : (
        <Row label="Size">
          <TypoSelect
            ariaLabel="Font size"
            value={value.fontSize || ''}
            onChange={(fontSize) => onChange({ ...value, fontSize: fontSize as TypographyStyle['fontSize'] })}
            options={sizeOptions}
          />
        </Row>
      )}
      <Row label="Weight">
        <TypoSelect
          ariaLabel="Font weight"
          value={value.fontWeight || ''}
          onChange={(fontWeight) => onChange({ ...value, fontWeight: fontWeight as TypographyStyle['fontWeight'] })}
          options={[
            { label: 'Default', value: '' },
            { label: 'Thin (100)', value: 'thin' },
            { label: 'Extra Light (200)', value: 'extralight' },
            { label: 'Light (300)', value: 'light' },
            { label: 'Normal (400)', value: 'normal' },
            { label: 'Medium (500)', value: 'medium' },
            { label: 'Semi Bold (600)', value: 'semibold' },
            { label: 'Bold (700)', value: 'bold' },
            { label: 'Extra Bold (800)', value: 'extrabold' },
            { label: 'Black (900)', value: 'black' },
          ]}
        />
      </Row>
      <Row label="Transform">
        <TypoSelect
          ariaLabel="Text transform"
          value={value.textTransform || ''}
          onChange={(textTransform) => onChange({ ...value, textTransform: textTransform as TypographyStyle['textTransform'] })}
          options={[
            { label: 'Default', value: '' },
            { label: 'None', value: 'none' },
            { label: 'UPPERCASE', value: 'uppercase' },
            { label: 'lowercase', value: 'lowercase' },
            { label: 'Capitalize', value: 'capitalize' },
          ]}
        />
      </Row>
      <Row label="Style">
        <TypoSelect
          ariaLabel="Font style"
          value={value.fontStyle || ''}
          onChange={(fontStyle) => onChange({ ...value, fontStyle: fontStyle as TypographyStyle['fontStyle'] })}
          options={[
            { label: 'Default', value: '' },
            { label: 'Normal', value: 'normal' },
            { label: 'Italic', value: 'italic' },
          ]}
        />
      </Row>
      <Row label="Decoration">
        <TypoSelect
          ariaLabel="Text decoration"
          value={value.textDecoration || ''}
          onChange={(textDecoration) => onChange({ ...value, textDecoration: textDecoration as TypographyStyle['textDecoration'] })}
          options={[
            { label: 'Default', value: '' },
            { label: 'None', value: 'none' },
            { label: 'Underline', value: 'underline' },
            { label: 'Overline', value: 'overline' },
            { label: 'Line Through', value: 'line-through' },
          ]}
        />
      </Row>
      <Row label="Letter Spacing">
        <TypoSelect
          ariaLabel="Letter spacing"
          value={value.letterSpacing || ''}
          onChange={(letterSpacing) => onChange({ ...value, letterSpacing: letterSpacing as TypographyStyle['letterSpacing'] })}
          options={[
            { label: 'Default', value: '' },
            { label: 'Tighter', value: 'tighter' },
            { label: 'Tight', value: 'tight' },
            { label: 'Normal', value: 'normal' },
            { label: 'Wide', value: 'wide' },
            { label: 'Wider', value: 'wider' },
            { label: 'Widest', value: 'widest' },
          ]}
        />
      </Row>
      <Row label="Line Height">
        <TypoSelect
          ariaLabel="Line height"
          value={value.lineHeight || ''}
          onChange={(lineHeight) => onChange({ ...value, lineHeight: lineHeight as TypographyStyle['lineHeight'] })}
          options={[
            { label: 'Default', value: '' },
            { label: 'None (1)', value: 'none' },
            { label: 'Tight (1.25)', value: 'tight' },
            { label: 'Snug (1.375)', value: 'snug' },
            { label: 'Normal (1.5)', value: 'normal' },
            { label: 'Relaxed (1.625)', value: 'relaxed' },
            { label: 'Loose (2)', value: 'loose' },
          ]}
        />
      </Row>
    </div>
  )
}

function TypographyFieldRender({
  value,
  onChange,
  label = 'Typography',
  responsiveSize,
}: {
  value: TypographyStyle | undefined
  onChange: (val: TypographyStyle) => void
  label?: string
  responsiveSize?: boolean
}) {
  const typo = value || {}
  const [expanded, setExpanded] = useState(false)
  const activeCount = Object.values(typo).filter(Boolean).length

  const patch = (next: TypographyStyle) => {
    // Keep the object always defined and normalized (empty string = default).
    onChange({ ...next })
  }

  const reset = () => {
    onChange({})
    setExpanded(false)
  }

  return (
    <FieldLabel label={label}>
      <div className="pt-1">
        <div
          role="group"
          className={cn(
            'flex items-center justify-between gap-2 rounded-md border border-border bg-background px-2.5 h-8',
            expanded && 'border-ring'
          )}
        >
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="flex flex-1 items-center gap-2 text-left text-xs text-foreground outline-none"
          >
            <ChevronDown
              size={12}
              className={cn('shrink-0 text-muted-foreground transition-transform', expanded && 'rotate-180')}
              aria-hidden="true"
            />
            <span>
              {isTypographyEmpty(typo) ? 'Default' : 'Custom'}
              {activeCount > 0 && (
                <span className="ml-1.5 text-[10px] text-muted-foreground">
                  ({activeCount} setting{activeCount > 1 ? 's' : ''})
                </span>
              )}
            </span>
          </button>
          {!isTypographyEmpty(typo) && (
            <button
              type="button"
              onClick={reset}
              title="Reset typography"
              aria-label="Reset typography"
              className="shrink-0 text-muted-foreground transition-colors hover:text-foreground"
            >
              <RotateCcw size={12} aria-hidden="true" />
            </button>
          )}
        </div>
        {expanded && (
          <div className="mt-2">
            <TypographyControls value={typo} onChange={patch} responsiveSize={responsiveSize} />
          </div>
        )}
      </div>
    </FieldLabel>
  )
}

/**
 * Elementor-style collapsible typography control. Stores a `TypographyStyle`
 * object on a single prop (family, size, weight, transform, style,
 * decoration, letter spacing, line height) instead of one prop per setting,
 * so it can be reused across blocks.
 */
export function createTypographyField(
  options: { label?: string; responsiveSize?: boolean } = {}
): CustomField<TypographyStyle | undefined> {
  return {
    type: 'custom',
    label: options.label || 'Typography',
    render: ({ value, onChange }) => (
      <TypographyFieldRender
        value={value}
        onChange={onChange}
        label={options.label || 'Typography'}
        responsiveSize={options.responsiveSize}
      />
    ),
  }
}
