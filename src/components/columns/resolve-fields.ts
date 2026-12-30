import type { ColumnsProps } from '../../types'

/** Hide/show fields based on the current props (padding/margin modes). */
export function columnsResolveFields(data: any, { fields }: any) {
  const resolved: any = { ...fields }

  // Padding: preset mode shows the preset select, custom mode shows per-side sliders
  if (!data.props.paddingMode || data.props.paddingMode === 'preset') {
    delete resolved.paddingLinked
    delete resolved.paddingTop
    delete resolved.paddingRight
    delete resolved.paddingBottom
    delete resolved.paddingLeft
  } else {
    delete resolved.paddingY
    if (data.props.paddingLinked !== false) {
      delete resolved.paddingRight
      delete resolved.paddingBottom
      delete resolved.paddingLeft
    }
  }

  // Margin: linked mode shows only the top slider
  if (data.props.marginLinked !== false) {
    delete resolved.marginRight
    delete resolved.marginBottom
    delete resolved.marginLeft
  }

  return resolved
}
