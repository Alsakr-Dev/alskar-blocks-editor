import * as React from 'react'
import { FieldTab, type ComponentConfig } from '@puckeditor/core'
import { ChevronDown, Plus } from 'lucide-react'
import type { AccordionProps } from '../types'
import { cn } from '../utils'
import {
  Accordion as AccordionUI,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../ui/accordion'

function AccordionRender({
  items = [],
  style = 'bordered',
  allowMultiple = false,
  defaultOpenFirst = true,
  iconStyle = 'chevron',
  maxWidth = '4xl',
  paddingY = 'md',
}: AccordionProps) {
  const [openIndexes, setOpenIndexes] = React.useState<number[]>(() => {
    return defaultOpenFirst && items.length > 0 ? [0] : []
  })

  const toggleItem = (index: number) => {
    setOpenIndexes((prev) => {
      const isOpen = prev.includes(index)
      if (isOpen) {
        return prev.filter((i) => i !== index)
      }
      if (allowMultiple) {
        return [...prev, index]
      }
      return [index]
    })
  }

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

  const safeItems = items || []

  if (safeItems.length === 0) {
    return (
      <div className="w-full text-center py-6 text-sm text-muted-foreground border border-dashed rounded-lg">
        No accordion items added yet. Click to add items.
      </div>
    )
  }

  if (style === 'tabs') {
    const wrapper = cn(
      'w-full mx-auto px-4 sm:px-6',
      maxWidthClasses[maxWidth] || 'max-w-4xl',
      paddingClasses[paddingY] || 'py-8'
    )
    const inner = cn('w-full space-y-2')

    const items = safeItems.map((item, index) => (
      <AccordionItem
        key={index}
        value={`item-${index}`}
        className="rounded-md border-none px-4 data-[state=open]:bg-secondary"
      >
        <AccordionTrigger className="data-[state=closed]:py-2">
          {item.title || `Item ${index + 1}`}
        </AccordionTrigger>
        <AccordionContent className="whitespace-pre-line leading-relaxed">
          {item.content}
        </AccordionContent>
      </AccordionItem>
    ))

    if (allowMultiple) {
      return (
        <div className={wrapper}>
          <AccordionUI
            className={inner}
            type="multiple"
            defaultValue={defaultOpenFirst ? ['item-0'] : []}
          >
            {items}
          </AccordionUI>
        </div>
      )
    }

    return (
      <div className={wrapper}>
        <AccordionUI
          className={inner}
          type="single"
          collapsible
          defaultValue={defaultOpenFirst ? 'item-0' : ''}
        >
          {items}
        </AccordionUI>
      </div>
    )
  }

  return (
    <div
      className={cn(
        'w-full mx-auto px-4 sm:px-6',
        maxWidthClasses[maxWidth] || 'max-w-4xl',
        paddingClasses[paddingY] || 'py-8'
      )}
    >
      <div
        className={cn(
          style === 'bordered' &&
            'border border-border rounded-sm divide-y divide-border bg-card shadow-xs overflow-hidden',
          style === 'separated' && 'space-y-3',
          style === 'minimal' && 'divide-y divide-border'
        )}
      >
        {safeItems.map((item, index) => {
          const isOpen = openIndexes.includes(index)

          return (
            <div
              key={index}
              className={cn(
                style === 'separated' &&
                  'border border-border/80 rounded-sm bg-card shadow-xs transition-shadow hover:shadow-sm overflow-hidden'
              )}
            >
              <button
                type="button"
                onClick={() => toggleItem(index)}
                aria-expanded={isOpen}
                className={cn(
                  'w-full flex items-center justify-between gap-4 text-left font-medium transition-colors cursor-pointer select-none',
                  style === 'bordered' && 'p-4 sm:p-5 hover:bg-muted/50',
                  style === 'separated' && 'p-4 sm:p-5 hover:bg-muted/30',
                  style === 'minimal' && 'py-4 hover:text-primary'
                )}
              >
                <span className="text-base font-semibold text-foreground">
                  {item.title || `Item ${index + 1}`}
                </span>

                <span className="shrink-0 text-muted-foreground">
                  {iconStyle === 'chevron' ? (
                    <ChevronDown
                      className={cn(
                        'size-5 transition-transform duration-200 ease-out',
                        isOpen && 'rotate-180 text-foreground'
                      )}
                    />
                  ) : (
                    <Plus
                      className={cn(
                        'size-5 transition-transform duration-200 ease-out',
                        isOpen && 'rotate-45 text-foreground'
                      )}
                    />
                  )}
                </span>
              </button>

              <div
                className={cn(
                  'grid transition-all duration-200 ease-in-out',
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                )}
              >
                <div className="overflow-hidden">
                  <div
                    className={cn(
                      'text-sm text-muted-foreground whitespace-pre-line leading-relaxed',
                      style === 'bordered' && 'px-4 sm:px-5 pb-5 pt-0',
                      style === 'separated' && 'px-4 sm:px-5 pb-5 pt-0',
                      style === 'minimal' && 'pb-4 pt-1'
                    )}
                  >
                    {item.content}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export const Accordion: ComponentConfig<AccordionProps> = {
  label: 'Accordion',
  fields: {
    items: {
      type: 'array',
      label: 'Accordion Items',
      getItemSummary: (item, index) => item.title || `Item ${(index ?? 0) + 1}`,
      defaultItemProps: {
        title: 'New Question or Header',
        content:
          'Add detailed explanations, instructions, or answers here. Multi-line text is supported.',
      },
      arrayFields: {
        title: {
          type: 'text',
          label: 'Title / Question',
          contentEditable: true,
          placeholder: 'Question',
        },
        content: {
          type: 'textarea',
          label: 'Content / Answer',
          contentEditable: true,
          placeholder: 'Answer',
        },
      },
    },
    style: {
      type: 'select',
      label: 'Card Style',
      options: [
        { label: 'Tabs (Open Item Highlighted)', value: 'tabs' },
        { label: 'Bordered Box (Unified Container)', value: 'bordered' },
        { label: 'Separated Cards (Individual Floating Cards)', value: 'separated' },
        { label: 'Minimal (Clean Divider Lines)', value: 'minimal' },
      ],
    },
    allowMultiple: {
      type: 'radio',
      label: 'Open Behavior',
      options: [
        { label: 'Single (One open at a time)', value: false },
        { label: 'Multiple (Allow multiple open)', value: true },
      ],
    },
    defaultOpenFirst: {
      type: 'radio',
      label: 'Initial State',
      options: [
        { label: 'First Item Open', value: true },
        { label: 'All Closed', value: false },
      ],
    },
    iconStyle: {
      type: 'radio',
      label: 'Icon Style',
      options: [
        { label: 'Chevron Arrow', value: 'chevron' },
        { label: 'Plus / Minus', value: 'plus' },
      ],
    },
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
        {fields.style}
        {fields.iconStyle}
      </FieldTab>
      <FieldTab label="Advanced">
        {fields.allowMultiple}
        {fields.defaultOpenFirst}
        {fields.maxWidth}
        {fields.paddingY}
      </FieldTab>
    </>
  ),
  defaultProps: {
    items: [
      {
        title: 'What is this platform about?',
        content:
          'Our platform provides intuitive tools to build, manage, and scale your web applications with ease.',
      },
      {
        title: 'How does it work?',
        content:
          'You can visually arrange blocks, customize colors and typography, and publish changes in real-time.',
      },
      {
        title: 'Can I customize the design?',
        content:
          'Yes, full control over themes, styling, and responsive layout is provided right out of the box.',
      },
    ],
    style: 'bordered',
    allowMultiple: false,
    defaultOpenFirst: true,
    iconStyle: 'chevron',
    maxWidth: '4xl',
    paddingY: 'md',
  },
  render: AccordionRender,
}
