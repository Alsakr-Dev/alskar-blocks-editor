import { FieldTab, FieldGroup, type ComponentConfig } from '@puckeditor/core'
import type { ImageProps } from '../types'
import { createImageUploadField } from '../fields/image-upload-field'
import { createColorPickerField, TEXT_COLOR_PRESETS } from '../fields/color-picker-field'
import { createSliderField } from '../fields/slider-field'
import { createResponsiveSliderField } from '../fields/responsive-slider-field'
import {
  buildResponsiveBlockCss,
  clampCssNumber,
  isResponsiveObject,
  readResponsiveNumber,
  toInstanceClass,
} from '../responsive'
import { cn, sanitizeMediaUrl } from '../utils'

export const Image: ComponentConfig<ImageProps> = {
  label: 'Image',
  fields: {
    src: createImageUploadField({
      label: 'Image',
    }),
    alt: {
      type: 'text',
      label: 'Alt Text (Accessibility)',
    },
    caption: {
      type: 'text',
      label: 'Caption (Optional)',
      // Inline editing: klik teks langsung di canvas
      contentEditable: true,
      placeholder: 'Caption',
    },
    // Style
    opacity: createSliderField({
      label: 'Opacity',
      min: 0,
      max: 100,
      step: 5,
      unit: '%',
    }),
    borderWidth: {
      type: 'select',
      label: 'Border Width',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Thin (1px)', value: 'thin' },
        { label: 'Medium (2px)', value: 'medium' },
        { label: 'Thick (4px)', value: 'thick' },
        { label: 'Extra Thick (8px)', value: 'extra' },
      ],
    },
    borderStyle: {
      type: 'select',
      label: 'Border Style',
      options: [
        { label: 'Solid', value: 'solid' },
        { label: 'Dashed', value: 'dashed' },
        { label: 'Dotted', value: 'dotted' },
      ],
    },
    borderColor: createColorPickerField({
      label: 'Border Color',
      presets: TEXT_COLOR_PRESETS,
    }),
    borderRadius: createResponsiveSliderField({
      label: 'Corner Radius',
      min: 0,
      max: 64,
      step: 1,
      unit: 'px',
      fallback: 0,
    }),
    // Advanced
    resolution: {
      type: 'select',
      label: 'Image Resolution',
      options: [
        { label: 'Auto (Original)', value: 'auto' },
        { label: '256px', value: '256' },
        { label: '512px', value: '512' },
        { label: '1024px', value: '1024' },
        { label: '2048px', value: '2048' },
      ],
    },
    width: createResponsiveSliderField({
      label: 'Width',
      min: 1,
      max: 100,
      step: 1,
      unit: '%',
      fallback: 100,
    }),
    height: createResponsiveSliderField({
      label: 'Height',
      min: 0,
      max: 2000,
      step: 5,
      unit: 'px',
      fallback: 0,
      description: '0 = auto (original aspect ratio)',
    }),
    align: {
      type: 'radio',
      label: 'Alignment',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Center', value: 'center' },
        { label: 'Right', value: 'right' },
      ],
    },
  },
  renderFields: ({ fields }) => (
    <>
      <FieldTab label="Content">
        {fields.src}
        {fields.alt}
        {fields.caption}
      </FieldTab>
      <FieldTab label="Style">
        <FieldGroup label="Appearance">
          {fields.opacity}
          {fields.borderRadius}
        </FieldGroup>
        <FieldGroup label="Border">
          {fields.borderWidth}
          {fields.borderStyle}
          {fields.borderColor}
        </FieldGroup>
      </FieldTab>
      <FieldTab label="Advanced">
        {fields.resolution}
        {fields.width}
        {fields.height}
        {fields.align}
      </FieldTab>
    </>
  ),
  defaultProps: {
    src: '',
    alt: '',
    caption: '',
    resolution: 'auto',
    width: 100,
    height: 0,
    align: 'center',
    opacity: 100,
    borderWidth: 'none',
    borderStyle: 'solid',
    borderRadius: 0,
  },
  render: ({
    id,
    src = '',
    alt = '',
    caption = '',
    resolution = 'auto',
    width = 100,
    height = 0,
    align = 'center',
    opacity = 100,
    borderWidth = 'none',
    borderStyle = 'solid',
    borderColor,
    borderRadius = 0,
  }) => {
    // Sanitize before rendering: blocks `javascript:` and other unsafe schemes.
    const safeSrc = sanitizeMediaUrl(src)

    if (!safeSrc) {
      return (
        <div className="w-full py-6">
          <div className="mx-auto flex h-40 w-full max-w-xl items-center justify-center rounded-lg border-2 border-dashed border-border/80 bg-muted/20 text-xs text-muted-foreground">
            No image selected — add an image URL in the panel
          </div>
        </div>
      )
    }

    const borderWidthClasses: Record<string, string> = {
      thin: 'border',
      medium: 'border-2',
      thick: 'border-4',
      extra: 'border-8',
    }

    const borderStyleClasses: Record<string, string> = {
      solid: 'border-solid',
      dashed: 'border-dashed',
      dotted: 'border-dotted',
    }

    const hasBorder = borderWidth !== 'none'

    // Horizontal alignment of the image box (matters when width < 100%).
    // Auto margins work in block flow AND as a flex/grid item, so the same
    // classes align the image consistently in any container layout.
    const alignClasses: Record<string, string> = {
      left: 'mr-auto',
      center: 'mx-auto',
      right: 'ml-auto',
    }

    // Aligns the <img> itself inside the box when `resolution` caps its
    // rendered size below the box width.
    const imgAlignClasses: Record<string, string> = {
      left: '',
      center: 'mx-auto',
      right: 'ml-auto',
    }

    const widthResolved = readResponsiveNumber(width, 100)
    const heightResolved = readResponsiveNumber(height, 0)
    const radiusResolved = readResponsiveNumber(borderRadius, 0)

    const responsiveWidth = isResponsiveObject(width)
    const responsiveHeight =
      isResponsiveObject(height) &&
      Math.max(heightResolved.mobile, heightResolved.tablet, heightResolved.desktop) > 0
    const responsiveRadius =
      isResponsiveObject(borderRadius) &&
      Math.max(radiusResolved.mobile, radiusResolved.tablet, radiusResolved.desktop) > 0

    const baseClass = toInstanceClass(
      'alskar-img',
      id,
      JSON.stringify({ widthResolved, heightResolved, radiusResolved })
    )
    const figureClass = `${baseClass}-fig`
    const imgClass = `${baseClass}-el`

    const imgDeclarations = [
      ...(responsiveHeight
        ? [
            {
              property: 'height',
              values: heightResolved,
              format: (v: number) => {
                const h = clampCssNumber(v, 0, 2000)
                return h > 0 ? `${h}px` : 'auto'
              },
            },
            {
              property: 'object-fit',
              values: heightResolved,
              format: (v: number) => (clampCssNumber(v, 0, 2000) > 0 ? 'cover' : 'initial'),
            },
          ]
        : []),
      ...(responsiveRadius
        ? [
            {
              property: 'border-radius',
              values: radiusResolved,
              format: (v: number) => `${clampCssNumber(v, 0, 64)}px`,
            },
          ]
        : []),
    ]

    const responsiveCss = [
      responsiveWidth
        ? buildResponsiveBlockCss(figureClass, [
            {
              property: 'width',
              values: widthResolved,
              format: (v: number) => `${clampCssNumber(v, 1, 100)}%`,
            },
          ])
        : '',
      imgDeclarations.length ? buildResponsiveBlockCss(imgClass, imgDeclarations) : '',
    ]
      .filter(Boolean)
      .join('\n')

    const imgStyle: React.CSSProperties = {
      // Resolution caps the rendered size; the browser downscales if the
      // original is larger. Layout width (%) still applies on top of it.
      ...(resolution !== 'auto' ? { maxWidth: `${resolution}px` } : {}),
      ...(!responsiveHeight
        ? heightResolved.desktop > 0
          ? { height: `${clampCssNumber(heightResolved.desktop, 0, 2000)}px`, objectFit: 'cover' as const }
          : { height: 'auto' }
        : {}),
      ...(opacity !== 100 ? { opacity: opacity / 100 } : {}),
      ...(!responsiveRadius && radiusResolved.desktop > 0
        ? { borderRadius: `${clampCssNumber(radiusResolved.desktop, 0, 64)}px` }
        : {}),
      ...(borderColor && hasBorder ? { borderColor } : undefined),
    }

    return (
      <>
        {responsiveCss && <style>{responsiveCss}</style>}
        <figure
          className={cn(
            'min-w-0 max-w-full py-2',
            alignClasses[align] || 'mx-auto',
            responsiveWidth && figureClass
          )}
          style={responsiveWidth ? undefined : { width: `${clampCssNumber(widthResolved.desktop, 1, 100)}%` }}
        >
          <div className="overflow-hidden">
            <img
              src={safeSrc}
              alt={alt}
              loading="lazy"
              className={cn(
                'block w-full',
                imgAlignClasses[align] ?? '',
                hasBorder && (borderWidthClasses[borderWidth] || 'border'),
                hasBorder && (borderStyleClasses[borderStyle] || 'border-solid'),
                !borderColor && hasBorder && 'border-border',
                imgDeclarations.length > 0 && imgClass
              )}
              style={imgStyle}
            />
          </div>
          {/* Saat inline editing aktif, `caption` bisa berupa React element di
              mode editor — guard typeof sebelum .trim(). */}
          {caption && (typeof caption !== 'string' || caption.trim().length > 0) && (
            <figcaption className="mx-auto mt-2 w-11/12 max-w-2xl text-center text-xs text-muted-foreground">
              {caption}
            </figcaption>
          )}
        </figure>
      </>
    )
  },
}
