import type { ComponentConfig } from '@measured/puck'
import { DropZone } from '@measured/puck'
import type { ColumnsProps } from '../types'

export const Columns: ComponentConfig<ColumnsProps> = {
  fields: {
    title: {
      type: 'text',
      label: 'Section Title',
    },
    subtitle: {
      type: 'text',
      label: 'Subtitle (Optional)',
    },
    headerAlign: {
      type: 'radio',
      label: 'Title Alignment',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Center', value: 'center' },
      ],
    },
    columns: {
      type: 'select',
      label: 'Layout',
      options: [
        { label: '1 Column', value: '1' },
        { label: '2 Columns', value: '2' },
        { label: '3 Columns', value: '3' },
        { label: '4 Columns', value: '4' },
        { label: '2 Columns (Wide Left)', value: 'split-left-wide' },
        { label: '2 Columns (Wide Right)', value: 'split-right-wide' },
      ],
    },
    gap: {
      type: 'select',
      label: 'Column Gap',
      options: [
        { label: 'None', value: '0' },
        { label: 'Small', value: '4' },
        { label: 'Medium', value: '6' },
        { label: 'Large', value: '8' },
        { label: 'Extra Large', value: '12' },
      ],
    },
    verticalAlign: {
      type: 'select',
      label: 'Vertical Alignment',
      options: [
        { label: 'Top', value: 'start' },
        { label: 'Center', value: 'center' },
        { label: 'Bottom', value: 'end' },
        { label: 'Stretch', value: 'stretch' },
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
      ],
    },
    maxWidth: {
      type: 'select',
      label: 'Container Width',
      options: [
        { label: 'Standard', value: '6xl' },
        { label: 'Wide', value: '7xl' },
        { label: 'Compact', value: '4xl' },
        { label: 'Full Width', value: 'full' },
      ],
    },
    background: {
      type: 'select',
      label: 'Background',
      options: [
        { label: 'Transparent', value: 'transparent' },
        { label: 'Subtle Card', value: 'muted' },
        { label: 'Dark Slate', value: 'slate' },
        { label: 'Dashed Outline', value: 'bordered' },
      ],
    },
  },
  defaultProps: {
    title: '',
    subtitle: '',
    headerAlign: 'left',
    columns: '3',
    gap: '6',
    verticalAlign: 'start',
    paddingY: 'md',
    maxWidth: '6xl',
    background: 'transparent',
  },
  render: ({
    title,
    subtitle,
    headerAlign = 'left',
    columns = '3',
    gap = '6',
    verticalAlign = 'start',
    paddingY = 'md',
    maxWidth = '6xl',
    background = 'transparent',
  }) => {
    const gridColsClass =
      {
        '1': 'grid grid-cols-1',
        '2': 'grid grid-cols-1 md:grid-cols-2',
        '3': 'grid grid-cols-1 md:grid-cols-3',
        '4': 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
        'split-left-wide': 'grid grid-cols-1 md:grid-cols-3',
        'split-right-wide': 'grid grid-cols-1 md:grid-cols-3',
      }[columns] || 'grid grid-cols-1 md:grid-cols-3'

    const gapClass =
      {
        '0': 'gap-0',
        '4': 'gap-4',
        '6': 'gap-6',
        '8': 'gap-8',
        '12': 'gap-12',
      }[gap] || 'gap-6'

    const alignClass =
      {
        'start': 'items-start',
        'center': 'items-center',
        'end': 'items-end',
        'stretch': 'items-stretch',
      }[verticalAlign] || 'items-start'

    const pyClass =
      {
        'none': 'py-0',
        'sm': 'py-4',
        'md': 'py-8',
        'lg': 'py-16',
      }[paddingY] || 'py-8'

    const maxWClass =
      {
        '6xl': 'max-w-7xl',
        '7xl': 'max-w-7xl',
        '4xl': 'max-w-4xl',
        'full': 'max-w-full',
      }[maxWidth] || 'max-w-7xl'

    const bgClass =
      {
        'transparent': '',
        'muted': 'bg-muted/40 rounded-sm p-6 sm:p-8 border border-border/40',
        'slate': 'bg-[#021024]/80 text-white rounded-sm p-6 sm:p-8 border border-white/10 shadow-xl',
        'bordered': 'rounded-sm p-6 sm:p-8 border-2 border-dashed border-border/80',
      }[background] || ''

    return (
      <div
        className={`w-full mx-auto px-6 ${maxWClass} ${pyClass} [&_[data-puck-dropzone]_.puck-container]:px-0 [&_[data-puck-dropzone]_.puck-container]:py-1 [&_[data-puck-dropzone]_.puck-container]:max-w-full`}
      >
        <div className={`${bgClass}`}>
          {(title || subtitle) && (
            <div
              className={`mb-8 ${headerAlign === 'center' ? 'text-center' : 'text-left'}`}
            >
              {title && (
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-2xl">
                  {subtitle}
                </p>
              )}
            </div>
          )}

          <div className={`${gridColsClass} ${gapClass} ${alignClass} w-full`}>
            {columns === '1' && (
              <div className="w-full min-w-0">
                <DropZone zone="column-1" disallow={['Hero', 'Columns']} />
              </div>
            )}

            {columns === '2' && (
              <>
                <div className="w-full min-w-0">
                  <DropZone zone="column-1" disallow={['Hero', 'Columns']} />
                </div>
                <div className="w-full min-w-0">
                  <DropZone zone="column-2" disallow={['Hero', 'Columns']} />
                </div>
              </>
            )}

            {columns === '3' && (
              <>
                <div className="w-full min-w-0">
                  <DropZone zone="column-1" disallow={['Hero', 'Columns']} />
                </div>
                <div className="w-full min-w-0">
                  <DropZone zone="column-2" disallow={['Hero', 'Columns']} />
                </div>
                <div className="w-full min-w-0">
                  <DropZone zone="column-3" disallow={['Hero', 'Columns']} />
                </div>
              </>
            )}

            {columns === '4' && (
              <>
                <div className="w-full min-w-0">
                  <DropZone zone="column-1" disallow={['Hero', 'Columns']} />
                </div>
                <div className="w-full min-w-0">
                  <DropZone zone="column-2" disallow={['Hero', 'Columns']} />
                </div>
                <div className="w-full min-w-0">
                  <DropZone zone="column-3" disallow={['Hero', 'Columns']} />
                </div>
                <div className="w-full min-w-0">
                  <DropZone zone="column-4" disallow={['Hero', 'Columns']} />
                </div>
              </>
            )}

            {columns === 'split-left-wide' && (
              <>
                <div className="w-full min-w-0 md:col-span-2">
                  <DropZone zone="column-1" disallow={['Hero', 'Columns']} />
                </div>
                <div className="w-full min-w-0 md:col-span-1">
                  <DropZone zone="column-2" disallow={['Hero', 'Columns']} />
                </div>
              </>
            )}

            {columns === 'split-right-wide' && (
              <>
                <div className="w-full min-w-0 md:col-span-1">
                  <DropZone zone="column-1" disallow={['Hero', 'Columns']} />
                </div>
                <div className="w-full min-w-0 md:col-span-2">
                  <DropZone zone="column-2" disallow={['Hero', 'Columns']} />
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    )
  },
}
