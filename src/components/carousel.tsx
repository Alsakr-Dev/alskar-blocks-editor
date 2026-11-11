import type { ComponentConfig } from '@measured/puck'
import {
  Carousel as ShadcnCarousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '../ui/carousel'
import type { CarouselBlockProps } from '../types'
import { createImageUploadField } from '../fields/image-upload-field'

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
    maxWidth: {
      type: 'select',
      label: 'Container Max Width',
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
    },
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
    itemsPerView: {
      type: 'radio',
      label: 'Slides Per View',
      options: [
        { label: 'Auto', value: 'auto' },
        { label: '1 Slide ', value: '1' },
        { label: '2 Slides', value: '2' },
        { label: '3 Slides', value: '3' },
        { label: '4 Slides', value: '4' },
      ],
    },
    loop: {
      type: 'radio',
      label: 'Infinite Loop',
      options: [
        { label: 'Enabled', value: 'yes' },
        { label: 'Disabled', value: 'no' },
      ],
    },
    align: {
      type: 'radio',
      label: 'Carousel Alignment',
      options: [
        { label: 'Center', value: 'center' },
        { label: 'Left', value: 'left' },
        { label: 'Right', value: 'right' },
      ],
    },
    showArrows: {
      type: 'radio',
      label: 'Navigation Arrows',
      options: [
        { label: 'Show Arrows', value: 'yes' },
        { label: 'Hide Arrows', value: 'no' },
      ],
    },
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
        },
        link: {
          type: 'text',
          label: 'Link URL (Optional)',
        },
      },
    },
  },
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
    maxWidth = 'auto',
    aspectRatio = 'auto',
    itemsPerView = 'auto',
    loop = 'yes',
    align = 'center',
    showArrows = 'yes',
    items = [],
  }) => {
    const isMultiple = variant === 'multiple'

    const actualMaxWidth =
      maxWidth === 'auto' || !maxWidth
        ? isMultiple
          ? '4xl'
          : 'xs'
        : maxWidth

    const actualAspectRatio =
      aspectRatio === 'auto' || !aspectRatio
        ? isMultiple
          ? '1/1'
          : '14/9'
        : aspectRatio

    const actualItemsPerView =
      itemsPerView === 'auto' || !itemsPerView
        ? isMultiple
          ? '3'
          : '1'
        : itemsPerView

    const maxWidthClasses: Record<string, string> = {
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

    const aspectClasses: Record<string, string> = {
      '14/9': 'aspect-14/9',
      '1/1': 'aspect-square',
      '16/9': 'aspect-video',
      '4/3': 'aspect-4/3',
      '21/9': 'aspect-21/9',
    }

    const basisClasses: Record<string, string> = {
      '1': 'basis-full',
      '2': 'basis-full sm:basis-1/2',
      '3': 'basis-full sm:basis-1/2 lg:basis-1/3',
      '4': 'basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4',
    }

    const alignClasses: Record<string, string> = {
      center: 'mx-auto',
      left: 'mr-auto ml-0',
      right: 'ml-auto mr-0',
    }

    const textAlignClasses: Record<string, string> = {
      center: 'text-center',
      left: 'text-left',
      right: 'text-right',
    }

    const maxWidthClass =
      maxWidthClasses[actualMaxWidth] ||
      (isMultiple ? 'w-full sm:max-w-4xl' : 'w-full sm:max-w-xs')

    const aspectClass =
      aspectClasses[actualAspectRatio] ||
      (isMultiple ? 'aspect-square' : 'aspect-14/9')

    const basisClass =
      basisClasses[actualItemsPerView] ||
      (isMultiple ? 'basis-full sm:basis-1/2 lg:basis-1/3' : 'basis-full')

    const alignClass = alignClasses[align] || 'mx-auto'
    const textAlignClass = textAlignClasses[align] || 'text-center'

    const safeItems = items || []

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
                const slideContent = (
                  <div className={`${aspectClass} p-0.5 sm:p-1`}>
                    <div className="relative size-full rounded-xl overflow-hidden shadow-xs group bg-muted border border-border/50">
                      {item.image ? (
                        <img
                          src={item.image}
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
                    {item.link ? (
                      <a
                        href={item.link}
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
            {showArrows === 'yes' && safeItems.length > 1 && (
              <>
                <CarouselPrevious className="left-2 sm:left-3 top-1/2 -translate-y-1/2 z-20 size-8 sm:size-9 rounded-full bg-background/80 hover:bg-background text-foreground shadow-md backdrop-blur-xs border border-border/80 transition-all opacity-85 hover:opacity-100 disabled:opacity-0 cursor-pointer" />
                <CarouselNext className="right-2 sm:right-3 top-1/2 -translate-y-1/2 z-20 size-8 sm:size-9 rounded-full bg-background/80 hover:bg-background text-foreground shadow-md backdrop-blur-xs border border-border/80 transition-all opacity-85 hover:opacity-100 disabled:opacity-0 cursor-pointer" />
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

