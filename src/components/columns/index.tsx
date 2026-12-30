import { FieldGroup, FieldTab, type ComponentConfig } from '@puckeditor/core'
import type { ColumnsProps } from '../../types'
import { columnsFields } from './fields'
import { columnsResolveFields } from './resolve-fields'
import { renderColumns } from './render'

export const Columns: ComponentConfig<ColumnsProps> = {
  label: 'Columns',
  fields: columnsFields,
  resolveFields: columnsResolveFields,
  renderFields: ({ fields }) => (
    <>
      <FieldTab label="Content">
        <FieldGroup label="Header">
          {fields.title}
          {fields.subtitle}
          {fields.headerAlign}
        </FieldGroup>
        <FieldGroup label="Grid">
          {fields.columns}
          {fields.gridColumns}
          {fields.gapPx}
          {fields.verticalAlign}
        </FieldGroup>
      </FieldTab>
      <FieldTab label="Style">
        {fields.background}
      </FieldTab>
      <FieldTab label="Advanced">
        <FieldGroup label="Width">
          {fields.contentWidth}
          {fields.maxWidth}
        </FieldGroup>
        <FieldGroup label="Padding">
          {fields.paddingMode}
          {fields.paddingY}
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
      </FieldTab>
    </>
  ),
  defaultProps: {
    title: '',
    subtitle: '',
    headerAlign: 'left',
    columns: '3',
    gridColumns: 0,
    gapPx: 6,
    verticalAlign: 'start',
    paddingMode: 'preset',
    paddingY: 'md',
    paddingLinked: true,
    paddingTop: 0,
    paddingRight: 0,
    paddingBottom: 0,
    paddingLeft: 0,
    marginLinked: true,
    marginTop: 0,
    marginRight: 0,
    marginBottom: 0,
    marginLeft: 0,
    contentWidth: 0,
    maxWidth: '6xl',
    background: 'transparent',
  },
  render: renderColumns,
}
