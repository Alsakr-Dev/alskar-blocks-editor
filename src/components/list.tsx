import { FieldTab, type ComponentConfig } from '@puckeditor/core'
import { Check, ChevronRight, X } from 'lucide-react'
import type { ListListItem, ListProps } from '../types'
import { cn } from '../utils'
import { createColorPickerField, TEXT_COLOR_PRESETS } from '../fields/color-picker-field'

const maxWidthClasses: Record<string, string> = {
  full: 'max-w-full',
  '5xl': 'max-w-5xl',
  '4xl': 'max-w-4xl',
  '3xl': 'max-w-3xl',
  '2xl': 'max-w-2xl',
}

const paddingClasses: Record<string, string> = {
  none: 'py-0',
  sm: 'py-4',
  md: 'py-8',
  lg: 'py-12',
}

function ListMarker({
  listType,
  index,
}: {
  listType: NonNullable<ListProps['listType']>
  index: number
}) {
  if (listType === 'numbered') {
    return (
      <span className="shrink-0 size-6 rounded-full bg-primary text-primary-foreground text-xs font-semibold flex items-center justify-center mt-0.5">
        {index + 1}
      </span>
    )
  }

  if (listType === 'check') {
    return (
      <span className="shrink-0 size-5 rounded-full bg-primary/15 text-primary flex items-center justify-center mt-0.5">
        <Check className="size-3.5" />
      </span>
    )
  }

  if (listType === 'cross') {
    return (
      <span className="shrink-0 size-5 rounded-full bg-destructive/15 text-destructive flex items-center justify-center mt-0.5">
        <X className="size-3.5" />
      </span>
    )
  }

  if (listType === 'chevron') {
    return (
      <span className="shrink-0 text-muted-foreground mt-0.5">
        <ChevronRight className="size-4" />
      </span>
    )
  }

  return (
    <span className="shrink-0 size-1.5 rounded-full bg-foreground/70 mt-2" />
  )
}

function ListRender({
  items = [],
  listType = 'bullet',
  columns = '1',
  titleColor,
  descriptionColor,
  maxWidth = '4xl',
  paddingY = 'md',
}: ListProps) {
  const safeItems: ListListItem[] = items || []

  return (
    <div
      className={cn(
        // Pin text-left: text-align inherits from the host page/Container
        // (e.g. a text-center section), which scrambles marker vs text alignment.
        'w-full mx-auto px-4 sm:px-6 text-left',
        maxWidthClasses[maxWidth] || 'max-w-4xl',
        paddingClasses[paddingY] || 'py-8'
      )}
    >
      {safeItems.length === 0 ? (
        <div className="w-full text-center py-6 text-sm text-muted-foreground border border-dashed rounded-lg">
          No list items added yet. Click to add items.
        </div>
      ) : (
        <ul
          className={cn(
            'grid gap-x-8 gap-y-3',
            columns === '1' && 'grid-cols-1',
            columns === '2' && 'grid-cols-1 sm:grid-cols-2',
            columns === '3' && 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          )}
        >
          {safeItems.map((item, index) => (
            <li key={index} className="flex items-start gap-3 py-1">
              <ListMarker listType={listType} index={index} />
              <div className="min-w-0">
                <span
                  className="font-medium text-foreground leading-relaxed"
                  style={
                    titleColor && titleColor !== 'transparent'
                      ? { color: titleColor }
                      : undefined
                  }
                >
                  {item.title || `Item ${index + 1}`}
                </span>
                {item.description ? (
                  <p
                    className="text-sm whitespace-pre-line leading-relaxed mt-1"
                    style={
                      descriptionColor && descriptionColor !== 'transparent'
                        ? { color: descriptionColor }
                        : undefined
                    }
                  >
                    {item.description}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export const List: ComponentConfig<ListProps> = {
  label: 'List',
  fields: {
    items: {
      type: 'array',
      label: 'List Items',
      getItemSummary: (item, index) => item.title || `Item ${(index ?? 0) + 1}`,
      defaultItemProps: {
        title: 'New List Item',
        description: '',
      },
      arrayFields: {
        title: {
          type: 'text',
          label: 'Title',
          contentEditable: true,
          placeholder: 'List item',
        },
        description: {
          type: 'textarea',
          label: 'Description (optional)',
          contentEditable: true,
          placeholder: 'Description',
        },
      },
    },
    listType: {
      type: 'select',
      label: 'Marker Style',
      options: [
        { label: 'Bullet Dot', value: 'bullet' },
        { label: 'Numbered', value: 'numbered' },
        { label: 'Check (✓)', value: 'check' },
        { label: 'Cross (✕)', value: 'cross' },
        { label: 'Chevron (>)', value: 'chevron' },
      ],
    },
    columns: {
      type: 'select',
      label: 'Columns',
      options: [
        { label: '1 Column', value: '1' },
        { label: '2 Columns', value: '2' },
        { label: '3 Columns', value: '3' },
      ],
    },
    titleColor: createColorPickerField({
      label: 'Title Color',
      description:
        'Custom color for the item title. Pick from the palette or enter a HEX code.',
      presets: TEXT_COLOR_PRESETS,
    }),
    descriptionColor: createColorPickerField({
      label: 'Description Color',
      description:
        'Custom color for the description text below each item. Pick from the palette or enter a HEX code.',
      presets: TEXT_COLOR_PRESETS,
    }),
    maxWidth: {
      type: 'select',
      label: 'Container Width',
      options: [
        { label: 'Full Width', value: 'full' },
        { label: 'Extra Large', value: '5xl' },
        { label: 'Large', value: '4xl' },
        { label: 'Medium', value: '3xl' },
        { label: 'Compact', value: '2xl' },
      ],
    },
    paddingY: {
      type: 'select',
      label: 'Vertical Padding',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Small', value: 'sm' },
        { label: 'Standard', value: 'md' },
        { label: 'Large', value: 'lg' },
      ],
    },
  },
  renderFields: ({ fields }) => (
    <>
      <FieldTab label="Content">{fields.items}</FieldTab>
      <FieldTab label="Style">
        {fields.listType}
        {fields.titleColor}
        {fields.descriptionColor}
      </FieldTab>
      <FieldTab label="Advanced">
        {fields.columns}
        {fields.maxWidth}
        {fields.paddingY}
      </FieldTab>
    </>
  ),
  defaultProps: {
    items: [
      {
        title: 'Vision',
        description:
          'To become the leading platform for building digital experiences.',
      },
      {
        title: 'Mission',
        description:
          'Empower everyone to create, publish, and scale web applications with ease.',
      },
      {
        title: 'Values',
        description:
          'Simplicity, reliability, and continuous innovation in everything we do.',
      },
    ],
    listType: 'check',
    columns: '1',
    descriptionColor: '#64748b',
    maxWidth: '4xl',
    paddingY: 'md',
  },
  render: ListRender,
}
