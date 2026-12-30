// Export Config & Defaults
export { puckConfig } from './config'
export { initialPuckData } from './initial-data'

export * from './types'
export * from './components'

export { Button as UIButton, buttonVariants } from './ui/button'
export type { ButtonProps as UIButtonProps } from './ui/button'
export { Slider as UISlider } from './ui/slider'
export {
  Carousel as UICarousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  type CarouselApi,
} from './ui/carousel'
export {
  Accordion as UIAccordion,
  AccordionItem as UIAccordionItem,
  AccordionTrigger as UIAccordionTrigger,
  AccordionContent as UIAccordionContent,
} from './ui/accordion'

// Export Custom Fields
export * from './fields/color-picker-field'
export * from './fields/image-upload-field'
export * from './fields/maps-location-field'
export * from './fields/slider-field'
export * from './fields/responsive-slider-field'
export * from './fields/responsive-select-field'
export * from './fields/icon-picker-field'
export * from './fields/typography-field'

// Export Typography Helpers (reusable Elementor-style)
export * from './typography'

// Export Responsive Helpers
export * from './responsive'
