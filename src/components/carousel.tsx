import { FieldTab, type ComponentConfig } from '@puckeditor/core'
import {
  Carousel as ShadcnCarousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '../ui/carousel'
import type { CarouselBlockProps } from '../types'
import { createImageUploadField } from '../fields/image-upload-field'
import { createResponsiveSelectField } from '../fields/responsive-select-field'
import { isResponsiveSelectObject, readResponsiveSelect, type ResolvedResponsiveSelect } from '../responsive'
import { normalizeLinkHref, sanitizeMediaUrl } from '../utils'

const defaultImages = [
  {
    image: 'https://www.fffuel.co/images/dddepth-preview/dddepth-248.jpg',
    alt: 'Image 1',
    caption: 'Modern Visual Design',
  },
  {
    image: 'https://www.fffuel.co/images/dddepth-preview/dddepth-051.jpg',
    alt: 'Image 2',
    caption: 'High Fidelity Graphics',
  },
  {
    image: 'https://www.fffuel.co/images/dddepth-preview/dddepth-029.jpg',
    alt: 'Image 3',
    caption: 'Dynamic Responsive Layout',
  },
  {
    image: 'https://www.fffuel.co/images/dddepth-preview/dddepth-038.jpg',
    alt: 'Image 4',
    caption: 'Customizable Themes',
  },
  {
    image: 'https://www.fffuel.co/images/dddepth-preview/dddepth-012.jpg',
    alt: 'Image 5',
    caption: 'Fast & Lightweight',
  },
]

export const Carousel: ComponentConfig<CarouselBlockProps> = {
  label: 'Carousel',
  fields: {
    variant: {
      type: 'select',
      label: 'Carousel Style Preset',
      options: [
        { label: 'Carousel 01', value: 'single' },
        { label: 'Carousel 02', value: 'multiple' },
      ],
    },
    title: {
      type: 'text',
      label: 'Section Title (Optional)',
    },
    subtitle: {
      type: 'text',
      label: 'Section Subtitle (Optional)',
    },
    maxWidth: createResponsiveSelectField({
      label: 'Container Max Width',
      fallback: 'auto',
      description: 'Auto = preset default (per device)',
      options: [
        { label: 'Auto (Preset Default)', value: 'auto' },
        { label: 'Extra Small (320px - Carousel 01 Default)', value: 'xs' },
        { label: 'Small (384px)', value: 'sm' },
        { label: 'Medium (448px)', value: 'md' },
        { label: 'Large (512px)', value: 'lg' },
        { label: 'Extra Large (576px)', value: 'xl' },
        { label: 'Wide (672px)', value: '2xl' },
        { label: 'Spacious (896px - Carousel 02 Default)', value: '4xl' },
        { label: 'Extra Wide (1152px)', value: '6xl' },
        { label: 'Full Width (100%)', value: 'full' },
      ],
    }),
    aspectRatio: {
      type: 'select',
      label: 'Slide Aspect Ratio',
      options: [
        { label: 'Auto (Preset Default)', value: 'auto' },
        { label: '14:9 (Widescreen Compact - Carousel 01)', value: '14/9' },
        { label: '1:1 (Square - Carousel 02)', value: '1/1' },
        { label: '16:9 (Landscape Video)', value: '16/9' },
        { label: '4:3 (Standard Photo)', value: '4/3' },
        { label: '21:9 (Ultrawide Cinematic)', value: '21/9' },
      ],
    },
    itemsPerView: createResponsiveSelectField({
      label: 'Slides Per View',
      fallback: 'auto',
      description: 'Auto = preset default (per device)',
      options: [
        { label: 'Auto', value: 'auto' },
        { label: '1 Slide', value: '1' },
        { label: '2 Slides', value: '2' },
        { label: '3 Slides', value: '3' },
        { label: '4 Slides', value: '4' },
      ],
    }),
    loop: {
      type: 'radio',
      label: 'Infinite Loop',
      options: [
        { label: 'Enabled', value: 'yes' },
        { label: 'Disabled', value: 'no' },
      ],
    },
    align: createResponsiveSelectField({
      label: 'Carousel Alignment',
      fallback: 'center',
      options: [
        { label: 'Center', value: 'center' },
        { label: 'Left', value: 'left' },
        { label: 'Right', value: 'right' },
      ],
    }),
    showArrows: createResponsiveSelectField({
      label: 'Navigation Arrows',
      fallback: 'yes',
      description: 'Show/hide arrows per device',
      options: [
        { label: 'Show Arrows', value: 'yes' },
        { label: 'Hide Arrows', value: 'no' },
      ],
    }),
    items: {
      type: 'array',
      label: 'Slides List',
      getItemSummary: (item: any, index?: number) =>
        item?.alt || item?.caption || (typeof index === 'number' ? `Slide ${index + 1}` : 'Slide'),
      defaultItemProps: {
        image: 'https://www.fffuel.co/images/dddepth-preview/dddepth-248.jpg',
        alt: 'New Slide',
        caption: 'Slide Caption',
        link: '',
      },
      arrayFields: {
        image: createImageUploadField({
          label: 'Slide Image',
          folder: 'media',
        }),
        alt: {
          type: 'text',
          label: 'Alt Text / Description',
        },
        caption: {
          type: 'text',
          label: 'Caption (Optional)',
          contentEditable: true,
          placeholder: 'Caption',
        },
        link: {
          type: 'text',
          label: 'Link URL (Optional)',
        },
      },
    },
  },
  renderFields: ({ fields }) => (
    <>
      <FieldTab label="Content">
        {fields.title}
        {fields.subtitle}
        {fields.items}
      </FieldTab>
      <FieldTab label="Style">
        {fields.variant}
        {fields.aspectRatio}
        {fields.itemsPerView}
        {fields.align}
      </FieldTab>
      <FieldTab label="Advanced">
        {fields.maxWidth}
        {fields.loop}
        {fields.showArrows}
      </FieldTab>
    </>
  ),
  defaultProps: {
    variant: 'single',
    title: '',
    subtitle: '',
    maxWidth: 'auto',
    aspectRatio: 'auto',
    itemsPerView: 'auto',
    loop: 'yes',
    align: 'center',
    showArrows: 'yes',
    items: defaultImages,
  },
  render: ({
    variant = 'single',
    title,
    subtitle,
    maxWidth,
    aspectRatio = 'auto',
    itemsPerView,
    loop = 'yes',
    align,
    showArrows,
    items = [],
  }) => {
    const isMultiple = variant === 'multiple'

    const actualAspectRatio =
      aspectRatio === 'auto' || !aspectRatio
        ? isMultiple
          ? '1/1'
          : '14/9'
        : aspectRatio

    // Variant defaults used when a device value is 'auto' (or empty)
    const maxWidthDefault = isMultiple ? '4xl' : 'xs'
    const itemsPerViewDefault = isMultiple ? '3' : '1'
    const resolveAuto = (value: string | undefined, fallback: string) =>
      !value || value === 'auto' ? fallback : value

    // Legacy plain strings keep the old rendering path; per-device objects
    // switch to strict mobile-first tier classes.
    const isMaxWidthCustom = isResponsiveSelectObject(maxWidth)
    const isItemsPerViewCustom = isResponsiveSelectObject(itemsPerView)
    const isAlignCustom = isResponsiveSelectObject(align)
    const isArrowsCustom = isResponsiveSelectObject(showArrows)

    const maxWResolved = readResponsiveSelect(maxWidth, 'auto')
    const itemsResolved = readResponsiveSelect(itemsPerView, 'auto')
    const alignResolved = readResponsiveSelect(align, 'center')
    const arrowsResolved = readResponsiveSelect(showArrows, 'yes')

    // Literal tier maps (host Tailwind scans dist/, so classes must be written
    // out — never assembled dynamically). Base = mobile, md: = tablet, xl: = desktop.
    const MAX_W_CLASSES: Record<string, string> = {
      xs: 'max-w-xs',
      sm: 'max-w-sm',
      md: 'max-w-md',
      lg: 'max-w-lg',
      xl: 'max-w-xl',
      '2xl': 'max-w-2xl',
      '4xl': 'max-w-4xl',
      '6xl': 'max-w-7xl',
      full: 'max-w-full',
    }
    const MAX_W_MD_CLASSES: Record<string, string> = {
      xs: 'md:max-w-xs',
      sm: 'md:max-w-sm',
      md: 'md:max-w-md',
      lg: 'md:max-w-lg',
      xl: 'md:max-w-xl',
      '2xl': 'md:max-w-2xl',
      '4xl': 'md:max-w-4xl',
      '6xl': 'md:max-w-7xl',
      full: 'md:max-w-full',
    }
    const MAX_W_XL_CLASSES: Record<string, string> = {
      xs: 'xl:max-w-xs',
      sm: 'xl:max-w-sm',
      md: 'xl:max-w-md',
      lg: 'xl:max-w-lg',
      xl: 'xl:max-w-xl',
      '2xl': 'xl:max-w-2xl',
      '4xl': 'xl:max-w-4xl',
      '6xl': 'xl:max-w-7xl',
      full: 'xl:max-w-full',
    }

    const BASIS_CLASSES: Record<string, string> = {
      '1': 'basis-full',
      '2': 'basis-1/2',
      '3': 'basis-1/3',
      '4': 'basis-1/4',
    }
    const BASIS_MD_CLASSES: Record<string, string> = {
      '1': 'md:basis-full',
      '2': 'md:basis-1/2',
      '3': 'md:basis-1/3',
      '4': 'md:basis-1/4',
    }
    const BASIS_XL_CLASSES: Record<string, string> = {
      '1': 'xl:basis-full',
      '2': 'xl:basis-1/2',
      '3': 'xl:basis-1/3',
      '4': 'xl:basis-1/4',
    }

    const ALIGN_CLASSES: Record<string, string> = {
      center: 'mx-auto',
      left: 'mr-auto ml-0',
      right: 'ml-auto mr-0',
    }
    const ALIGN_MD_CLASSES: Record<string, string> = {
      center: 'md:mx-auto',
      left: 'md:mr-auto md:ml-0',
      right: 'md:ml-auto md:mr-0',
    }
    const ALIGN_XL_CLASSES: Record<string, string> = {
      center: 'xl:mx-auto',
      left: 'xl:mr-auto xl:ml-0',
      right: 'xl:ml-auto xl:mr-0',
    }

    /** Cascade class builder: base (mobile) + md: (tablet) + xl: (desktop),
     *  tier classes only when the value actually differs from the lower tier. */
    const responsiveTierClass = (
      base: Record<string, string>,
      mdMap: Record<string, string>,
      xlMap: Record<string, string>,
      values: { desktop: string; tablet: string; mobile: string }
    ): string => {
      const mobile = base[values.mobile] || ''
      const tablet = values.tablet !== values.mobile ? mdMap[values.tablet] || '' : ''
      const desktop = values.desktop !== values.tablet ? xlMap[values.desktop] || '' : ''
      return [mobile, tablet, desktop].filter(Boolean).join(' ')
    }

    const aspectClasses: Record<string, string> = {
      '14/9': 'aspect-14/9',
      '1/1': 'aspect-square',
      '16/9': 'aspect-video',
      '4/3': 'aspect-4/3',
      '21/9': 'aspect-21/9',
    }

    // Legacy tiered maps (old plain-string rendering path)
    const legacyMaxWidthClasses: Record<string, string> = {
      xs: 'w-full sm:max-w-xs',
      sm: 'w-full sm:max-w-sm',
      md: 'w-full sm:max-w-md',
      lg: 'w-full sm:max-w-lg',
      xl: 'w-full sm:max-w-xl',
      '2xl': 'w-full sm:max-w-2xl',
      '4xl': 'w-full sm:max-w-4xl',
      '6xl': 'w-full sm:max-w-7xl',
      full: 'w-full max-w-full',
    }

    const legacyBasisClasses: Record<string, string> = {
      '1': 'basis-full',
      '2': 'basis-full sm:basis-1/2',
      '3': 'basis-full sm:basis-1/2 lg:basis-1/3',
      '4': 'basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4',
    }

    const textAlignClasses: Record<string, string> = {
      center: 'text-center',
      left: 'text-left',
      right: 'text-right',
    }

    // Container max width — legacy plain string vs per-device object
    let maxWidthClass: string
    if (isMaxWidthCustom) {
      maxWidthClass = responsiveTierClass(MAX_W_CLASSES, MAX_W_MD_CLASSES, MAX_W_XL_CLASSES, {
        desktop: resolveAuto(maxWResolved.desktop, maxWidthDefault),
        tablet: resolveAuto(maxWResolved.tablet, maxWidthDefault),
        mobile: resolveAuto(maxWResolved.mobile, maxWidthDefault),
      }) || 'max-w-full'
    } else {
      const legacyMaxWidth = resolveAuto(maxWidth as string | undefined, maxWidthDefault)
      maxWidthClass =
        legacyMaxWidthClasses[legacyMaxWidth] ||
        (isMultiple ? 'w-full sm:max-w-4xl' : 'w-full sm:max-w-xs')
    }

    const aspectClass =
      aspectClasses[actualAspectRatio] ||
      (isMultiple ? 'aspect-square' : 'aspect-14/9')

    // Slides per view (basis) — legacy plain string vs per-device object
    let basisClass: string
    if (isItemsPerViewCustom) {
      basisClass = responsiveTierClass(BASIS_CLASSES, BASIS_MD_CLASSES, BASIS_XL_CLASSES, {
        desktop: resolveAuto(itemsResolved.desktop, itemsPerViewDefault),
        tablet: resolveAuto(itemsResolved.tablet, itemsPerViewDefault),
        mobile: resolveAuto(itemsResolved.mobile, itemsPerViewDefault),
      }) || 'basis-full'
    } else {
      const legacyItems = resolveAuto(itemsPerView as string | undefined, itemsPerViewDefault)
      basisClass =
        legacyBasisClasses[legacyItems] ||
        (isMultiple ? 'basis-full sm:basis-1/2 lg:basis-1/3' : 'basis-full')
    }

    // Alignment — legacy plain string vs per-device object. The section title
    // text alignment follows the desktop value in both paths.
    const alignTextValue = isAlignCustom ? alignResolved.desktop : (align as string) || 'center'
    let alignClass: string
    if (isAlignCustom) {
      alignClass =
        responsiveTierClass(ALIGN_CLASSES, ALIGN_MD_CLASSES, ALIGN_XL_CLASSES, alignResolved) ||
        'mx-auto'
    } else {
      alignClass = ALIGN_CLASSES[alignTextValue] || 'mx-auto'
    }
    const textAlignClass = textAlignClasses[alignTextValue] || 'text-center'

    const safeItems = items || []

    // Navigation arrows — legacy plain string renders conditionally; per-device
    // object renders whenever ANY device shows them, with visibility classes.
    const arrowsVisible = isArrowsCustom
      ? (arrowsResolved.desktop === 'yes' ||
          arrowsResolved.tablet === 'yes' ||
          arrowsResolved.mobile === 'yes') && safeItems.length > 1
      : ((showArrows as string | undefined) !== 'no' && safeItems.length > 1)

    const arrowVisibilityClass = isArrowsCustom
      ? [
          arrowsResolved.mobile === 'no' ? 'hidden' : '',
          arrowsResolved.tablet === 'yes' ? 'md:inline-flex' : 'md:hidden',
          arrowsResolved.desktop === 'yes' ? 'xl:inline-flex' : 'xl:hidden',
        ]
          .filter(Boolean)
          .join(' ')
      : ''

    return (
      <section className="py-4 px-4 sm:px-6 max-w-7xl mx-auto">
        {(title || subtitle) && (
          <div className={`mb-6 ${textAlignClass}`}>
            {title && (
              <h3 className="text-2xl font-bold tracking-tight text-foreground">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
            )}
          </div>
        )}

        <div className="relative w-full">
          <ShadcnCarousel
            opts={{
              align: isMultiple ? 'start' : 'center',
              loop: loop === 'yes',
            }}
            className={`w-full ${maxWidthClass} ${alignClass}`}
          >
            <CarouselContent className={isMultiple ? '-ml-2' : ''}>
              {safeItems.map((item, index) => {
                // Sanitize before rendering: blocks `javascript:` and other unsafe schemes.
                const safeLink = normalizeLinkHref(item.link || '')
                const safeImage = sanitizeMediaUrl(item.image || '')
                const slideContent = (
                  <div className={`${aspectClass} p-0.5 sm:p-1`}>
                    <div className="relative size-full rounded-xl overflow-hidden shadow-xs group bg-muted border border-border/50">
                      {safeImage ? (
                        <img
                          src={safeImage}
                          alt={item.alt || `Slide ${index + 1}`}
                          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="size-full flex items-center justify-center text-xs text-muted-foreground">
                          No image selected
                        </div>
                      )}
                      {item.caption && (
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-2.5 text-white text-xs font-medium">
                          {item.caption}
                        </div>
                      )}
                    </div>
                  </div>
                )

                return (
                  <CarouselItem
                    key={index}
                    className={`${isMultiple ? 'pl-2 ' : ''}${basisClass}`}
                  >
                    {safeLink ? (
                      <a
                        href={safeLink}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="block cursor-pointer focus:outline-none"
                      >
                        {slideContent}
                      </a>
                    ) : (
                      slideContent
                    )}
                  </CarouselItem>
                )
              })}
            </CarouselContent>
            {arrowsVisible && (
              <>
                <CarouselPrevious className={`left-2 sm:left-3 top-1/2 -translate-y-1/2 z-20 size-8 sm:size-9 rounded-full bg-background/80 hover:bg-background text-foreground shadow-md backdrop-blur-xs border border-border/80 transition-all opacity-85 hover:opacity-100 disabled:opacity-0 cursor-pointer ${arrowVisibilityClass}`} />
                <CarouselNext className={`right-2 sm:right-3 top-1/2 -translate-y-1/2 z-20 size-8 sm:size-9 rounded-full bg-background/80 hover:bg-background text-foreground shadow-md backdrop-blur-xs border border-border/80 transition-all opacity-85 hover:opacity-100 disabled:opacity-0 cursor-pointer ${arrowVisibilityClass}`} />
              </>
            )}
          </ShadcnCarousel>
        </div>
      </section>
    )
  },
}

// Backward-compatibility aliases
export const CarouselBlock = Carousel
export const Carousel1 = Carousel
export const Carousel2 = Carousel

