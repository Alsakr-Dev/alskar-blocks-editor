/** Static class maps used by the Container render (all values are literal Tailwind classes). */

export const MAX_WIDTH_CLASS: Record<string, string> = {
  'full': 'max-w-full',
  '7xl': 'max-w-7xl',
  '6xl': 'max-w-6xl',
  '4xl': 'max-w-4xl',
  '2xl': 'max-w-2xl',
}

// Padding presets (active when paddingMode = 'preset', the default mode)
export const PADDING_Y_CLASS: Record<string, string> = {
  'none': 'py-0',
  'sm': 'py-2 sm:py-3 md:py-4',
  'md': 'py-6 sm:py-8 md:py-10 lg:py-12',
  'lg': 'py-10 sm:py-12 md:py-16 lg:py-20 xl:py-24',
  'xl': 'py-12 sm:py-16 md:py-20 lg:py-24 xl:py-32',
}

export const PADDING_X_CLASS: Record<string, string> = {
  'none': 'px-0',
  'sm': 'px-3 sm:px-4 md:px-5',
  'md': 'px-4 sm:px-6 md:px-8 lg:px-10',
  'lg': 'px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20',
}

export const VISIBILITY_CLASS: Record<string, string> = {
  'all': '',
  'hide-mobile': 'hidden md:block',
  'hide-desktop': 'block md:hidden',
}

export const BORDER_PRESET_CLASS: Record<string, string> = {
  'transparent': '',
  'muted': 'bg-muted/40 text-foreground border border-border/40',
  'white': 'bg-card text-card-foreground border border-border/80',
  'slate': 'bg-[#021024]/90 text-white border border-white/10 backdrop-blur-md shadow-xl',
  'gradient-lime':
    'bg-linear-to-br from-[#062c2b] to-[#041f1e] text-white border border-lime-500/20 shadow-xl',
  'bordered': 'border border-border/80',
  'dashed': 'border-2 border-dashed border-border/80',
}

export const RADIUS_CLASS: Record<string, string> = {
  'none': 'rounded-none',
  'sm': 'rounded-sm',
  'md': 'rounded-md',
  'xl': 'rounded-xl',
  '2xl': 'rounded-2xl',
}

export const SHADOW_CLASS: Record<string, string> = {
  'none': '',
  'sm': 'shadow-xs',
  'md': 'shadow-md',
  'xl': 'shadow-xl',
}

export const TEXT_ALIGN_CLASS: Record<string, string> = {
  'left': 'text-left',
  'center': 'text-center',
  'right': 'text-right',
}

export const OVERLAY_CLASS: Record<string, string> = {
  'none': '',
  'black-20': 'bg-black/20',
  'black-40': 'bg-black/40',
  'black-60': 'bg-black/60',
  'black-80': 'bg-black/80',
  'gradient-luxury': 'bg-linear-to-t from-black/85 via-black/40 to-black/20',
}

// Gap preset classes — fallback when the gapPx slider is unset (gapPx overrides via inline style)
export const GAP_CLASS: Record<string, string> = {
  '0': 'gap-0',
  '2': 'gap-2',
  '4': 'gap-3 sm:gap-4',
  '6': 'gap-4 sm:gap-6 md:gap-8',
  '8': 'gap-6 sm:gap-8 md:gap-10',
  '12': 'gap-8 sm:gap-12 md:gap-16',
}

export const JUSTIFY_CLASS: Record<string, string> = {
  'start': 'justify-start',
  'center': 'justify-center',
  'end': 'justify-end',
  'between': 'justify-between',
}

export const ITEMS_ALIGN_CLASS: Record<string, string> = {
  'start': 'items-start',
  'center': 'items-center',
  'end': 'items-end',
  'stretch': 'items-stretch',
}

export const GRID_JUSTIFY_ITEMS_CLASS: Record<string, string> = {
  'stretch': 'justify-items-stretch',
  'start': 'justify-items-start',
  'center': 'justify-items-center',
  'end': 'justify-items-end',
}

export const CONTENT_POSITION_CLASS: Record<string, string> = {
  'top': 'justify-start',
  'middle': 'justify-center',
  'bottom': 'justify-end',
}

// Reset selector agar child components di dalam dropzone tidak double-padding dan mengisi grid/flex dengan rapi
export const RESET_INNER_CLASS =
  '[&_[data-puck-dropzone]_.puck-container]:px-0 [&_[data-puck-dropzone]_.puck-container]:py-1 [&_[data-puck-dropzone]_.puck-container]:max-w-full [&_[data-puck-dropzone]]:w-full [&_[data-puck-dropzone]>*]:min-w-0'
