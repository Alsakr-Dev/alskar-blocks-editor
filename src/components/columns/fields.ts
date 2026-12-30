import type { Fields } from '@puckeditor/core'
import type { ColumnsProps } from '../../types'
import { createResponsiveSliderField } from '../../fields/responsive-slider-field'

export const columnsFields: Fields<ColumnsProps> = {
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
  gridColumns: createResponsiveSliderField({
    label: 'Columns per Device',
    min: 0,
    max: 4,
    step: 1,
    fallback: 0,
    description: '0 = follow the Layout preset on this device',
  }),
  gapPx: createResponsiveSliderField({
    label: 'Column Gap',
    min: 0,
    max: 64,
    step: 2,
    unit: 'px',
    fallback: 6,
  }),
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
  paddingMode: {
    type: 'radio',
    label: 'Padding Mode',
    options: [
      { label: 'Preset', value: 'preset' },
      { label: 'Custom (per-side)', value: 'custom' },
    ],
  },
  paddingY: {
    type: 'select',
    label: 'Vertical Spacing',
    options: [
      { label: 'None', value: 'none' },
      { label: 'Small', value: 'sm' },
      { label: 'Medium', value: 'md' },
      { label: 'Large', value: 'lg' },
    ],
  },
  paddingLinked: {
    type: 'radio',
    label: 'Link Sides',
    options: [
      { label: 'Linked (all sides)', value: true },
      { label: 'Unlinked (per-side)', value: false },
    ],
  },
  paddingTop: createResponsiveSliderField({ label: 'Top', min: 0, max: 200, step: 2, unit: 'px' }),
  paddingRight: createResponsiveSliderField({ label: 'Right', min: 0, max: 200, step: 2, unit: 'px' }),
  paddingBottom: createResponsiveSliderField({ label: 'Bottom', min: 0, max: 200, step: 2, unit: 'px' }),
  paddingLeft: createResponsiveSliderField({ label: 'Left', min: 0, max: 200, step: 2, unit: 'px' }),
  marginLinked: {
    type: 'radio',
    label: 'Link Sides',
    options: [
      { label: 'Linked (all sides)', value: true },
      { label: 'Unlinked (per-side)', value: false },
    ],
  },
  marginTop: createResponsiveSliderField({ label: 'Top', min: 0, max: 200, step: 2, unit: 'px' }),
  marginRight: createResponsiveSliderField({ label: 'Right', min: 0, max: 200, step: 2, unit: 'px' }),
  marginBottom: createResponsiveSliderField({ label: 'Bottom', min: 0, max: 200, step: 2, unit: 'px' }),
  marginLeft: createResponsiveSliderField({ label: 'Left', min: 0, max: 200, step: 2, unit: 'px' }),
  contentWidth: createResponsiveSliderField({
    label: 'Content Width',
    min: 0,
    max: 1600,
    step: 10,
    unit: 'px',
    fallback: 0,
    description: '0 = follow Container Width preset above',
  }),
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
}
