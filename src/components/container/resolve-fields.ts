import type { ContainerProps } from '../../types'

/** Hide/show fields based on the current props (display mode, padding/margin modes). */
export function containerResolveFields(data: any, { fields }: any) {
  const display = data.props.display || 'block'
  const resolved: any = { ...fields }

  // Layout fields depend on display mode
  if (display === 'block') {
    delete resolved.gridColumns
    delete resolved.gridJustifyItems
    delete resolved.flexDirection
    delete resolved.flexDirectionMobile
    delete resolved.reverseOnMobile
    delete resolved.flexWrap
    delete resolved.justifyContent
    delete resolved.alignItems
    delete resolved.gapPx
  } else if (display === 'grid') {
    // Grid keeps justifyContent / alignItems; hide flex-only fields
    delete resolved.flexDirection
    delete resolved.flexDirectionMobile
    delete resolved.reverseOnMobile
    delete resolved.flexWrap
  } else if (display === 'flex') {
    delete resolved.gridColumns
    delete resolved.gridJustifyItems
  }

  // Padding: preset mode shows preset selects, custom mode shows per-side sliders
  if (!data.props.paddingMode || data.props.paddingMode === 'preset') {
    delete resolved.paddingLinked
    delete resolved.paddingTop
    delete resolved.paddingRight
    delete resolved.paddingBottom
    delete resolved.paddingLeft
  } else {
    delete resolved.paddingY
    delete resolved.paddingX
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

  // Content position only relevant when a min height is set
  if (!data.props.minHeightMode || data.props.minHeightMode === 'none') {
    delete resolved.contentPosition
  }

  return resolved
}
