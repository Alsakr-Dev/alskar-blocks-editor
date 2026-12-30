import { FieldGroup, FieldTab, type ComponentConfig } from '@puckeditor/core'
import type { ContainerProps } from '../../types'
import { containerFields } from './fields'
import { containerResolveFields } from './resolve-fields'
import { renderContainer } from './render'

export const Container: ComponentConfig<ContainerProps> = {
  label: 'Container',
  fields: containerFields,
  resolveFields: containerResolveFields,
  renderFields: ({ fields }) => (
    <>
      <FieldTab label="Content">
        <FieldGroup label="Layout">
          {fields.display}
          {fields.gridColumns}
          {fields.gridJustifyItems}
          {fields.flexDirection}
          {fields.flexDirectionMobile}
          {fields.flexWrap}
          {fields.justifyContent}
          {fields.alignItems}
          {fields.gapPx}
          {fields.contentAlign}
        </FieldGroup>
      </FieldTab>
      <FieldTab label="Style">
        {fields.background}
        {fields.backgroundColor}
        {fields.backgroundImage}
        {fields.backgroundOverlay}
        {fields.backgroundSize}
        {fields.backgroundPosition}
        <FieldGroup label="Custom Gradient">
          {fields.gradientFrom}
          {fields.gradientTo}
          {fields.gradientAngle}
        </FieldGroup>
        <FieldGroup label="Border">
          {fields.borderWidthPx}
          {fields.borderStyle}
          {fields.borderColor}
          {fields.borderRadiusPx}
        </FieldGroup>
        {fields.shadow}
      </FieldTab>
      <FieldTab label="Advanced">
        <FieldGroup label="Width">
          {fields.widthMode}
          {fields.maxWidth}
          {fields.contentWidth}
        </FieldGroup>
        <FieldGroup label="Height">
          {fields.minHeightMode}
          {fields.minHeight}
          {fields.contentPosition}
        </FieldGroup>
        <FieldGroup label="Padding">
          {fields.paddingMode}
          {fields.paddingY}
          {fields.paddingX}
          {fields.paddingLinked}
          {fields.paddingTop}
          {fields.paddingRight}
          {fields.paddingBottom}
          {fields.paddingLeft}
        </FieldGroup>
        <FieldGroup label="Margin">
          {fields.marginLinked}
          {fields.marginTop}
          {fields.marginRight}
          {fields.marginBottom}
          {fields.marginLeft}
        </FieldGroup>
        <FieldGroup label="Positioning">
          {fields.overflow}
          {fields.zIndex}
          {fields.visibility}
          {fields.reverseOnMobile}
        </FieldGroup>
      </FieldTab>
    </>
  ),
  defaultProps: {
    widthMode: 'full-bleed',
    maxWidth: '7xl',
    contentWidth: 0,
    display: 'block',
    gridColumns: 3,
    gridJustifyItems: 'stretch',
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
    gradientFrom: '',
    gradientTo: '',
    gradientAngle: 135,
    paddingMode: 'preset',
    paddingY: 'md',
    paddingX: 'md',
    paddingLinked: true,
    marginLinked: true,
    marginTop: 0,
    minHeightMode: 'none',
    minHeight: 0,
    contentPosition: 'middle',
    borderWidthPx: 0,
    borderStyle: 'solid',
    borderColor: '',
    borderRadius: 'none',
    overflow: 'hidden',
    zIndex: 0,
    shadow: 'none',
    contentAlign: 'left',
  },
  render: renderContainer,
}
