import type { ResponsiveNumber, ResponsiveSelectValue } from './responsive'
import type { TypographyStyle } from './typography'

export type { ResponsiveDevice, ResponsiveNumber, ResponsiveSelectValue } from './responsive'
export type { TypographyStyle } from './typography'

export interface ContainerProps {
    widthMode?: 'contained' | 'full-bleed'
    maxWidth?: 'full' | '7xl' | '6xl' | '4xl' | '2xl'
    display?: 'block' | 'flex' | 'grid'
    /** Columns per device (1–12). Plain number = all devices. */
    gridColumns?: ResponsiveNumber
    gridJustifyItems?: 'start' | 'center' | 'end' | 'stretch'
    flexDirection?: 'row' | 'column'
    flexDirectionMobile?: 'row' | 'column' | 'same'
    reverseOnMobile?: boolean
    visibility?: 'all' | 'hide-mobile' | 'hide-desktop'
    flexWrap?: 'wrap' | 'nowrap'
    justifyContent?: 'start' | 'center' | 'end' | 'between'
    alignItems?: 'start' | 'center' | 'end' | 'stretch'
    gap?: '0' | '2' | '4' | '6' | '8' | '12'
    gapPx?: ResponsiveNumber
    background?: 'transparent' | 'muted' | 'white' | 'slate' | 'gradient-lime' | 'bordered' | 'dashed' | string
    backgroundColor?: string
    backgroundImage?: string
    backgroundOverlay?: 'none' | 'black-20' | 'black-40' | 'black-60' | 'black-80' | 'gradient-luxury'
    backgroundSize?: 'cover' | 'contain' | 'auto'
    backgroundPosition?: 'center' | 'top' | 'bottom'
    gradientFrom?: string
    gradientTo?: string
    gradientAngle?: number
    paddingY?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
    paddingX?: 'none' | 'sm' | 'md' | 'lg'
    paddingMode?: 'preset' | 'custom'
    paddingLinked?: boolean
    paddingTop?: ResponsiveNumber
    paddingRight?: ResponsiveNumber
    paddingBottom?: ResponsiveNumber
    paddingLeft?: ResponsiveNumber
    marginLinked?: boolean
    marginTop?: ResponsiveNumber
    marginRight?: ResponsiveNumber
    marginBottom?: ResponsiveNumber
    marginLeft?: ResponsiveNumber
    minHeightMode?: 'none' | 'px' | 'vh'
    minHeight?: ResponsiveNumber
    contentPosition?: 'top' | 'middle' | 'bottom'
    borderWidthPx?: ResponsiveNumber
    borderStyle?: 'solid' | 'double' | 'dashed' | 'dotted'
    borderColor?: string
    borderRadius?: 'none' | 'sm' | 'md' | 'xl' | '2xl'
    borderRadiusPx?: ResponsiveNumber
    overflow?: 'visible' | 'hidden'
    zIndex?: number
    contentWidth?: ResponsiveNumber
    shadow?: 'none' | 'sm' | 'md' | 'xl'
    contentAlign?: 'left' | 'center' | 'right'
}

export interface ColumnsProps {
    title?: string
    subtitle?: string
    headerAlign?: 'left' | 'center'
    columns: '1' | '2' | '3' | '4' | 'split-left-wide' | 'split-right-wide'
    /**
     * Column count per device (0–4). Plain number = all devices.
     * Any device with a value > 0 overrides the `columns` preset on that
     * device (split presets lose their wide-column spans when overridden).
     */
    gridColumns?: ResponsiveNumber
    /**
     * Custom gap per device in px (0–64). Plain number = all devices.
     * Unset = legacy `gap` preset (or Medium when no legacy value).
     */
    gapPx?: ResponsiveNumber
    /** @deprecated Legacy preset kept only for old data; superseded by gapPx. */
    gap?: '0' | '4' | '6' | '8' | '12'
    verticalAlign: 'start' | 'center' | 'end' | 'stretch'
    /** 'preset' keeps the legacy paddingY select; 'custom' uses per-side responsive values. */
    paddingMode?: 'preset' | 'custom'
    paddingY: 'none' | 'sm' | 'md' | 'lg'
    paddingLinked?: boolean
    /** Padding per device in px (8–200). Plain number = all devices. */
    paddingTop?: ResponsiveNumber
    paddingRight?: ResponsiveNumber
    paddingBottom?: ResponsiveNumber
    paddingLeft?: ResponsiveNumber
    marginLinked?: boolean
    /** Margin per device in px (0–200). Plain number = all devices. */
    marginTop?: ResponsiveNumber
    marginRight?: ResponsiveNumber
    marginBottom?: ResponsiveNumber
    marginLeft?: ResponsiveNumber
    /**
     * Content width per device in px (0–1600). Plain number = all devices.
     * Any device with a value > 0 overrides the `maxWidth` preset on that device.
     */
    contentWidth?: ResponsiveNumber
    maxWidth: '6xl' | '7xl' | '4xl' | 'full'
    background: 'transparent' | 'muted' | 'slate' | 'bordered'
}

export interface SpacerProps {
    /** Height per device in pixels (8–512). Plain number = all devices. */
    heightPx?: ResponsiveNumber
    divider?: 'none' | 'solid' | 'dashed' | 'gradient'
    dividerWidth?: 'content' | 'full' | 'compact'
}

export interface HeadingProps {
    text?: string
    level?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
    color?: string
    align?: 'left' | 'center' | 'right'
    style?: 'default' | 'gradient-lime' | 'outline' | 'muted'
    accentBar?: 'none' | 'gradient' | 'solid'
    maxWidth?: 'full' | '5xl' | '4xl' | '3xl' | '2xl'
    paddingY?: 'none' | 'sm' | 'md' | 'lg'
    /**
     * Elementor-style typography overrides in one object (family, size incl.
     * per-device, weight, transform, style, decoration, spacing, line height).
     */
    typography?: TypographyStyle
    /** Size Behaviour: fixed per-device classes or fluid clamp() scaling. */
    fluidSize?: boolean
    // Deprecated legacy typography props (kept only for old Puck data; the
    // panel no longer shows them — render migrates them into `typography`).
    /** @deprecated use typography.fontSize / fontSizeDesktop etc. */
    textSize?: 'default' | 'text-xl' | 'text-2xl' | 'text-3xl' | 'text-4xl' | 'text-5xl' | 'text-6xl' | 'text-7xl' | 'text-8xl' | 'text-9xl'
    /** @deprecated use typography.fontSizeDesktop */
    textSizeDesktop?: 'default' | 'text-xl' | 'text-2xl' | 'text-3xl' | 'text-4xl' | 'text-5xl' | 'text-6xl' | 'text-7xl' | 'text-8xl' | 'text-9xl'
    /** @deprecated use typography.fontSizeTablet */
    textSizeTablet?: 'default' | 'text-xl' | 'text-2xl' | 'text-3xl' | 'text-4xl' | 'text-5xl' | 'text-6xl' | 'text-7xl' | 'text-8xl' | 'text-9xl'
    /** @deprecated use typography.fontSizeMobile */
    textSizeMobile?: 'default' | 'text-xl' | 'text-2xl' | 'text-3xl' | 'text-4xl' | 'text-5xl' | 'text-6xl' | 'text-7xl' | 'text-8xl' | 'text-9xl'
    /** @deprecated use typography.fontWeight */
    fontWeight?: '' | 'font-thin' | 'font-extralight' | 'font-light' | 'font-normal' | 'font-medium' | 'font-semibold' | 'font-bold' | 'font-extrabold' | 'font-black'
    /** @deprecated use typography.textTransform */
    textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize'
    /** @deprecated use typography.fontStyle */
    fontStyle?: 'normal' | 'italic'
    /** @deprecated use typography.textDecoration */
    textDecoration?: 'none' | 'underline' | 'overline' | 'line-through'
    /** @deprecated use typography.letterSpacing */
    letterSpacing?: '' | 'tracking-tighter' | 'tracking-tight' | 'tracking-normal' | 'tracking-wide' | 'tracking-wider' | 'tracking-widest'
    wordSpacing?: number
    textStrokeWidth?: number
    textStrokeColor?: string
}

export interface ButtonProps {
    label?: string
    href?: string
    targetBlank?: boolean
    align?: 'left' | 'center' | 'right' | 'full'
    variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
    size?: ResponsiveSelectValue<'default' | 'sm' | 'lg' | 'xl'>
    customColor?: string
    textColor?: string
    paddingY?: 'none' | 'sm' | 'md' | 'lg'
    /** Elementor-style typography overrides for the label (single object). */
    typography?: TypographyStyle
    /** 'none' = no border. */
    borderStyle?: 'none' | 'solid' | 'dashed' | 'dotted' | 'double'
    borderWidthPx?: ResponsiveNumber
    borderColor?: string
    borderRadiusPx?: ResponsiveNumber
    /** Button inner horizontal padding; 0 = follow size preset. */
    paddingXPx?: ResponsiveNumber
    /** Button inner vertical padding; 0 = follow size preset. */
    paddingYPx?: ResponsiveNumber
}

export type ButtonBlockProps = ButtonProps

export interface BadgeProps {
    /** Text shown inside the badge. */
    label?: string
    /** Optional URL — when set the badge renders as a link. */
    href?: string
    targetBlank?: boolean
    /** Color preset using host tokens; 'custom' uses the color fields. */
    variant?: 'default' | 'secondary' | 'muted' | 'outline' | 'destructive' | 'custom'
    customColor?: string
    textColor?: string
    size?: ResponsiveSelectValue<'sm' | 'default' | 'lg'>
    /** Small indicator dot rendered before the text. */
    dot?: 'none' | 'solid' | 'pulse'
    /** Elementor-style typography overrides for the badge text. */
    typography?: TypographyStyle
    /** 'none' = no border. */
    borderStyle?: 'none' | 'solid' | 'dashed' | 'dotted' | 'double'
    borderWidthPx?: ResponsiveNumber
    borderColor?: string
    /** Corner radius in px; 0 = pill (fully rounded). */
    borderRadiusPx?: ResponsiveNumber
    /** Badge inner horizontal padding; 0 = follow size preset. */
    paddingXPx?: ResponsiveNumber
    /** Badge inner vertical padding; 0 = follow size preset. */
    paddingYPx?: ResponsiveNumber
    align?: 'left' | 'center' | 'right'
    paddingY?: 'none' | 'sm' | 'md' | 'lg'
}

export interface IconProps {
    /** Lucide icon name from the picker catalog (e.g. 'Sparkles'). */
    icon?: string
    href?: string
    targetBlank?: 'same' | 'blank'
    iconColor?: string
    sizePx?: ResponsiveNumber
    strokeWidth?: number
    backgroundColor?: string
    paddingPx?: ResponsiveNumber
    borderRadiusPx?: ResponsiveNumber
    shadow?: 'none' | 'sm' | 'md' | 'lg'
    align?: 'left' | 'center' | 'right'
    maxWidth?: 'full' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl'
    paddingY?: 'none' | 'sm' | 'md' | 'lg'
}

export type DividerStyle =
    // Line
    | 'solid'
    | 'double'
    | 'dotted'
    | 'dashed'
    | 'curly'
    | 'curved'
    | 'slashes'
    | 'squared'
    | 'wavy'
    | 'zigzag'
    // Pattern
    | 'multiple'
    | 'arrows'
    | 'pluses'
    | 'rhombus'
    | 'parallelogram'
    | 'rectangles'
    // Tribal
    | 'tribal'

export interface DividerProps {
    style?: DividerStyle
    thickness?: 'thin' | 'medium' | 'thick'
    width?: 'full' | 'wide' | 'medium' | 'narrow'
    align?: 'center' | 'left' | 'right'
    spacing?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
    color?: string
    label?: string
}

export interface ImageProps {
    src?: string
    alt?: string
    caption?: string
    resolution?: 'auto' | '256' | '512' | '1024' | '2048'
    width?: ResponsiveNumber
    height?: ResponsiveNumber
    // Posisi horizontal box gambar (persen width < 100). Default 'center'
    // untuk backward compat — blok lama selalu self-center.
    align?: 'left' | 'center' | 'right'
    opacity?: number
    borderWidth?: 'none' | 'thin' | 'medium' | 'thick'
    borderStyle?: 'solid' | 'dashed' | 'dotted'
    borderColor?: string
    borderRadius?: ResponsiveNumber
}

export interface AccordionItem {
    title: string
    content: string
}

export interface AccordionProps {
    items: AccordionItem[]
    style?: 'tabs' | 'bordered' | 'separated' | 'minimal'
    allowMultiple?: boolean
    defaultOpenFirst?: boolean
    iconStyle?: 'chevron' | 'plus'
    maxWidth?: 'full' | '5xl' | '4xl' | '3xl' | '2xl'
    paddingY?: 'none' | 'sm' | 'md' | 'lg'
}

export interface TabsTab {
    title: string
    content: string
}

export interface TabsProps {
    tabs: TabsTab[]
    variant?: 'default' | 'line'
    maxWidth?: 'full' | '5xl' | '4xl' | '3xl' | '2xl'
    paddingY?: 'none' | 'sm' | 'md' | 'lg'
}

export interface ListListItem {
    title: string
    description?: string
}

export interface ListProps {
    items: ListListItem[]
    listType?: 'bullet' | 'numbered' | 'check' | 'cross' | 'chevron'
    columns?: '1' | '2' | '3'
    titleColor?: string
    descriptionColor?: string
    maxWidth?: 'full' | '5xl' | '4xl' | '3xl' | '2xl'
    paddingY?: 'none' | 'sm' | 'md' | 'lg'
}

export interface GoogleMapsProps {
    address: string
    zoom?: string
    height?: 'sm' | 'md' | 'lg' | 'xl' | '2xl'
    maxWidth?: 'full' | '5xl' | '4xl' | '3xl' | '2xl'
    paddingY?: 'none' | 'sm' | 'md' | 'lg'
    rounded?: 'none' | 'sm' | 'md' | 'xl' | 'full'
}

export interface CarouselSlideItem {
    image: string
    alt?: string
    caption?: string
    link?: string
}

export interface CarouselBlockProps {
    variant?: 'single' | 'multiple'
    title?: string
    subtitle?: string
    /** Container max width per device ('auto' = preset default). */
    maxWidth?: ResponsiveSelectValue<'auto' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '4xl' | '6xl' | 'full'>
    aspectRatio?: 'auto' | '14/9' | '1/1' | '16/9' | '4/3' | '21/9'
    /** Slides per view per device ('auto' = preset default). */
    itemsPerView?: ResponsiveSelectValue<'auto' | '1' | '2' | '3' | '4'>
    loop?: 'yes' | 'no'
    /** Carousel alignment per device. */
    align?: ResponsiveSelectValue<'left' | 'center' | 'right'>
    /** Navigation arrows visibility per device. */
    showArrows?: ResponsiveSelectValue<'yes' | 'no'>
    items: CarouselSlideItem[]
}

export type CarouselProps = CarouselBlockProps

export interface VideoProps {
    source?: 'youtube' | 'vimeo' | 'html5'
    url?: string
    startTime?: number
    autoPlay?: boolean
    mute?: boolean
    loop?: boolean
    controls?: boolean
    aspectRatio?: '16/9' | '4/3' | '1/1' | '9/16' | '21/9'
    maxWidth?: 'full' | '6xl' | '5xl' | '4xl' | '3xl' | '2xl'
    rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
    shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
    paddingY?: 'none' | 'sm' | 'md' | 'lg'
}

export interface RichTextProps {
    /**
     * In the editor, Puck auto-transforms richtext field values into a
     * rendered React element before they reach `render`. Raw values may also
     * be HTML strings (legacy/default data) — both are handled.
     */
    content?: React.ReactNode
    align?: 'left' | 'center' | 'right' | 'justify'
    fontSize?: 'sm' | 'base' | 'lg' | 'xl'
    textColor?: string
    maxWidth?: 'full' | '6xl' | '5xl' | '4xl' | '3xl' | '2xl'
    paddingY?: 'none' | 'sm' | 'md' | 'lg'
}

export type PuckComponentProps = {
    Container: ContainerProps
    Columns: ColumnsProps
    Spacer: SpacerProps
    Heading: HeadingProps
    RichText: RichTextProps
    Button: ButtonProps
    ButtonBlock: ButtonProps
    Badge: BadgeProps
    Icon: IconProps
    Divider: DividerProps
    Accordion: AccordionProps
    Tabs: TabsProps
    List: ListProps
    GoogleMaps: GoogleMapsProps
    Carousel: CarouselBlockProps
    CarouselBlock: CarouselBlockProps
    Carousel1: CarouselBlockProps
    Carousel2: CarouselBlockProps
    Image: ImageProps
    Video: VideoProps
}
