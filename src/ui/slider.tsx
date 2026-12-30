import * as React from 'react'
import { Slider as SliderPrimitive } from 'radix-ui'
import { cn } from '../utils'

function Slider({
  className,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root>) {
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      className={cn(
        'relative flex w-full touch-none select-none items-center data-[orientation=vertical]:h-full data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col',
        className
      )}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className="relative grow overflow-hidden rounded-full bg-muted data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5"
      >
        <SliderPrimitive.Range
          data-slot="slider-range"
          className="absolute bg-lime-500 data-[orientation=horizontal]:h-full data-[orientation=horizontal]:top-0 data-[orientation=horizontal]:left-0 data-[orientation=vertical]:w-full data-[orientation=vertical]:bottom-0"
        />
      </SliderPrimitive.Track>
      {Array.from({ length: props.value?.length ?? 1 }).map((_, index) => (
        <SliderPrimitive.Thumb
          data-slot="slider-thumb"
          key={index}
          className="relative block size-3.5 shrink-0 cursor-pointer rounded-full border border-lime-600 bg-background shadow-sm ring-lime-500/30 transition-[color,box-shadow] hover:ring-4 hover:ring-lime-500/30 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lime-500/40 disabled:pointer-events-none disabled:opacity-50"
        />
      ))}
    </SliderPrimitive.Root>
  )
}

export { Slider }
