import type { ComponentConfig } from '@measured/puck'
import { DropZone } from '@measured/puck'
import type { ContainerProps } from '../types'
import { createColorPickerField } from '../fields/color-picker-field'
import { createImageUploadField } from '../fields/image-upload-field'

// 5-Tier Responsive Grid System: Mobile (default) -> sm (640px) -> md (768px) -> lg (1024px) -> xl (1280px)
const getResponsiveGridClass = (cols: number, mobileCols: '1' | '2' = '1') => {
  const m = mobileCols === '2' ? 'grid-cols-2' : 'grid-cols-1'

  switch (cols) {
    case 1:
      return 'grid-cols-1'
    case 2:
      return `${m} sm:grid-cols-2`
    case 3:
      return `${m} sm:grid-cols-2 md:grid-cols-3`
    case 4:
      return `${m} sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4`
    case 5:
      return `${m} sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5`
    case 6:
      return `${m} sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6`
    case 7:
      return `${m} sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-7`
    case 8:
      return `${m} sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8`
    case 9:
      return `${m} sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-9`
    case 10:
      return `${m} sm:grid-cols-2 md:grid-cols-5 lg:grid-cols-8 xl:grid-cols-10`
    case 11:
      return `${m} sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-8 xl:grid-cols-11`
    case 12:
      return `${m} sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-12`
    default:
      return `${m} sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4`
  }
}

export const Container: ComponentConfig<ContainerProps> = {
  fields: {
    widthMode: {
      type: 'radio',
      label: 'Container Style',
      options: [
        { label: 'Full', value: 'full-bleed' },
        { label: 'Card', value: 'contained' },
      ],
    },
    maxWidth: {
      type: 'select',
      label: 'Maximum Width',
      options: [
        { label: 'Full Width', value: 'full' },
        { label: 'Extra Wide', value: '7xl' },
        { label: 'Standard', value: '6xl' },
        { label: 'Medium', value: '4xl' },
        { label: 'Compact', value: '2xl' },
      ],
    },
    display: {
      type: 'radio',
      label: 'Layout Display',
      options: [
        { label: 'Vertical Stack', value: 'block' },
        { label: 'Flexible Row', value: 'flex' },
        { label: 'Grid Columns', value: 'grid' },
      ],
    },
    gridColumns: {
      type: 'number',
      label: 'Desktop Columns',
      min: 1,
      max: 12,
      step: 1,
    },
    gridColumnsMobile: {
      type: 'radio',
      label: 'Mobile Columns',
      options: [
        { label: '1 Column', value: '1' },
        { label: '2 Columns', value: '2' },
        { label: 'Same as Desktop', value: 'same' },
      ],
    },
    flexDirection: {
      type: 'select',
      label: 'Direction (Desktop)',
      options: [
        { label: 'Horizontal Row', value: 'row' },
        { label: 'Vertical Column', value: 'column' },
      ],
    },
    flexDirectionMobile: {
      type: 'radio',
      label: 'Direction (Mobile)',
      options: [
        { label: 'Vertical Stack (Column)', value: 'column' },
        { label: 'Horizontal Row', value: 'row' },
        { label: 'Same as Desktop', value: 'same' },
      ],
    },
    reverseOnMobile: {
      type: 'radio',
      label: 'Reverse Order on Mobile',
      options: [
        { label: 'Normal Order', value: false },
        { label: 'Reverse Order', value: true },
      ],
    },
    visibility: {
      type: 'radio',
      label: 'Device Visibility',
      options: [
        { label: 'All Devices', value: 'all' },
        { label: 'Hide on Mobile', value: 'hide-mobile' },
        { label: 'Hide on Desktop', value: 'hide-desktop' },
      ],
    },
    flexWrap: {
      type: 'radio',
      label: 'Wrap Items',
      options: [
        { label: 'Wrap', value: 'wrap' },
        { label: 'No Wrap', value: 'nowrap' },
      ],
    },
    justifyContent: {
      type: 'select',
      label: 'Horizontal Alignment',
      options: [
        { label: 'Left', value: 'start' },
        { label: 'Center', value: 'center' },
        { label: 'Right', value: 'end' },
        { label: 'Space Between', value: 'between' },
      ],
    },
    alignItems: {
      type: 'select',
      label: 'Vertical Alignment',
      options: [
        { label: 'Top', value: 'start' },
        { label: 'Center', value: 'center' },
        { label: 'Bottom', value: 'end' },
        { label: 'Stretch', value: 'stretch' },
      ],
    },
    gap: {
      type: 'select',
      label: 'Item Gap',
      options: [
        { label: 'None', value: '0' },
        { label: 'Extra Small', value: '2' },
        { label: 'Small', value: '4' },
        { label: 'Medium', value: '6' },
        { label: 'Large', value: '8' },
        { label: 'Extra Large', value: '12' },
      ],
    },
    backgroundColor: createColorPickerField({
      label: 'Background Color',
    }),
    backgroundImage: createImageUploadField({
      label: 'Background Image',
      folder: 'media',
    }),
    backgroundOverlay: {
      type: 'select',
      label: 'Image Overlay',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Light (20%)', value: 'black-20' },
        { label: 'Medium (40%)', value: 'black-40' },
        { label: 'Dark (60%)', value: 'black-60' },
        { label: 'Very Dark (80%)', value: 'black-80' },
        { label: 'Gradient Dark', value: 'gradient-luxury' },
      ],
    },
    backgroundSize: {
      type: 'select',
      label: 'Image Size',
      options: [
        { label: 'Cover', value: 'cover' },
        { label: 'Contain', value: 'contain' },
        { label: 'Auto', value: 'auto' },
      ],
    },
    backgroundPosition: {
      type: 'select',
      label: 'Image Position',
      options: [
        { label: 'Center', value: 'center' },
        { label: 'Top', value: 'top' },
        { label: 'Bottom', value: 'bottom' },
      ],
    },
    background: {
      type: 'select',
      label: 'Preset Style',
      options: [
        { label: 'None', value: 'transparent' },
        { label: 'Bordered', value: 'bordered' },
        { label: 'Dashed Border', value: 'dashed' },
        { label: 'Subtle Surface', value: 'muted' },
        { label: 'Card Surface', value: 'white' },
        { label: 'Dark Slate', value: 'slate' },
        { label: 'Lime Luxury Gradient', value: 'gradient-lime' },
      ],
    },
    paddingY: {
      type: 'select',
      label: 'Vertical Padding',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Small', value: 'sm' },
        { label: 'Medium', value: 'md' },
        { label: 'Large', value: 'lg' },
        { label: 'Extra Large', value: 'xl' },
      ],
    },
    paddingX: {
      type: 'select',
      label: 'Horizontal Padding',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Small', value: 'sm' },
        { label: 'Medium', value: 'md' },
        { label: 'Large', value: 'lg' },
      ],
    },
    borderRadius: {
      type: 'select',
      label: 'Corner Radius',
      options: [
        { label: 'Square', value: 'none' },
        { label: 'Small', value: 'sm' },
        { label: 'Medium', value: 'md' },
        { label: 'Large', value: 'xl' },
        { label: 'Extra Large', value: '2xl' },
      ],
    },
    shadow: {
      type: 'select',
      label: 'Drop Shadow',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Subtle', value: 'sm' },
        { label: 'Medium', value: 'md' },
        { label: 'Floating', value: 'xl' },
      ],
    },
    contentAlign: {
      type: 'radio',
      label: 'Text Alignment',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Center', value: 'center' },
        { label: 'Right', value: 'right' },
      ],
    },
  },
  resolveFields: (data, { fields }) => {
    const display = data.props.display || 'block'
    const resolved: any = { ...fields }

    if (display === 'block') {
      delete resolved.gridColumns
      delete resolved.gridColumnsMobile
      delete resolved.flexDirection
      delete resolved.flexDirectionMobile
      delete resolved.reverseOnMobile
      delete resolved.flexWrap
      delete resolved.justifyContent
      delete resolved.alignItems
      delete resolved.gap
    } else if (display === 'grid') {
      delete resolved.flexDirection
      delete resolved.flexDirectionMobile
      delete resolved.flexWrap
      delete resolved.justifyContent
      delete resolved.alignItems
    } else if (display === 'flex') {
      delete resolved.gridColumns
      delete resolved.gridColumnsMobile
    }

    return resolved
  },
  defaultProps: {
    widthMode: 'full-bleed',
    maxWidth: '7xl',
    display: 'block',
    gridColumns: 3,
    gridColumnsMobile: '1',
    flexDirection: 'row',
    flexDirectionMobile: 'column',
    reverseOnMobile: false,
    visibility: 'all',
    flexWrap: 'wrap',
    justifyContent: 'start',
    alignItems: 'stretch',
    gap: '6',
    backgroundColor: 'transparent',
    backgroundImage: '',
    backgroundOverlay: 'none',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    background: 'transparent',
    paddingY: 'md',
    paddingX: 'md',
    borderRadius: 'none',
    shadow: 'none',
    contentAlign: 'left',
  },
  render: ({
    widthMode = 'full-bleed',
    maxWidth = '7xl',
    display = 'block',
    gridColumns = 3,
    gridColumnsMobile = '1',
    flexDirection = 'row',
    flexDirectionMobile = 'column',
    reverseOnMobile = false,
    visibility = 'all',
    flexWrap = 'wrap',
    justifyContent = 'start',
    alignItems = 'stretch',
    gap = '6',
    backgroundColor = 'transparent',
    backgroundImage = '',
    backgroundOverlay = 'none',
    backgroundSize = 'cover',
    backgroundPosition = 'center',
    background = 'transparent',
    paddingY = 'md',
    paddingX = 'md',
    borderRadius = 'none',
    shadow = 'none',
    contentAlign = 'left',
  }) => {
    const maxWClass =
      {
        'full': 'max-w-full',
        '7xl': 'max-w-7xl',
        '6xl': 'max-w-6xl',
        '4xl': 'max-w-4xl',
        '2xl': 'max-w-2xl',
      }[maxWidth] || 'max-w-7xl'

    // 5-Tier Responsive Vertical Padding: Mobile -> sm -> md -> lg -> xl
    const pyClass =
      {
        'none': 'py-0',
        'sm': 'py-2 sm:py-3 md:py-4',
        'md': 'py-6 sm:py-8 md:py-10 lg:py-12',
        'lg': 'py-10 sm:py-12 md:py-16 lg:py-20 xl:py-24',
        'xl': 'py-12 sm:py-16 md:py-20 lg:py-24 xl:py-32',
      }[paddingY] || 'py-6 sm:py-8 md:py-10'

    // 5-Tier Responsive Horizontal Padding: Mobile -> sm -> md -> lg -> xl
    const pxClass =
      {
        'none': 'px-0',
        'sm': 'px-3 sm:px-4 md:px-5',
        'md': 'px-4 sm:px-6 md:px-8 lg:px-10',
        'lg': 'px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20',
      }[paddingX] || 'px-4 sm:px-6 md:px-8'

    // Visibility control
    const visibilityClass =
      {
        'all': '',
        'hide-mobile': 'hidden md:block',
        'hide-desktop': 'block md:hidden',
      }[visibility] || ''

    // Preset surface style
    const borderPresetClass =
      {
        'transparent': '',
        'muted': 'bg-muted/40 text-foreground border border-border/40',
        'white': 'bg-card text-card-foreground border border-border/80',
        'slate': 'bg-[#021024]/90 text-white border border-white/10 backdrop-blur-md shadow-xl',
        'gradient-lime':
          'bg-linear-to-br from-[#062c2b] to-[#041f1e] text-white border border-lime-500/20 shadow-xl',
        'bordered': 'border border-border/80',
        'dashed': 'border-2 border-dashed border-border/80',
      }[background] || ''

    const radiusClass =
      {
        'none': 'rounded-none',
        'sm': 'rounded-sm',
        'md': 'rounded-md',
        'xl': 'rounded-xl',
        '2xl': 'rounded-2xl',
      }[borderRadius] || 'rounded-none'

    const shadowClass =
      {
        'none': '',
        'sm': 'shadow-xs',
        'md': 'shadow-md',
        'xl': 'shadow-xl',
      }[shadow] || ''

    const alignClass =
      {
        'left': 'text-left',
        'center': 'text-center',
        'right': 'text-right',
      }[contentAlign] || 'text-left'

    // Overlay styles
    const overlayClass =
      {
        'none': '',
        'black-20': 'bg-black/20',
        'black-40': 'bg-black/40',
        'black-60': 'bg-black/60',
        'black-80': 'bg-black/80',
        'gradient-luxury': 'bg-linear-to-t from-black/85 via-black/40 to-black/20',
      }[backgroundOverlay] || ''

    // Dynamic Inline Styles for Color & Image
    const customStyle: React.CSSProperties = {}

    if (backgroundColor && backgroundColor !== 'transparent') {
      customStyle.backgroundColor = backgroundColor
    }

    if (backgroundImage) {
      customStyle.backgroundImage = `url("${backgroundImage}")`
      customStyle.backgroundSize = backgroundSize || 'cover'
      customStyle.backgroundPosition = backgroundPosition || 'center'
      customStyle.backgroundRepeat = 'no-repeat'
    }

    // Gap class
    const gapClass =
      {
        '0': 'gap-0',
        '2': 'gap-2',
        '4': 'gap-3 sm:gap-4',
        '6': 'gap-4 sm:gap-6 md:gap-8',
        '8': 'gap-6 sm:gap-8 md:gap-10',
        '12': 'gap-8 sm:gap-12 md:gap-16',
      }[gap] || 'gap-4 sm:gap-6'

    // Flex layout classes with mobile direction & reverse option
    const flexWrapClass = flexWrap === 'nowrap' ? 'flex-nowrap' : 'flex-wrap'
    const justifyClass =
      {
        'start': 'justify-start',
        'center': 'justify-center',
        'end': 'justify-end',
        'between': 'justify-between',
      }[justifyContent] || 'justify-start'

    const itemsAlignClass =
      {
        'start': 'items-start',
        'center': 'items-center',
        'end': 'items-end',
        'stretch': 'items-stretch',
      }[alignItems] || 'items-stretch'

    // Construct DropZone layout style & class
    let layoutClass = 'w-full'
    const dropZoneStyle: React.CSSProperties = {}

    if (display === 'grid') {
      const cols = Math.max(1, Math.min(12, Number(gridColumns) || 3))
      if (gridColumnsMobile === 'same') {
        layoutClass = `grid w-full ${gapClass}`
        dropZoneStyle.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`
      } else {
        const responsiveGridClass = getResponsiveGridClass(cols, gridColumnsMobile === '2' ? '2' : '1')
        layoutClass = `grid w-full ${responsiveGridClass} ${gapClass}`
      }
    } else if (display === 'flex') {
      const isDesktopRow = flexDirection === 'row'
      const mobDir = flexDirectionMobile === 'same' ? flexDirection : flexDirectionMobile

      let mobileDirClass = mobDir === 'column'
        ? (reverseOnMobile ? 'flex-col-reverse' : 'flex-col')
        : (reverseOnMobile ? 'flex-row-reverse' : 'flex-row')

      let desktopDirClass = isDesktopRow ? 'md:flex-row' : 'md:flex-col'

      layoutClass = `flex ${mobileDirClass} ${desktopDirClass} ${flexWrapClass} ${justifyClass} ${itemsAlignClass} ${gapClass} w-full`
    }

    // Reset selector agar child components di dalam dropzone tidak double-padding dan mengisi grid/flex dengan rapi
    const resetInnerClass =
      '[&_[data-puck-dropzone]_.puck-container]:px-0 [&_[data-puck-dropzone]_.puck-container]:py-1 [&_[data-puck-dropzone]_.puck-container]:max-w-full [&_[data-puck-dropzone]]:w-full [&_[data-puck-dropzone]>*]:min-w-0'

    // Mode 1: Box / Kartu Terpusat (Contained Card)
    if (widthMode === 'contained') {
      return (
        <div className={`w-full mx-auto px-4 sm:px-6 ${pyClass} ${visibilityClass}`}>
          <div
            style={customStyle}
            className={`w-full mx-auto relative overflow-hidden ${maxWClass} ${borderPresetClass} ${pxClass} ${pyClass} ${radiusClass} ${shadowClass} ${alignClass} ${resetInnerClass} transition-all`}
          >
            {/* Background Image Dark Overlay */}
            {backgroundImage && overlayClass && (
              <div className={`absolute inset-0 z-0 pointer-events-none ${overlayClass}`} />
            )}

            <div className="relative z-1 w-full">
              <DropZone
                zone="default"
                disallow={['Hero']}
                className={layoutClass}
                style={dropZoneStyle}
              />
            </div>
          </div>
        </div>
      )
    }

    // Mode 2: Section Lebar Penuh (Full Bleed: background 100% layar, konten di tengah)
    return (
      <section
        style={customStyle}
        className={`w-full relative overflow-hidden ${borderPresetClass} ${pyClass} ${radiusClass} ${shadowClass} ${visibilityClass} transition-all`}
      >
        {/* Background Image Dark Overlay */}
        {backgroundImage && overlayClass && (
          <div className={`absolute inset-0 z-0 pointer-events-none ${overlayClass}`} />
        )}

        <div
          className={`w-full mx-auto relative z-1 ${maxWClass} ${pxClass} ${alignClass} ${resetInnerClass}`}
        >
          <DropZone
            zone="default"
            disallow={['Hero']}
            className={layoutClass}
            style={dropZoneStyle}
          />
        </div>
      </section>
    )
  },
}
