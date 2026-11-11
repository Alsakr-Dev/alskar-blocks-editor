export interface ContainerProps {
    widthMode?: 'contained' | 'full-bleed'
    maxWidth?: 'full' | '7xl' | '6xl' | '4xl' | '2xl'
    display?: 'block' | 'flex' | 'grid'
    gridColumns?: number
    gridColumnsMobile?: '1' | '2' | 'same'
    flexDirection?: 'row' | 'column'
    flexDirectionMobile?: 'row' | 'column' | 'same'
    reverseOnMobile?: boolean
    visibility?: 'all' | 'hide-mobile' | 'hide-desktop'
    flexWrap?: 'wrap' | 'nowrap'
    justifyContent?: 'start' | 'center' | 'end' | 'between'
    alignItems?: 'start' | 'center' | 'end' | 'stretch'
    gap?: '0' | '2' | '4' | '6' | '8' | '12'
    background?: 'transparent' | 'muted' | 'white' | 'slate' | 'gradient-lime' | 'bordered' | 'dashed' | string
    backgroundColor?: string
    backgroundImage?: string
    backgroundOverlay?: 'none' | 'black-20' | 'black-40' | 'black-60' | 'black-80' | 'gradient-luxury'
    backgroundSize?: 'cover' | 'contain' | 'auto'
    backgroundPosition?: 'center' | 'top' | 'bottom'
    paddingY?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
    paddingX?: 'none' | 'sm' | 'md' | 'lg'
    borderRadius?: 'none' | 'sm' | 'md' | 'xl' | '2xl'
    shadow?: 'none' | 'sm' | 'md' | 'xl'
    contentAlign?: 'left' | 'center' | 'right'
}

export interface ColumnsProps {
    title?: string
    subtitle?: string
    headerAlign?: 'left' | 'center'
    columns: '1' | '2' | '3' | '4' | 'split-left-wide' | 'split-right-wide'
    gap: '0' | '4' | '6' | '8' | '12'
    verticalAlign: 'start' | 'center' | 'end' | 'stretch'
    paddingY: 'none' | 'sm' | 'md' | 'lg'
    maxWidth: '6xl' | '7xl' | '4xl' | 'full'
    background: 'transparent' | 'muted' | 'slate' | 'bordered'
}

export interface SpacerProps {
    size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'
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
}

export interface ButtonProps {
    label?: string
    href?: string
    targetBlank?: boolean
    align?: 'left' | 'center' | 'right' | 'full'
    variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
    size?: 'default' | 'sm' | 'lg' | 'xl'
    customColor?: string
    textColor?: string
    paddingY?: 'none' | 'sm' | 'md' | 'lg'
}

export type ButtonBlockProps = ButtonProps

export interface DividerProps {
    style?: 'solid' | 'dashed' | 'dotted' | 'gradient'
    thickness?: 'thin' | 'medium' | 'thick'
    width?: 'full' | 'wide' | 'medium' | 'narrow'
    align?: 'center' | 'left' | 'right'
    spacing?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
    color?: string
    label?: string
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
    maxWidth?: 'auto' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '4xl' | '6xl' | 'full'
    aspectRatio?: 'auto' | '14/9' | '1/1' | '16/9' | '4/3' | '21/9'
    itemsPerView?: 'auto' | '1' | '2' | '3' | '4'
    loop?: 'yes' | 'no'
    align?: 'left' | 'center' | 'right'
    showArrows?: 'yes' | 'no'
    items: CarouselSlideItem[]
}

export type CarouselProps = CarouselBlockProps

export type PuckComponentProps = {
    Container: ContainerProps
    Columns: ColumnsProps
    Spacer: SpacerProps
    Heading: HeadingProps
    Button: ButtonProps
    ButtonBlock: ButtonProps
    Divider: DividerProps
    Accordion: AccordionProps
    Tabs: TabsProps
    List: ListProps
    GoogleMaps: GoogleMapsProps
    Carousel: CarouselBlockProps
    CarouselBlock: CarouselBlockProps
    Carousel1: CarouselBlockProps
    Carousel2: CarouselBlockProps
}
