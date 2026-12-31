import type { Fields } from '@puckeditor/core'
import type { ContainerProps } from '../../types'
import { createColorPickerField } from '../../fields/color-picker-field'
import { createImageUploadField } from '../../fields/image-upload-field'
import { createSliderField } from '../../fields/slider-field'
import { createResponsiveSliderField } from '../../fields/responsive-slider-field'

export const containerFields: Fields<ContainerProps> = {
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
  contentWidth: createResponsiveSliderField({
    label: 'Content Width',
    min: 0,
    max: 1600,
    step: 10,
    unit: 'px',
    fallback: 0,
    description: '0 = use Maximum Width preset above',
  }),
  display: {
    type: 'radio',
    label: 'Layout Display',
    options: [
      { label: 'Vertical Stack', value: 'block' },
      { label: 'Flexible Row', value: 'flex' },
      { label: 'Grid Columns', value: 'grid' },
    ],
  },
  gridColumns: createResponsiveSliderField({
    label: 'Columns',
    min: 1,
    max: 12,
    step: 1,
    fallback: 3,
    description: '',
  }),
  gridJustifyItems: {
    type: 'select',
    label: 'Grid Item Alignment',
    options: [
      { label: 'Stretch', value: 'stretch' },
      { label: 'Start', value: 'start' },
      { label: 'Center', value: 'center' },
      { label: 'End', value: 'end' },
    ],
  },
  flexDirection: {
    type: 'select',
    label: 'Direction (Tablet/Desktop, ≥ 768px)',
    options: [
      { label: 'Horizontal Row', value: 'row' },
      { label: 'Vertical Column', value: 'column' },
    ],
  },
  flexDirectionMobile: {
    type: 'radio',
    label: 'Direction (Mobile, < 768px)',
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
  gapPx: createResponsiveSliderField({
    label: 'Item Gap',
    min: 0,
    max: 64,
    step: 2,
    unit: 'px',
    fallback: 0,
  }),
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
      { label: 'Custom Gradient', value: 'gradient-custom' },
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
  gradientFrom: createColorPickerField({
    label: 'Gradient Start',
  }),
  gradientTo: createColorPickerField({
    label: 'Gradient End',
  }),
  gradientAngle: createSliderField({
    label: 'Gradient Angle',
    min: 0,
    max: 360,
    step: 5,
    unit: 'deg',
  }),
  borderWidthPx: createResponsiveSliderField({
    label: 'Border Width',
    min: 0,
    max: 16,
    step: 1,
    unit: 'px',
    fallback: 0,
    description: '0 = no custom border (use Preset Style borders)',
  }),
  borderStyle: {
    type: 'select',
    label: 'Border Type',
    options: [
      { label: 'Solid', value: 'solid' },
      { label: 'Double', value: 'double' },
      { label: 'Dashed', value: 'dashed' },
      { label: 'Dotted', value: 'dotted' },
    ],
  },
  borderColor: createColorPickerField({
    label: 'Border Color',
  }),
  borderRadiusPx: createResponsiveSliderField({
    label: 'Corner Radius',
    min: 0,
    max: 64,
    step: 1,
    unit: 'px',
    fallback: 0,
  }),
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
  minHeightMode: {
    type: 'select',
    label: 'Minimum Height',
    options: [
      { label: 'None (Auto)', value: 'none' },
      { label: 'Pixels', value: 'px' },
      { label: 'Viewport (vh)', value: 'vh' },
    ],
  },
  minHeight: createResponsiveSliderField({
    label: 'Min Height Value',
    min: 0,
    max: 1200,
    step: 10,
    unit: 'px',
    fallback: 0,
    description: 'For vh mode, the value is capped at 100vh',
  }),
  contentPosition: {
    type: 'radio',
    label: 'Content Position',
    options: [
      { label: 'Top', value: 'top' },
      { label: 'Middle', value: 'middle' },
      { label: 'Bottom', value: 'bottom' },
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
  overflow: {
    type: 'radio',
    label: 'Overflow',
    options: [
      { label: 'Hidden', value: 'hidden' },
      { label: 'Visible', value: 'visible' },
    ],
  },
  zIndex: createSliderField({
    label: 'Z-Index',
    min: 0,
    max: 50,
    step: 1,
  }),
  contentAlign: {
    type: 'radio',
    label: 'Text Alignment',
    options: [
      { label: 'Left', value: 'left' },
      { label: 'Center', value: 'center' },
      { label: 'Right', value: 'right' },
    ],
  },
}
