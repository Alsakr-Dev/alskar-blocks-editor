import * as _puckeditor_core from '@puckeditor/core';
import { Data, Config, ComponentConfig, CustomField } from '@puckeditor/core';
import * as React$1 from 'react';
import * as class_variance_authority_types from 'class-variance-authority/types';
import { VariantProps } from 'class-variance-authority';
import { Slider as Slider$1, Accordion as Accordion$2 } from 'radix-ui';
import useEmblaCarousel, { UseEmblaCarouselType } from 'embla-carousel-react';
import { LucideIcon } from 'lucide-react';

/**
 * Responsive value helpers (Elementor-style per-device values).
 *
 * A responsive prop is either a plain number (applies to all devices —
 * legacy/compact form) or an object keyed by device with cascade:
 * mobile inherits tablet, tablet inherits desktop.
 *
 * Breakpoints are kept in sync with the Tailwind config used by host apps:
 * mobile = base (<768px), tablet = md (768–1279px), desktop = xl (>=1280px).
 */
type ResponsiveDevice = 'desktop' | 'tablet' | 'mobile';
type ResponsiveNumber = number | Partial<Record<ResponsiveDevice, number>>;
/** Tailwind breakpoints mirrored by host apps (md / xl). */
declare const BREAKPOINTS: {
    readonly tablet: 768;
    readonly desktop: 1280;
};
interface ResolvedResponsiveNumber {
    desktop: number;
    tablet: number;
    mobile: number;
    /** Whether each device has its own explicit value in the stored data. */
    explicit: Record<ResponsiveDevice, boolean>;
}
declare function isResponsiveObject(value: ResponsiveNumber | undefined): value is Partial<Record<ResponsiveDevice, number>>;
/**
 * Resolve a responsive value into effective per-device numbers,
 * following the cascade mobile <- tablet <- desktop <- fallback.
 */
declare function readResponsiveNumber(value: ResponsiveNumber | undefined, fallback?: number): ResolvedResponsiveNumber;
/**
 * Set the value for one device. Legacy plain numbers are promoted to
 * `{ desktop: <number> }` so the other devices can diverge freely.
 * Collapses back to a plain number when only the desktop key remains.
 */
declare function setResponsiveDevice(value: ResponsiveNumber | undefined, device: ResponsiveDevice, num: number): ResponsiveNumber;
/** Remove the explicit value for one device so it inherits again. */
declare function resetResponsiveDevice(value: ResponsiveNumber | undefined, device: ResponsiveDevice): ResponsiveNumber | undefined;
type ResponsiveSelectValue<V extends string = string> = V | Partial<Record<ResponsiveDevice, V>>;
interface ResolvedResponsiveSelect<V extends string> {
    desktop: V;
    tablet: V;
    mobile: V;
    /** Whether each device has its own explicit value in the stored data. */
    explicit: Record<ResponsiveDevice, boolean>;
}
declare function isResponsiveSelectObject<V extends string>(value: ResponsiveSelectValue<V> | undefined): value is Partial<Record<ResponsiveDevice, V>>;
/**
 * Resolve a discrete responsive value into effective per-device values,
 * following the cascade mobile <- tablet <- desktop <- fallback.
 */
declare function readResponsiveSelect<V extends string>(value: ResponsiveSelectValue<V> | undefined, fallback: V): ResolvedResponsiveSelect<V>;
/**
 * Set the value for one device. Legacy plain strings are promoted to
 * `{ desktop: <value> }`. Unlike the numeric helpers the result is NOT
 * collapsed back to a plain string, so "customized on one device" stays
 * distinguishable from legacy data. Returns undefined when every device
 * was cleared.
 */
declare function setResponsiveSelectDevice<V extends string>(value: ResponsiveSelectValue<V> | undefined, device: ResponsiveDevice, val: V | ''): ResponsiveSelectValue<V> | undefined;
/** Clamp a numeric CSS value from user data before it reaches a style string. */
declare function clampCssNumber(num: unknown, min: number, max: number): number;
/** Literal Tailwind classes for per-device grid column counts (base/md/xl). */
declare function responsiveGridColsClass(cols: ResolvedResponsiveNumber): string;
/** Build a stable, XSS-safe CSS class fragment from an id or fallback data. */
declare function toInstanceClass(prefix: string, id: string | undefined, fallbackSeed: string): string;
/**
 * Build one scoped CSS block for several numeric properties
 * (base, tablet >=768px, desktop >=1280px). Values are formatted/clamped
 * by the caller, so the output cannot be injected with arbitrary CSS.
 */
interface ResponsiveCssDeclaration {
    property: string;
    values: ResolvedResponsiveNumber;
    /** Formats a single numeric value into a full CSS value (unit included). */
    format: (value: number) => string;
}
declare function buildResponsiveBlockCss(className: string, declarations: ResponsiveCssDeclaration[]): string;
/**
 * Build a media-query CSS string for a single numeric property
 * (mobile base, tablet >=768px, desktop >=1280px).
 */
declare function buildResponsivePropertyCss(className: string, property: string, values: ResolvedResponsiveNumber, opts: {
    min: number;
    max: number;
    unit?: string;
}): string;
/**
 * Like `buildResponsiveBlockCss`, but a value `<= 0` means "follow preset":
 * skipped on mobile, and reverted with `revert-layer` on larger tiers when
 * the preceding tier emitted an explicit override.
 */
interface ResponsiveOptionalCssDeclaration {
    property: string;
    values: ResolvedResponsiveNumber;
    min: number;
    max: number;
    unit?: string;
}
declare function buildResponsiveOptionalBlockCss(className: string, declarations: ResponsiveOptionalCssDeclaration[]): string;

/**
 * Shared typography style model (Elementor-style) — reusable across blocks.
 *
 * Every prop uses an empty string ('') as "default / inherit" so that unset
 * typography never overrides host or variant classes. All values map to
 * LITERAL Tailwind classes (see typographyClassNames) so the host's
 * `@source` scan picks them up from `dist/` — never build class strings
 * dynamically.
 */
interface TypographyStyle {
    /** '' = inherit. */
    fontFamily?: '' | 'sans' | 'serif' | 'mono';
    /** '' = inherit. Tailwind text size presets (sm..9xl). */
    fontSize?: '' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl' | '8xl' | '9xl';
    /** Per-device size overrides (quantized presets). Unset device inherits the next larger tier. */
    fontSizeDesktop?: FontSizeValue;
    fontSizeTablet?: FontSizeValue;
    fontSizeMobile?: FontSizeValue;
    /** '' = inherit. */
    fontWeight?: '' | 'thin' | 'extralight' | 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold' | 'black';
    /** 'none' = no transform. */
    textTransform?: '' | 'none' | 'uppercase' | 'lowercase' | 'capitalize';
    /** '' = normal. */
    fontStyle?: '' | 'normal' | 'italic';
    /** '' = none. */
    textDecoration?: '' | 'none' | 'underline' | 'overline' | 'line-through';
    /** '' = inherit. */
    letterSpacing?: '' | 'tighter' | 'tight' | 'normal' | 'wide' | 'wider' | 'widest';
    /** '' = inherit. */
    lineHeight?: '' | 'none' | 'tight' | 'snug' | 'normal' | 'relaxed' | 'loose';
}
/** Quantized font size preset (no empty/default value). */
type FontSizeValue = Exclude<NonNullable<TypographyStyle['fontSize']>, ''>;
declare const FONT_SIZE_CLASSES: Record<FontSizeValue, string>;
/**
 * Mobile-first literal font-size classes from per-device size overrides
 * (base = mobile, md: = tablet, xl: = desktop). Devices without an explicit
 * value inherit the next larger tier; when no per-device value is set the
 * single `fontSize` is used as-is.
 */
declare function typographyFontSizeClass(typo?: TypographyStyle | null): string;
/** True when the value carries no explicit setting at all. */
declare function isTypographyEmpty(typo?: TypographyStyle | null): boolean;
/**
 * Build literal Tailwind classes from a typography style. Only explicitly
 * set values produce classes, so unset typography never fights the base
 * styles (cn/tailwind-merge handles the rest).
 */
declare function typographyClassNames(typo?: TypographyStyle | null): string[];

interface ContainerProps {
    widthMode?: 'contained' | 'full-bleed';
    maxWidth?: 'full' | '7xl' | '6xl' | '4xl' | '2xl';
    display?: 'block' | 'flex' | 'grid';
    /** Columns per device (1–12). Plain number = all devices. */
    gridColumns?: ResponsiveNumber;
    gridJustifyItems?: 'start' | 'center' | 'end' | 'stretch';
    flexDirection?: 'row' | 'column';
    flexDirectionMobile?: 'row' | 'column' | 'same';
    reverseOnMobile?: boolean;
    visibility?: 'all' | 'hide-mobile' | 'hide-desktop';
    flexWrap?: 'wrap' | 'nowrap';
    justifyContent?: 'start' | 'center' | 'end' | 'between';
    alignItems?: 'start' | 'center' | 'end' | 'stretch';
    gap?: '0' | '2' | '4' | '6' | '8' | '12';
    gapPx?: ResponsiveNumber;
    background?: 'transparent' | 'muted' | 'white' | 'slate' | 'gradient-lime' | 'bordered' | 'dashed' | string;
    backgroundColor?: string;
    backgroundImage?: string;
    backgroundOverlay?: 'none' | 'black-20' | 'black-40' | 'black-60' | 'black-80' | 'gradient-luxury';
    backgroundSize?: 'cover' | 'contain' | 'auto';
    backgroundPosition?: 'center' | 'top' | 'bottom';
    gradientFrom?: string;
    gradientTo?: string;
    gradientAngle?: number;
    paddingY?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
    paddingX?: 'none' | 'sm' | 'md' | 'lg';
    paddingMode?: 'preset' | 'custom';
    paddingLinked?: boolean;
    paddingTop?: ResponsiveNumber;
    paddingRight?: ResponsiveNumber;
    paddingBottom?: ResponsiveNumber;
    paddingLeft?: ResponsiveNumber;
    marginLinked?: boolean;
    marginTop?: ResponsiveNumber;
    marginRight?: ResponsiveNumber;
    marginBottom?: ResponsiveNumber;
    marginLeft?: ResponsiveNumber;
    minHeightMode?: 'none' | 'px' | 'vh';
    minHeight?: ResponsiveNumber;
    contentPosition?: 'top' | 'middle' | 'bottom';
    borderWidthPx?: ResponsiveNumber;
    borderStyle?: 'solid' | 'double' | 'dashed' | 'dotted';
    borderColor?: string;
    borderRadius?: 'none' | 'sm' | 'md' | 'xl' | '2xl';
    borderRadiusPx?: ResponsiveNumber;
    overflow?: 'visible' | 'hidden';
    zIndex?: number;
    contentWidth?: ResponsiveNumber;
    shadow?: 'none' | 'sm' | 'md' | 'xl';
    contentAlign?: 'left' | 'center' | 'right';
}
interface ColumnsProps {
    title?: string;
    subtitle?: string;
    headerAlign?: 'left' | 'center';
    columns: '1' | '2' | '3' | '4' | 'split-left-wide' | 'split-right-wide';
    /**
     * Column count per device (0–4). Plain number = all devices.
     * Any device with a value > 0 overrides the `columns` preset on that
     * device (split presets lose their wide-column spans when overridden).
     */
    gridColumns?: ResponsiveNumber;
    /**
     * Custom gap per device in px (0–64). Plain number = all devices.
     * Unset = legacy `gap` preset (or Medium when no legacy value).
     */
    gapPx?: ResponsiveNumber;
    /** @deprecated Legacy preset kept only for old data; superseded by gapPx. */
    gap?: '0' | '4' | '6' | '8' | '12';
    verticalAlign: 'start' | 'center' | 'end' | 'stretch';
    /** 'preset' keeps the legacy paddingY select; 'custom' uses per-side responsive values. */
    paddingMode?: 'preset' | 'custom';
    paddingY: 'none' | 'sm' | 'md' | 'lg';
    paddingLinked?: boolean;
    /** Padding per device in px (8–200). Plain number = all devices. */
    paddingTop?: ResponsiveNumber;
    paddingRight?: ResponsiveNumber;
    paddingBottom?: ResponsiveNumber;
    paddingLeft?: ResponsiveNumber;
    marginLinked?: boolean;
    /** Margin per device in px (0–200). Plain number = all devices. */
    marginTop?: ResponsiveNumber;
    marginRight?: ResponsiveNumber;
    marginBottom?: ResponsiveNumber;
    marginLeft?: ResponsiveNumber;
    /**
     * Content width per device in px (0–1600). Plain number = all devices.
     * Any device with a value > 0 overrides the `maxWidth` preset on that device.
     */
    contentWidth?: ResponsiveNumber;
    maxWidth: '6xl' | '7xl' | '4xl' | 'full';
    background: 'transparent' | 'muted' | 'slate' | 'bordered';
}
interface SpacerProps {
    /** Height per device in pixels (8–512). Plain number = all devices. */
    heightPx?: ResponsiveNumber;
    divider?: 'none' | 'solid' | 'dashed' | 'gradient';
    dividerWidth?: 'content' | 'full' | 'compact';
}
interface HeadingProps {
    text?: string;
    level?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
    color?: string;
    align?: 'left' | 'center' | 'right';
    style?: 'default' | 'gradient-lime' | 'outline' | 'muted';
    accentBar?: 'none' | 'gradient' | 'solid';
    maxWidth?: 'full' | '5xl' | '4xl' | '3xl' | '2xl';
    paddingY?: 'none' | 'sm' | 'md' | 'lg';
    /**
     * Elementor-style typography overrides in one object (family, size incl.
     * per-device, weight, transform, style, decoration, spacing, line height).
     */
    typography?: TypographyStyle;
    /** Size Behaviour: fixed per-device classes or fluid clamp() scaling. */
    fluidSize?: boolean;
    /** @deprecated use typography.fontSize / fontSizeDesktop etc. */
    textSize?: 'default' | 'text-xl' | 'text-2xl' | 'text-3xl' | 'text-4xl' | 'text-5xl' | 'text-6xl' | 'text-7xl' | 'text-8xl' | 'text-9xl';
    /** @deprecated use typography.fontSizeDesktop */
    textSizeDesktop?: 'default' | 'text-xl' | 'text-2xl' | 'text-3xl' | 'text-4xl' | 'text-5xl' | 'text-6xl' | 'text-7xl' | 'text-8xl' | 'text-9xl';
    /** @deprecated use typography.fontSizeTablet */
    textSizeTablet?: 'default' | 'text-xl' | 'text-2xl' | 'text-3xl' | 'text-4xl' | 'text-5xl' | 'text-6xl' | 'text-7xl' | 'text-8xl' | 'text-9xl';
    /** @deprecated use typography.fontSizeMobile */
    textSizeMobile?: 'default' | 'text-xl' | 'text-2xl' | 'text-3xl' | 'text-4xl' | 'text-5xl' | 'text-6xl' | 'text-7xl' | 'text-8xl' | 'text-9xl';
    /** @deprecated use typography.fontWeight */
    fontWeight?: '' | 'font-thin' | 'font-extralight' | 'font-light' | 'font-normal' | 'font-medium' | 'font-semibold' | 'font-bold' | 'font-extrabold' | 'font-black';
    /** @deprecated use typography.textTransform */
    textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
    /** @deprecated use typography.fontStyle */
    fontStyle?: 'normal' | 'italic';
    /** @deprecated use typography.textDecoration */
    textDecoration?: 'none' | 'underline' | 'overline' | 'line-through';
    /** @deprecated use typography.letterSpacing */
    letterSpacing?: '' | 'tracking-tighter' | 'tracking-tight' | 'tracking-normal' | 'tracking-wide' | 'tracking-wider' | 'tracking-widest';
    wordSpacing?: number;
    textStrokeWidth?: number;
    textStrokeColor?: string;
}
interface ButtonProps$1 {
    label?: string;
    href?: string;
    targetBlank?: boolean;
    align?: 'left' | 'center' | 'right' | 'full';
    variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
    size?: ResponsiveSelectValue<'default' | 'sm' | 'lg' | 'xl'>;
    customColor?: string;
    textColor?: string;
    paddingY?: 'none' | 'sm' | 'md' | 'lg';
    /** Elementor-style typography overrides for the label (single object). */
    typography?: TypographyStyle;
    /** 'none' = no border. */
    borderStyle?: 'none' | 'solid' | 'dashed' | 'dotted' | 'double';
    borderWidthPx?: ResponsiveNumber;
    borderColor?: string;
    borderRadiusPx?: ResponsiveNumber;
    /** Button inner horizontal padding; 0 = follow size preset. */
    paddingXPx?: ResponsiveNumber;
    /** Button inner vertical padding; 0 = follow size preset. */
    paddingYPx?: ResponsiveNumber;
}
type ButtonBlockProps = ButtonProps$1;
interface BadgeProps {
    /** Text shown inside the badge. */
    label?: string;
    /** Optional URL — when set the badge renders as a link. */
    href?: string;
    targetBlank?: boolean;
    /** Color preset using host tokens; 'custom' uses the color fields. */
    variant?: 'default' | 'secondary' | 'muted' | 'outline' | 'destructive' | 'custom';
    customColor?: string;
    textColor?: string;
    size?: ResponsiveSelectValue<'sm' | 'default' | 'lg'>;
    /** Small indicator dot rendered before the text. */
    dot?: 'none' | 'solid' | 'pulse';
    /** Elementor-style typography overrides for the badge text. */
    typography?: TypographyStyle;
    /** 'none' = no border. */
    borderStyle?: 'none' | 'solid' | 'dashed' | 'dotted' | 'double';
    borderWidthPx?: ResponsiveNumber;
    borderColor?: string;
    /** Corner radius in px; 0 = pill (fully rounded). */
    borderRadiusPx?: ResponsiveNumber;
    /** Badge inner horizontal padding; 0 = follow size preset. */
    paddingXPx?: ResponsiveNumber;
    /** Badge inner vertical padding; 0 = follow size preset. */
    paddingYPx?: ResponsiveNumber;
    align?: 'left' | 'center' | 'right';
    paddingY?: 'none' | 'sm' | 'md' | 'lg';
}
interface IconProps {
    /** Lucide icon name from the picker catalog (e.g. 'Sparkles'). */
    icon?: string;
    href?: string;
    targetBlank?: 'same' | 'blank';
    iconColor?: string;
    sizePx?: ResponsiveNumber;
    strokeWidth?: number;
    backgroundColor?: string;
    paddingPx?: ResponsiveNumber;
    borderRadiusPx?: ResponsiveNumber;
    shadow?: 'none' | 'sm' | 'md' | 'lg';
    align?: 'left' | 'center' | 'right';
    maxWidth?: 'full' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl';
    paddingY?: 'none' | 'sm' | 'md' | 'lg';
}
type DividerStyle = 'solid' | 'double' | 'dotted' | 'dashed' | 'curly' | 'curved' | 'slashes' | 'squared' | 'wavy' | 'zigzag' | 'multiple' | 'arrows' | 'pluses' | 'rhombus' | 'parallelogram' | 'rectangles' | 'tribal';
interface DividerProps {
    style?: DividerStyle;
    thickness?: 'thin' | 'medium' | 'thick';
    width?: 'full' | 'wide' | 'medium' | 'narrow';
    align?: 'center' | 'left' | 'right';
    spacing?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
    color?: string;
    label?: string;
}
interface ImageProps {
    src?: string;
    alt?: string;
    caption?: string;
    resolution?: 'auto' | '256' | '512' | '1024' | '2048';
    width?: ResponsiveNumber;
    height?: ResponsiveNumber;
    align?: 'left' | 'center' | 'right';
    opacity?: number;
    borderWidth?: 'none' | 'thin' | 'medium' | 'thick';
    borderStyle?: 'solid' | 'dashed' | 'dotted';
    borderColor?: string;
    borderRadius?: ResponsiveNumber;
}
interface AccordionItem$1 {
    title: string;
    content: string;
}
interface AccordionProps {
    items: AccordionItem$1[];
    style?: 'tabs' | 'bordered' | 'separated' | 'minimal';
    allowMultiple?: boolean;
    defaultOpenFirst?: boolean;
    iconStyle?: 'chevron' | 'plus';
    maxWidth?: 'full' | '5xl' | '4xl' | '3xl' | '2xl';
    paddingY?: 'none' | 'sm' | 'md' | 'lg';
}
interface TabsTab {
    title: string;
    content: string;
}
interface TabsProps {
    tabs: TabsTab[];
    variant?: 'default' | 'line';
    maxWidth?: 'full' | '5xl' | '4xl' | '3xl' | '2xl';
    paddingY?: 'none' | 'sm' | 'md' | 'lg';
}
interface ListListItem {
    title: string;
    description?: string;
}
interface ListProps {
    items: ListListItem[];
    listType?: 'bullet' | 'numbered' | 'check' | 'cross' | 'chevron';
    columns?: '1' | '2' | '3';
    titleColor?: string;
    descriptionColor?: string;
    maxWidth?: 'full' | '5xl' | '4xl' | '3xl' | '2xl';
    paddingY?: 'none' | 'sm' | 'md' | 'lg';
}
interface GoogleMapsProps {
    address: string;
    zoom?: string;
    height?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
    maxWidth?: 'full' | '5xl' | '4xl' | '3xl' | '2xl';
    paddingY?: 'none' | 'sm' | 'md' | 'lg';
    rounded?: 'none' | 'sm' | 'md' | 'xl' | 'full';
}
interface CarouselSlideItem {
    image: string;
    alt?: string;
    caption?: string;
    link?: string;
}
interface CarouselBlockProps {
    variant?: 'single' | 'multiple';
    title?: string;
    subtitle?: string;
    /** Container max width per device ('auto' = preset default). */
    maxWidth?: ResponsiveSelectValue<'auto' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '4xl' | '6xl' | 'full'>;
    aspectRatio?: 'auto' | '14/9' | '1/1' | '16/9' | '4/3' | '21/9';
    /** Slides per view per device ('auto' = preset default). */
    itemsPerView?: ResponsiveSelectValue<'auto' | '1' | '2' | '3' | '4'>;
    loop?: 'yes' | 'no';
    /** Carousel alignment per device. */
    align?: ResponsiveSelectValue<'left' | 'center' | 'right'>;
    /** Navigation arrows visibility per device. */
    showArrows?: ResponsiveSelectValue<'yes' | 'no'>;
    items: CarouselSlideItem[];
}
type CarouselProps$1 = CarouselBlockProps;
interface VideoProps {
    source?: 'youtube' | 'vimeo' | 'html5';
    url?: string;
    startTime?: number;
    autoPlay?: boolean;
    mute?: boolean;
    loop?: boolean;
    controls?: boolean;
    aspectRatio?: '16/9' | '4/3' | '1/1' | '9/16' | '21/9';
    maxWidth?: 'full' | '6xl' | '5xl' | '4xl' | '3xl' | '2xl';
    rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
    shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
    paddingY?: 'none' | 'sm' | 'md' | 'lg';
}
interface RichTextProps {
    /**
     * In the editor, Puck auto-transforms richtext field values into a
     * rendered React element before they reach `render`. Raw values may also
     * be HTML strings (legacy/default data) — both are handled.
     */
    content?: React.ReactNode;
    align?: 'left' | 'center' | 'right' | 'justify';
    fontSize?: 'sm' | 'base' | 'lg' | 'xl';
    textColor?: string;
    maxWidth?: 'full' | '6xl' | '5xl' | '4xl' | '3xl' | '2xl';
    paddingY?: 'none' | 'sm' | 'md' | 'lg';
}
type PuckComponentProps = {
    Container: ContainerProps;
    Columns: ColumnsProps;
    Spacer: SpacerProps;
    Heading: HeadingProps;
    RichText: RichTextProps;
    Button: ButtonProps$1;
    ButtonBlock: ButtonProps$1;
    Badge: BadgeProps;
    Icon: IconProps;
    Divider: DividerProps;
    Accordion: AccordionProps;
    Tabs: TabsProps;
    List: ListProps;
    GoogleMaps: GoogleMapsProps;
    Carousel: CarouselBlockProps;
    CarouselBlock: CarouselBlockProps;
    Carousel1: CarouselBlockProps;
    Carousel2: CarouselBlockProps;
    Image: ImageProps;
    Video: VideoProps;
};

declare const initialPuckData: Data;

declare const puckConfig: Config<PuckComponentProps>;

declare const Spacer: ComponentConfig<SpacerProps>;

declare const Columns: ComponentConfig<ColumnsProps>;

declare const Container: ComponentConfig<ContainerProps>;

declare const Heading: ComponentConfig<HeadingProps>;

declare const RichText: ComponentConfig<RichTextProps>;
declare const Text: {
    render: _puckeditor_core.PuckComponent<RichTextProps>;
    label?: string;
    defaultProps?: RichTextProps | undefined;
    fields?: _puckeditor_core.Fields<RichTextProps, {}> | undefined;
    renderFields?: ((props: {
        fields: Partial<Record<keyof RichTextProps, React$1.ReactNode>>;
    }) => React$1.ReactElement) | undefined;
    permissions?: Partial<_puckeditor_core.Permissions>;
    inline?: boolean;
    resolveFields?: ((data: Omit<_puckeditor_core.ComponentData<RichTextProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type">, params: {
        changed: Partial<Record<keyof RichTextProps, boolean> & {
            id: string;
        }>;
        fields: _puckeditor_core.Fields<RichTextProps, {}>;
        lastFields: _puckeditor_core.Fields<RichTextProps, {}>;
        lastData: Omit<_puckeditor_core.ComponentData<RichTextProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type"> | null;
        metadata: _puckeditor_core.ComponentMetadata;
        appState: _puckeditor_core.AppState;
        parent: _puckeditor_core.ComponentData | null;
    }) => _puckeditor_core.Fields<RichTextProps, {}> | Promise<_puckeditor_core.Fields<RichTextProps, {}>>) | undefined;
    resolveData?: ((data: Omit<_puckeditor_core.ComponentData<RichTextProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type">, params: {
        changed: Partial<Record<keyof RichTextProps, boolean> & {
            id: string;
        }>;
        lastData: Omit<_puckeditor_core.ComponentData<RichTextProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type"> | null;
        metadata: _puckeditor_core.ComponentMetadata;
        trigger: _puckeditor_core.ResolveDataTrigger;
        parent: _puckeditor_core.ComponentData | null;
        root: _puckeditor_core.RootData;
    }) => (Omit<Omit<_puckeditor_core.ComponentData<RichTextProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type">, "props"> & {
        props?: Partial<RichTextProps> | undefined;
    }) | Promise<Omit<Omit<_puckeditor_core.ComponentData<RichTextProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type">, "props"> & {
        props?: Partial<RichTextProps> | undefined;
    }>) | undefined;
    resolvePermissions?: ((data: Omit<_puckeditor_core.ComponentData<RichTextProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type">, params: {
        changed: Partial<Record<keyof RichTextProps, boolean> & {
            id: string;
        }>;
        lastPermissions: Partial<_puckeditor_core.Permissions>;
        permissions: Partial<_puckeditor_core.Permissions>;
        appState: _puckeditor_core.AppState;
        lastData: Omit<_puckeditor_core.ComponentData<RichTextProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type"> | null;
        parent: _puckeditor_core.ComponentData | null;
    }) => Promise<Partial<_puckeditor_core.Permissions>> | Partial<_puckeditor_core.Permissions>) | undefined;
    metadata?: _puckeditor_core.ComponentMetadata;
} & _puckeditor_core.ComponentConfigExtensions;

declare const Image: ComponentConfig<ImageProps>;

declare const Video: ComponentConfig<VideoProps>;

declare const Button$1: ComponentConfig<ButtonProps$1>;
declare const ButtonBlock: {
    render: _puckeditor_core.PuckComponent<ButtonProps$1>;
    label?: string;
    defaultProps?: ButtonProps$1 | undefined;
    fields?: _puckeditor_core.Fields<ButtonProps$1, {}> | undefined;
    renderFields?: ((props: {
        fields: Partial<Record<keyof ButtonProps$1, React$1.ReactNode>>;
    }) => React$1.ReactElement) | undefined;
    permissions?: Partial<_puckeditor_core.Permissions>;
    inline?: boolean;
    resolveFields?: ((data: Omit<_puckeditor_core.ComponentData<ButtonProps$1, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type">, params: {
        changed: Partial<Record<keyof ButtonProps$1, boolean> & {
            id: string;
        }>;
        fields: _puckeditor_core.Fields<ButtonProps$1, {}>;
        lastFields: _puckeditor_core.Fields<ButtonProps$1, {}>;
        lastData: Omit<_puckeditor_core.ComponentData<ButtonProps$1, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type"> | null;
        metadata: _puckeditor_core.ComponentMetadata;
        appState: _puckeditor_core.AppState;
        parent: _puckeditor_core.ComponentData | null;
    }) => _puckeditor_core.Fields<ButtonProps$1, {}> | Promise<_puckeditor_core.Fields<ButtonProps$1, {}>>) | undefined;
    resolveData?: ((data: Omit<_puckeditor_core.ComponentData<ButtonProps$1, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type">, params: {
        changed: Partial<Record<keyof ButtonProps$1, boolean> & {
            id: string;
        }>;
        lastData: Omit<_puckeditor_core.ComponentData<ButtonProps$1, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type"> | null;
        metadata: _puckeditor_core.ComponentMetadata;
        trigger: _puckeditor_core.ResolveDataTrigger;
        parent: _puckeditor_core.ComponentData | null;
        root: _puckeditor_core.RootData;
    }) => (Omit<Omit<_puckeditor_core.ComponentData<ButtonProps$1, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type">, "props"> & {
        props?: Partial<ButtonProps$1> | undefined;
    }) | Promise<Omit<Omit<_puckeditor_core.ComponentData<ButtonProps$1, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type">, "props"> & {
        props?: Partial<ButtonProps$1> | undefined;
    }>) | undefined;
    resolvePermissions?: ((data: Omit<_puckeditor_core.ComponentData<ButtonProps$1, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type">, params: {
        changed: Partial<Record<keyof ButtonProps$1, boolean> & {
            id: string;
        }>;
        lastPermissions: Partial<_puckeditor_core.Permissions>;
        permissions: Partial<_puckeditor_core.Permissions>;
        appState: _puckeditor_core.AppState;
        lastData: Omit<_puckeditor_core.ComponentData<ButtonProps$1, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type"> | null;
        parent: _puckeditor_core.ComponentData | null;
    }) => Promise<Partial<_puckeditor_core.Permissions>> | Partial<_puckeditor_core.Permissions>) | undefined;
    metadata?: _puckeditor_core.ComponentMetadata;
} & _puckeditor_core.ComponentConfigExtensions;

declare const Badge: ComponentConfig<BadgeProps>;

declare const Icon: ComponentConfig<IconProps>;

declare const Divider: ComponentConfig<DividerProps>;

declare const GoogleMaps: ComponentConfig<GoogleMapsProps>;

declare const Accordion$1: ComponentConfig<AccordionProps>;

declare const List: ComponentConfig<ListProps>;

declare const Tabs: ComponentConfig<TabsProps>;

declare const Carousel$1: ComponentConfig<CarouselBlockProps>;
declare const CarouselBlock: {
    render: _puckeditor_core.PuckComponent<CarouselBlockProps>;
    label?: string;
    defaultProps?: CarouselBlockProps | undefined;
    fields?: _puckeditor_core.Fields<CarouselBlockProps, {}> | undefined;
    renderFields?: ((props: {
        fields: Partial<Record<keyof CarouselBlockProps, React$1.ReactNode>>;
    }) => React$1.ReactElement) | undefined;
    permissions?: Partial<_puckeditor_core.Permissions>;
    inline?: boolean;
    resolveFields?: ((data: Omit<_puckeditor_core.ComponentData<CarouselBlockProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type">, params: {
        changed: Partial<Record<keyof CarouselBlockProps, boolean> & {
            id: string;
        }>;
        fields: _puckeditor_core.Fields<CarouselBlockProps, {}>;
        lastFields: _puckeditor_core.Fields<CarouselBlockProps, {}>;
        lastData: Omit<_puckeditor_core.ComponentData<CarouselBlockProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type"> | null;
        metadata: _puckeditor_core.ComponentMetadata;
        appState: _puckeditor_core.AppState;
        parent: _puckeditor_core.ComponentData | null;
    }) => _puckeditor_core.Fields<CarouselBlockProps, {}> | Promise<_puckeditor_core.Fields<CarouselBlockProps, {}>>) | undefined;
    resolveData?: ((data: Omit<_puckeditor_core.ComponentData<CarouselBlockProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type">, params: {
        changed: Partial<Record<keyof CarouselBlockProps, boolean> & {
            id: string;
        }>;
        lastData: Omit<_puckeditor_core.ComponentData<CarouselBlockProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type"> | null;
        metadata: _puckeditor_core.ComponentMetadata;
        trigger: _puckeditor_core.ResolveDataTrigger;
        parent: _puckeditor_core.ComponentData | null;
        root: _puckeditor_core.RootData;
    }) => (Omit<Omit<_puckeditor_core.ComponentData<CarouselBlockProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type">, "props"> & {
        props?: Partial<CarouselBlockProps> | undefined;
    }) | Promise<Omit<Omit<_puckeditor_core.ComponentData<CarouselBlockProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type">, "props"> & {
        props?: Partial<CarouselBlockProps> | undefined;
    }>) | undefined;
    resolvePermissions?: ((data: Omit<_puckeditor_core.ComponentData<CarouselBlockProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type">, params: {
        changed: Partial<Record<keyof CarouselBlockProps, boolean> & {
            id: string;
        }>;
        lastPermissions: Partial<_puckeditor_core.Permissions>;
        permissions: Partial<_puckeditor_core.Permissions>;
        appState: _puckeditor_core.AppState;
        lastData: Omit<_puckeditor_core.ComponentData<CarouselBlockProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type"> | null;
        parent: _puckeditor_core.ComponentData | null;
    }) => Promise<Partial<_puckeditor_core.Permissions>> | Partial<_puckeditor_core.Permissions>) | undefined;
    metadata?: _puckeditor_core.ComponentMetadata;
} & _puckeditor_core.ComponentConfigExtensions;
declare const Carousel1: {
    render: _puckeditor_core.PuckComponent<CarouselBlockProps>;
    label?: string;
    defaultProps?: CarouselBlockProps | undefined;
    fields?: _puckeditor_core.Fields<CarouselBlockProps, {}> | undefined;
    renderFields?: ((props: {
        fields: Partial<Record<keyof CarouselBlockProps, React$1.ReactNode>>;
    }) => React$1.ReactElement) | undefined;
    permissions?: Partial<_puckeditor_core.Permissions>;
    inline?: boolean;
    resolveFields?: ((data: Omit<_puckeditor_core.ComponentData<CarouselBlockProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type">, params: {
        changed: Partial<Record<keyof CarouselBlockProps, boolean> & {
            id: string;
        }>;
        fields: _puckeditor_core.Fields<CarouselBlockProps, {}>;
        lastFields: _puckeditor_core.Fields<CarouselBlockProps, {}>;
        lastData: Omit<_puckeditor_core.ComponentData<CarouselBlockProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type"> | null;
        metadata: _puckeditor_core.ComponentMetadata;
        appState: _puckeditor_core.AppState;
        parent: _puckeditor_core.ComponentData | null;
    }) => _puckeditor_core.Fields<CarouselBlockProps, {}> | Promise<_puckeditor_core.Fields<CarouselBlockProps, {}>>) | undefined;
    resolveData?: ((data: Omit<_puckeditor_core.ComponentData<CarouselBlockProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type">, params: {
        changed: Partial<Record<keyof CarouselBlockProps, boolean> & {
            id: string;
        }>;
        lastData: Omit<_puckeditor_core.ComponentData<CarouselBlockProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type"> | null;
        metadata: _puckeditor_core.ComponentMetadata;
        trigger: _puckeditor_core.ResolveDataTrigger;
        parent: _puckeditor_core.ComponentData | null;
        root: _puckeditor_core.RootData;
    }) => (Omit<Omit<_puckeditor_core.ComponentData<CarouselBlockProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type">, "props"> & {
        props?: Partial<CarouselBlockProps> | undefined;
    }) | Promise<Omit<Omit<_puckeditor_core.ComponentData<CarouselBlockProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type">, "props"> & {
        props?: Partial<CarouselBlockProps> | undefined;
    }>) | undefined;
    resolvePermissions?: ((data: Omit<_puckeditor_core.ComponentData<CarouselBlockProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type">, params: {
        changed: Partial<Record<keyof CarouselBlockProps, boolean> & {
            id: string;
        }>;
        lastPermissions: Partial<_puckeditor_core.Permissions>;
        permissions: Partial<_puckeditor_core.Permissions>;
        appState: _puckeditor_core.AppState;
        lastData: Omit<_puckeditor_core.ComponentData<CarouselBlockProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type"> | null;
        parent: _puckeditor_core.ComponentData | null;
    }) => Promise<Partial<_puckeditor_core.Permissions>> | Partial<_puckeditor_core.Permissions>) | undefined;
    metadata?: _puckeditor_core.ComponentMetadata;
} & _puckeditor_core.ComponentConfigExtensions;
declare const Carousel2: {
    render: _puckeditor_core.PuckComponent<CarouselBlockProps>;
    label?: string;
    defaultProps?: CarouselBlockProps | undefined;
    fields?: _puckeditor_core.Fields<CarouselBlockProps, {}> | undefined;
    renderFields?: ((props: {
        fields: Partial<Record<keyof CarouselBlockProps, React$1.ReactNode>>;
    }) => React$1.ReactElement) | undefined;
    permissions?: Partial<_puckeditor_core.Permissions>;
    inline?: boolean;
    resolveFields?: ((data: Omit<_puckeditor_core.ComponentData<CarouselBlockProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type">, params: {
        changed: Partial<Record<keyof CarouselBlockProps, boolean> & {
            id: string;
        }>;
        fields: _puckeditor_core.Fields<CarouselBlockProps, {}>;
        lastFields: _puckeditor_core.Fields<CarouselBlockProps, {}>;
        lastData: Omit<_puckeditor_core.ComponentData<CarouselBlockProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type"> | null;
        metadata: _puckeditor_core.ComponentMetadata;
        appState: _puckeditor_core.AppState;
        parent: _puckeditor_core.ComponentData | null;
    }) => _puckeditor_core.Fields<CarouselBlockProps, {}> | Promise<_puckeditor_core.Fields<CarouselBlockProps, {}>>) | undefined;
    resolveData?: ((data: Omit<_puckeditor_core.ComponentData<CarouselBlockProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type">, params: {
        changed: Partial<Record<keyof CarouselBlockProps, boolean> & {
            id: string;
        }>;
        lastData: Omit<_puckeditor_core.ComponentData<CarouselBlockProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type"> | null;
        metadata: _puckeditor_core.ComponentMetadata;
        trigger: _puckeditor_core.ResolveDataTrigger;
        parent: _puckeditor_core.ComponentData | null;
        root: _puckeditor_core.RootData;
    }) => (Omit<Omit<_puckeditor_core.ComponentData<CarouselBlockProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type">, "props"> & {
        props?: Partial<CarouselBlockProps> | undefined;
    }) | Promise<Omit<Omit<_puckeditor_core.ComponentData<CarouselBlockProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type">, "props"> & {
        props?: Partial<CarouselBlockProps> | undefined;
    }>) | undefined;
    resolvePermissions?: ((data: Omit<_puckeditor_core.ComponentData<CarouselBlockProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type">, params: {
        changed: Partial<Record<keyof CarouselBlockProps, boolean> & {
            id: string;
        }>;
        lastPermissions: Partial<_puckeditor_core.Permissions>;
        permissions: Partial<_puckeditor_core.Permissions>;
        appState: _puckeditor_core.AppState;
        lastData: Omit<_puckeditor_core.ComponentData<CarouselBlockProps, string, Record<string, _puckeditor_core.DefaultComponentProps>>, "type"> | null;
        parent: _puckeditor_core.ComponentData | null;
    }) => Promise<Partial<_puckeditor_core.Permissions>> | Partial<_puckeditor_core.Permissions>) | undefined;
    metadata?: _puckeditor_core.ComponentMetadata;
} & _puckeditor_core.ComponentConfigExtensions;

declare const buttonVariants: (props?: ({
    variant?: "link" | "default" | "outline" | "destructive" | "secondary" | "ghost" | null | undefined;
    size?: "sm" | "lg" | "xl" | "default" | "icon" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface ButtonProps extends React$1.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
    asChild?: boolean;
}
declare const Button: React$1.ForwardRefExoticComponent<ButtonProps & React$1.RefAttributes<HTMLButtonElement>>;

declare function Slider({ className, ...props }: React$1.ComponentProps<typeof Slider$1.Root>): React$1.JSX.Element;

type CarouselApi = UseEmblaCarouselType[1];
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>;
type CarouselOptions = UseCarouselParameters[0];
type CarouselPlugin = UseCarouselParameters[1];
type CarouselProps = {
    opts?: CarouselOptions;
    plugins?: CarouselPlugin;
    orientation?: 'horizontal' | 'vertical';
    setApi?: (api: CarouselApi) => void;
};
declare function Carousel({ orientation, opts, setApi, plugins, className, children, ...props }: React$1.ComponentProps<'div'> & CarouselProps): React$1.JSX.Element;
declare function CarouselContent({ className, ...props }: React$1.ComponentProps<'div'>): React$1.JSX.Element;
declare function CarouselItem({ className, ...props }: React$1.ComponentProps<'div'>): React$1.JSX.Element;
declare function CarouselPrevious({ className, variant, size, ...props }: React$1.ComponentProps<typeof Button>): React$1.JSX.Element;
declare function CarouselNext({ className, variant, size, ...props }: React$1.ComponentProps<typeof Button>): React$1.JSX.Element;

declare function Accordion({ ...props }: React$1.ComponentProps<typeof Accordion$2.Root>): React$1.JSX.Element;
declare function AccordionItem({ className, ...props }: React$1.ComponentProps<typeof Accordion$2.Item>): React$1.JSX.Element;
declare function AccordionTrigger({ className, children, ...props }: React$1.ComponentProps<typeof Accordion$2.Trigger>): React$1.JSX.Element;
declare function AccordionContent({ className, children, ...props }: React$1.ComponentProps<typeof Accordion$2.Content>): React$1.JSX.Element;

interface ColorPickerFieldOptions {
    label?: string;
    description?: string;
    defaultColor?: string;
    presets?: {
        label: string;
        value: string;
    }[];
}
declare const DEFAULT_PRESETS: {
    label: string;
    value: string;
}[];
declare const TEXT_COLOR_PRESETS: {
    label: string;
    value: string;
}[];
declare function createColorPickerField(options?: ColorPickerFieldOptions): CustomField<any>;

interface ImageUploadFieldOptions {
    label?: string;
    folder?: string;
    description?: string;
    placeholder?: string;
}
declare function createImageUploadField(options?: ImageUploadFieldOptions): CustomField<any>;

interface ParsedMapsLocation {
    kind: 'coords' | 'query' | 'unparsed';
    lat?: string;
    lng?: string;
    query?: string;
    label: string;
}
declare function parseMapsLocation(input: string): ParsedMapsLocation;
declare const mapEmbedQuery: (loc: ParsedMapsLocation) => string;
declare function createMapsLocationField(options?: {
    label?: string;
    description?: string;
}): CustomField<any>;

interface SliderFieldOptions {
    label?: string;
    min?: number;
    max?: number;
    step?: number;
    /** Unit suffix shown next to the input, e.g. "px", "%". */
    unit?: string;
    description?: string;
}
/**
 * Slider + numeric input custom field for numeric props
 * (width, height, opacity, radius, spacing, etc.).
 */
declare function createSliderField(options?: SliderFieldOptions): CustomField<number | undefined>;

interface ResponsiveSliderFieldOptions {
    label?: string;
    min?: number;
    max?: number;
    step?: number;
    /** Unit suffix shown next to the input, e.g. "px". */
    unit?: string;
    /** Value assumed when no device has an explicit value. */
    fallback?: number;
    description?: string;
}
/**
 * Slider custom field with per-device values (Desktop / Tablet / Mobile),
 * stored as `{ desktop, tablet, mobile }` with cascade. Plain numbers
 * (legacy data) apply to every device until a device is customized.
 */
declare function createResponsiveSliderField(options?: ResponsiveSliderFieldOptions): CustomField<ResponsiveNumber | undefined>;

interface ResponsiveSelectFieldOptions<V extends string = string> {
    label?: string;
    /** Options for each device (value '' is handled as "inherit"). */
    options: {
        label: string;
        value: V;
    }[];
    /** Value assumed when no device has an explicit value. */
    fallback?: V;
    description?: string;
}
/**
 * Select custom field with per-device values (Desktop / Tablet / Mobile),
 * stored as `{ desktop, tablet, mobile }` with cascade. Plain strings
 * (legacy data) apply to every device until a device is customized.
 */
declare function createResponsiveSelectField<V extends string = string>(options: ResponsiveSelectFieldOptions<V>): CustomField<ResponsiveSelectValue<V> | undefined>;

interface IconPickerOption {
    /** Stable value stored in Puck data (also the lucide component name). */
    value: string;
    /** Human readable label shown in tooltips. */
    label: string;
    icon: LucideIcon;
}
/**
 * Curated lucide icon catalog. Icons are statically imported so the
 * library bundle stays tree-shakeable and no runtime lookup is needed.
 */
declare const ICON_OPTIONS: IconPickerOption[];
/** Resolve a stored icon value to its catalog entry, falling back to Sparkles. */
declare function resolveIconOption(value: string | undefined): IconPickerOption;
/**
 * Searchable icon grid picker storing the lucide icon name as value.
 */
declare function createIconPickerField(options?: {
    label?: string;
}): CustomField<string | undefined>;

/**
 * Elementor-style collapsible typography control. Stores a `TypographyStyle`
 * object on a single prop (family, size, weight, transform, style,
 * decoration, letter spacing, line height) instead of one prop per setting,
 * so it can be reused across blocks.
 */
declare function createTypographyField(options?: {
    label?: string;
    responsiveSize?: boolean;
}): CustomField<TypographyStyle | undefined>;

export { Accordion$1 as Accordion, type AccordionItem$1 as AccordionItem, type AccordionProps, BREAKPOINTS, Badge, type BadgeProps, Button$1 as Button, ButtonBlock, type ButtonBlockProps, type ButtonProps$1 as ButtonProps, Carousel$1 as Carousel, Carousel1, Carousel2, type CarouselApi, CarouselBlock, type CarouselBlockProps, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselProps$1 as CarouselProps, type CarouselSlideItem, type ColorPickerFieldOptions, Columns, type ColumnsProps, Container, type ContainerProps, DEFAULT_PRESETS, Divider, type DividerProps, type DividerStyle, FONT_SIZE_CLASSES, type FontSizeValue, GoogleMaps, type GoogleMapsProps, Heading, type HeadingProps, ICON_OPTIONS, Icon, type IconPickerOption, type IconProps, Image, type ImageProps, type ImageUploadFieldOptions, List, type ListListItem, type ListProps, type ParsedMapsLocation, type PuckComponentProps, type ResolvedResponsiveNumber, type ResolvedResponsiveSelect, type ResponsiveCssDeclaration, type ResponsiveDevice, type ResponsiveNumber, type ResponsiveOptionalCssDeclaration, type ResponsiveSelectFieldOptions, type ResponsiveSelectValue, type ResponsiveSliderFieldOptions, RichText, type RichTextProps, type SliderFieldOptions, Spacer, type SpacerProps, TEXT_COLOR_PRESETS, Tabs, type TabsProps, type TabsTab, Text, type TypographyStyle, Accordion as UIAccordion, AccordionContent as UIAccordionContent, AccordionItem as UIAccordionItem, AccordionTrigger as UIAccordionTrigger, Button as UIButton, type ButtonProps as UIButtonProps, Carousel as UICarousel, Slider as UISlider, Video, type VideoProps, buildResponsiveBlockCss, buildResponsiveOptionalBlockCss, buildResponsivePropertyCss, buttonVariants, clampCssNumber, createColorPickerField, createIconPickerField, createImageUploadField, createMapsLocationField, createResponsiveSelectField, createResponsiveSliderField, createSliderField, createTypographyField, initialPuckData, isResponsiveObject, isResponsiveSelectObject, isTypographyEmpty, mapEmbedQuery, parseMapsLocation, puckConfig, readResponsiveNumber, readResponsiveSelect, resetResponsiveDevice, resolveIconOption, responsiveGridColsClass, setResponsiveDevice, setResponsiveSelectDevice, toInstanceClass, typographyClassNames, typographyFontSizeClass };
