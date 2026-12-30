import { FieldTab, type ComponentConfig } from '@puckeditor/core'
import type { TabsProps } from '../types'
import { Tabs as TabsUI, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import { cn } from '../utils'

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

function TabsRender({
  tabs = [],
  variant = 'default',
  maxWidth = '4xl',
  paddingY = 'md',
}: TabsProps) {
  const safeTabs = tabs || []

  return (
    <div
      className={cn(
        'w-full mx-auto px-4 sm:px-6',
        maxWidthClasses[maxWidth] || 'max-w-4xl',
        paddingClasses[paddingY] || 'py-8'
      )}
    >
      {safeTabs.length === 0 ? (
        <div className="w-full text-center py-6 text-sm text-muted-foreground border border-dashed rounded-lg">
          No tabs added yet. Click to add tabs.
        </div>
      ) : (
        <TabsUI defaultValue="tab-0">
          <TabsList variant={variant}>
            {safeTabs.map((tab, index) => (
              <TabsTrigger key={index} value={`tab-${index}`}>
                {tab.title || `Tab ${index + 1}`}
              </TabsTrigger>
            ))}
          </TabsList>
          {safeTabs.map((tab, index) => (
            <TabsContent key={index} value={`tab-${index}`}>
              <div className="text-sm text-muted-foreground whitespace-pre-line leading-relaxed py-4">
                {tab.content}
              </div>
            </TabsContent>
          ))}
        </TabsUI>
      )}
    </div>
  )
}

export const Tabs: ComponentConfig<TabsProps> = {
  label: 'Tabs',
  fields: {
    tabs: {
      type: 'array',
      label: 'Tabs',
      getItemSummary: (item, index) =>
        item.title || `Tab ${(index ?? 0) + 1}`,
      defaultItemProps: {
        title: 'New Tab',
        content:
          'Add detailed explanations, instructions, or content here. Multi-line text is supported.',
      },
      arrayFields: {
        title: {
          type: 'text',
          label: 'Tab Label',
          contentEditable: true,
          placeholder: 'Tab',
        },
        content: {
          type: 'textarea',
          label: 'Content',
          contentEditable: true,
          placeholder: 'Tab content',
        },
      },
    },
    variant: {
      type: 'select',
      label: 'Tab Style',
      options: [
        { label: 'Default (Boxed Pills)', value: 'default' },
        { label: 'Line (Underline)', value: 'line' },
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
      <FieldTab label="Content">{fields.tabs}</FieldTab>
      <FieldTab label="Style">{fields.variant}</FieldTab>
      <FieldTab label="Advanced">
        {fields.maxWidth}
        {fields.paddingY}
      </FieldTab>
    </>
  ),
  defaultProps: {
    tabs: [
      {
        title: 'Overview',
        content:
          'Our platform provides intuitive tools to build, manage, and scale your web applications with ease.',
      },
      {
        title: 'Features',
        content:
          'You can visually arrange blocks, customize colors and typography, and publish changes in real-time.',
      },
      {
        title: 'Pricing',
        content:
          'Yes, full control over themes, styling, and responsive layout is provided right out of the box.',
      },
    ],
    variant: 'default',
    maxWidth: '4xl',
    paddingY: 'md',
  },
  render: TabsRender,
}
