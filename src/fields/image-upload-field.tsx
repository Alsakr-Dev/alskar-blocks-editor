import { FieldLabel, type CustomField } from '@puckeditor/core'
import { Image as ImageIcon, Trash2, ExternalLink } from 'lucide-react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { normalizeLinkHref, sanitizeMediaUrl } from '../utils'

export interface ImageUploadFieldOptions {
  label?: string
  folder?: string
  description?: string
  placeholder?: string
}

function ImageUploadFieldRender({
  value,
  onChange,
  label = 'Image',
  description = 'Supports WebP, JPG, PNG, SVG image URLs.',
  placeholder = 'https://... or /uploads/...',
}: {
  value: any
  onChange: (val: any) => void
  label?: string
  description?: string
  placeholder?: string
}) {
  const handleClear = () => {
    onChange('')
  }

  // Sanitize before rendering: blocks `javascript:` and other unsafe schemes.
  const safeImage = sanitizeMediaUrl(String(value || ''))
  const safeHref = normalizeLinkHref(String(value || ''))

  return (
    <FieldLabel label={label} icon={<ImageIcon className="w-3.5 h-3.5" />}>
      <div className="space-y-3 pt-1">
        {/* Image Preview Area */}
        {safeImage ? (
          <div className="rounded-lg border border-border/80 bg-muted/30 p-2.5 space-y-2.5 shadow-xs">
            <div className="relative aspect-video w-full rounded-md overflow-hidden bg-black/10 dark:bg-black/40 border border-border/60 flex items-center justify-center">
              <img
                src={safeImage}
                alt="Preview"
                className="w-full h-full object-cover"
                onError={(e) => {
                  ;(e.target as HTMLElement).style.opacity = '0.3'
                }}
              />
            </div>

            <div className="flex items-center justify-between pt-0.5">
              {safeHref && (
              <a
                href={safeHref}
                target="_blank"
                rel="noreferrer"
                className="text-[11px] text-primary hover:underline inline-flex items-center gap-1 font-medium truncate max-w-[180px]"
              >
                View full image <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
              )}

              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleClear}
                className="h-7 px-2 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive cursor-pointer shrink-0"
                title="Remove image"
              >
                <Trash2 className="w-3.5 h-3.5 mr-1" />
                Remove
              </Button>
            </div>
          </div>
        ) : (
          <div className="rounded-lg border-2 border-dashed border-border/80 p-3 text-center bg-muted/20 space-y-1">
            <div className="w-8 h-8 mx-auto rounded-full  flex items-center justify-center">
              <ImageIcon className="w-4 h-4" />
            </div>
            <p className="text-xs font-medium text-foreground">No Image Selected</p>
            <p className="text-[11px] text-muted-foreground">
              Paste an image link
            </p>
          </div>
        )}

        {/* Image URL Input */}
        <div className="space-y-1.5">
          <Input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="h-8 text-xs bg-background"
          />
          {description && (
            <p className="text-[10px] text-muted-foreground/75 leading-tight">{description}</p>
          )}
        </div>
      </div>
    </FieldLabel>
  )
}

export function createImageUploadField(options: ImageUploadFieldOptions = {}): CustomField<any> {
  const {
    label = 'Image',
    description = 'Supports WebP, JPG, PNG, SVG image URLs.',
    placeholder = 'https://... or /uploads/...',
  } = options

  return {
    type: 'custom',
    label,
    render: ({ value, onChange }) => (
      <ImageUploadFieldRender
        value={value}
        onChange={onChange}
        label={label}
        description={description}
        placeholder={placeholder}
      />
    ),
  }
}
