import * as _measured_puck from '@measured/puck';
import { Data, Config, ComponentConfig, CustomField } from '@measured/puck';
import * as class_variance_authority_types from 'class-variance-authority/types';
import * as React from 'react';
import { VariantProps } from 'class-variance-authority';
import useEmblaCarousel, { UseEmblaCarouselType } from 'embla-carousel-react';
import { Accordion as Accordion$2 } from 'radix-ui';

interface ContainerProps {
    widthMode?: 'contained' | 'full-bleed';
    maxWidth?: 'full' | '7xl' | '6xl' | '4xl' | '2xl';
    display?: 'block' | 'flex' | 'grid';
    gridColumns?: number;
    gridColumnsMobile?: '1' | '2' | 'same';
    flexDirection?: 'row' | 'column';
    flexDirectionMobile?: 'row' | 'column' | 'same';
    reverseOnMobile?: boolean;
    visibility?: 'all' | 'hide-mobile' | 'hide-desktop';
    flexWrap?: 'wrap' | 'nowrap';
    justifyContent?: 'start' | 'center' | 'end' | 'between';
    alignItems?: 'start' | 'center' | 'end' | 'stretch';
    gap?: '0' | '2' | '4' | '6' | '8' | '12';
    background?: 'transparent' | 'muted' | 'white' | 'slate' | 'gradient-lime' | 'bordered' | 'dashed' | string;
    backgroundColor?: string;
    backgroundImage?: string;
    backgroundOverlay?: 'none' | 'black-20' | 'black-40' | 'black-60' | 'black-80' | 'gradient-luxury';
    backgroundSize?: 'cover' | 'contain' | 'auto';
    backgroundPosition?: 'center' | 'top' | 'bottom';
    paddingY?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
    paddingX?: 'none' | 'sm' | 'md' | 'lg';
    borderRadius?: 'none' | 'sm' | 'md' | 'xl' | '2xl';
    shadow?: 'none' | 'sm' | 'md' | 'xl';
    contentAlign?: 'left' | 'center' | 'right';
}
interface ColumnsProps {
    title?: string;
    subtitle?: string;
    headerAlign?: 'left' | 'center';
    columns: '1' | '2' | '3' | '4' | 'split-left-wide' | 'split-right-wide';
    gap: '0' | '4' | '6' | '8' | '12';
    verticalAlign: 'start' | 'center' | 'end' | 'stretch';
    paddingY: 'none' | 'sm' | 'md' | 'lg';
    maxWidth: '6xl' | '7xl' | '4xl' | 'full';
    background: 'transparent' | 'muted' | 'slate' | 'bordered';
}
interface SpacerProps {
    size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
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
}
interface ButtonProps$1 {
    label?: string;
    href?: string;
    targetBlank?: boolean;
    align?: 'left' | 'center' | 'right' | 'full';
    variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
    size?: 'default' | 'sm' | 'lg' | 'xl';
    customColor?: string;
    textColor?: string;
    paddingY?: 'none' | 'sm' | 'md' | 'lg';
}
type ButtonBlockProps = ButtonProps$1;
interface DividerProps {
    style?: 'solid' | 'dashed' | 'dotted' | 'gradient';
    thickness?: 'thin' | 'medium' | 'thick';
    width?: 'full' | 'wide' | 'medium' | 'narrow';
    align?: 'center' | 'left' | 'right';
    spacing?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
    color?: string;
    label?: string;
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
    maxWidth?: 'auto' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '4xl' | '6xl' | 'full';
    aspectRatio?: 'auto' | '14/9' | '1/1' | '16/9' | '4/3' | '21/9';
    itemsPerView?: 'auto' | '1' | '2' | '3' | '4';
    loop?: 'yes' | 'no';
    align?: 'left' | 'center' | 'right';
    showArrows?: 'yes' | 'no';
    items: CarouselSlideItem[];
}
type CarouselProps$1 = CarouselBlockProps;
type PuckComponentProps = {
    Container: ContainerProps;
    Columns: ColumnsProps;
    Spacer: SpacerProps;
    Heading: HeadingProps;
    Button: ButtonProps$1;
    ButtonBlock: ButtonProps$1;
    Divider: DividerProps;
    Accordion: AccordionProps;
    Tabs: TabsProps;
    List: ListProps;
    GoogleMaps: GoogleMapsProps;
    Carousel: CarouselBlockProps;
    CarouselBlock: CarouselBlockProps;
    Carousel1: CarouselBlockProps;
    Carousel2: CarouselBlockProps;
};

declare const initialPuckData: Data;

declare const puckConfig: Config<PuckComponentProps>;

declare const Spacer: ComponentConfig<SpacerProps>;

declare const Columns: ComponentConfig<ColumnsProps>;

declare const Container: ComponentConfig<ContainerProps>;

declare const Heading: ComponentConfig<HeadingProps>;

declare const Button$1: ComponentConfig<ButtonProps$1>;
declare const ButtonBlock: {
    render: _measured_puck.PuckComponent<ButtonProps$1>;
    label?: string;
    defaultProps?: ButtonProps$1 | undefined;
    fields?: _measured_puck.Fields<ButtonProps$1, {}> | undefined;
    permissions?: Partial<_measured_puck.Permissions>;
    inline?: boolean;
    resolveFields?: ((data: Omit<_measured_puck.ComponentData<ButtonProps$1, string, Record<string, _measured_puck.DefaultComponentProps>>, "type">, params: {
        changed: Partial<Record<keyof ButtonProps$1, boolean> & {
            id: string;
        }>;
        fields: _measured_puck.Fields<ButtonProps$1, {}>;
        lastFields: _measured_puck.Fields<ButtonProps$1, {}>;
        lastData: Omit<_measured_puck.ComponentData<ButtonProps$1, string, Record<string, _measured_puck.DefaultComponentProps>>, "type"> | null;
        appState: _measured_puck.AppState;
        parent: _measured_puck.ComponentData | null;
    }) => _measured_puck.Fields<ButtonProps$1, {}> | Promise<_measured_puck.Fields<ButtonProps$1, {}>>) | undefined;
    resolveData?: ((data: Omit<_measured_puck.ComponentData<ButtonProps$1, string, Record<string, _measured_puck.DefaultComponentProps>>, "type">, params: {
        changed: Partial<Record<keyof ButtonProps$1, boolean> & {
            id: string;
        }>;
        lastData: Omit<_measured_puck.ComponentData<ButtonProps$1, string, Record<string, _measured_puck.DefaultComponentProps>>, "type"> | null;
        metadata: _measured_puck.Metadata;
        trigger: _measured_puck.ResolveDataTrigger;
    }) => (Omit<Omit<_measured_puck.ComponentData<ButtonProps$1, string, Record<string, _measured_puck.DefaultComponentProps>>, "type">, "props"> & {
        props?: Partial<ButtonProps$1> | undefined;
    }) | Promise<Omit<Omit<_measured_puck.ComponentData<ButtonProps$1, string, Record<string, _measured_puck.DefaultComponentProps>>, "type">, "props"> & {
        props?: Partial<ButtonProps$1> | undefined;
    }>) | undefined;
    resolvePermissions?: ((data: Omit<_measured_puck.ComponentData<ButtonProps$1, string, Record<string, _measured_puck.DefaultComponentProps>>, "type">, params: {
        changed: Partial<Record<keyof ButtonProps$1, boolean> & {
            id: string;
        }>;
        lastPermissions: Partial<_measured_puck.Permissions>;
        permissions: Partial<_measured_puck.Permissions>;
        appState: _measured_puck.AppState;
        lastData: Omit<_measured_puck.ComponentData<ButtonProps$1, string, Record<string, _measured_puck.DefaultComponentProps>>, "type"> | null;
    }) => Promise<Partial<_measured_puck.Permissions>> | Partial<_measured_puck.Permissions>) | undefined;
    metadata?: _measured_puck.Metadata;
};

declare const Divider: ComponentConfig<DividerProps>;

declare const GoogleMaps: ComponentConfig<GoogleMapsProps>;

declare const Accordion$1: ComponentConfig<AccordionProps>;

declare const List: ComponentConfig<ListProps>;

declare const Tabs: ComponentConfig<TabsProps>;

declare const Carousel$1: ComponentConfig<CarouselBlockProps>;
declare const CarouselBlock: {
    render: _measured_puck.PuckComponent<CarouselBlockProps>;
    label?: string;
    defaultProps?: CarouselBlockProps | undefined;
    fields?: _measured_puck.Fields<CarouselBlockProps, {}> | undefined;
    permissions?: Partial<_measured_puck.Permissions>;
    inline?: boolean;
    resolveFields?: ((data: Omit<_measured_puck.ComponentData<CarouselBlockProps, string, Record<string, _measured_puck.DefaultComponentProps>>, "type">, params: {
        changed: Partial<Record<keyof CarouselBlockProps, boolean> & {
            id: string;
        }>;
        fields: _measured_puck.Fields<CarouselBlockProps, {}>;
        lastFields: _measured_puck.Fields<CarouselBlockProps, {}>;
        lastData: Omit<_measured_puck.ComponentData<CarouselBlockProps, string, Record<string, _measured_puck.DefaultComponentProps>>, "type"> | null;
        appState: _measured_puck.AppState;
        parent: _measured_puck.ComponentData | null;
    }) => _measured_puck.Fields<CarouselBlockProps, {}> | Promise<_measured_puck.Fields<CarouselBlockProps, {}>>) | undefined;
    resolveData?: ((data: Omit<_measured_puck.ComponentData<CarouselBlockProps, string, Record<string, _measured_puck.DefaultComponentProps>>, "type">, params: {
        changed: Partial<Record<keyof CarouselBlockProps, boolean> & {
            id: string;
        }>;
        lastData: Omit<_measured_puck.ComponentData<CarouselBlockProps, string, Record<string, _measured_puck.DefaultComponentProps>>, "type"> | null;
        metadata: _measured_puck.Metadata;
        trigger: _measured_puck.ResolveDataTrigger;
    }) => (Omit<Omit<_measured_puck.ComponentData<CarouselBlockProps, string, Record<string, _measured_puck.DefaultComponentProps>>, "type">, "props"> & {
        props?: Partial<CarouselBlockProps> | undefined;
    }) | Promise<Omit<Omit<_measured_puck.ComponentData<CarouselBlockProps, string, Record<string, _measured_puck.DefaultComponentProps>>, "type">, "props"> & {
        props?: Partial<CarouselBlockProps> | undefined;
    }>) | undefined;
    resolvePermissions?: ((data: Omit<_measured_puck.ComponentData<CarouselBlockProps, string, Record<string, _measured_puck.DefaultComponentProps>>, "type">, params: {
        changed: Partial<Record<keyof CarouselBlockProps, boolean> & {
            id: string;
        }>;
        lastPermissions: Partial<_measured_puck.Permissions>;
        permissions: Partial<_measured_puck.Permissions>;
        appState: _measured_puck.AppState;
        lastData: Omit<_measured_puck.ComponentData<CarouselBlockProps, string, Record<string, _measured_puck.DefaultComponentProps>>, "type"> | null;
    }) => Promise<Partial<_measured_puck.Permissions>> | Partial<_measured_puck.Permissions>) | undefined;
    metadata?: _measured_puck.Metadata;
};
declare const Carousel1: {
    render: _measured_puck.PuckComponent<CarouselBlockProps>;
    label?: string;
    defaultProps?: CarouselBlockProps | undefined;
    fields?: _measured_puck.Fields<CarouselBlockProps, {}> | undefined;
    permissions?: Partial<_measured_puck.Permissions>;
    inline?: boolean;
    resolveFields?: ((data: Omit<_measured_puck.ComponentData<CarouselBlockProps, string, Record<string, _measured_puck.DefaultComponentProps>>, "type">, params: {
        changed: Partial<Record<keyof CarouselBlockProps, boolean> & {
            id: string;
        }>;
        fields: _measured_puck.Fields<CarouselBlockProps, {}>;
        lastFields: _measured_puck.Fields<CarouselBlockProps, {}>;
        lastData: Omit<_measured_puck.ComponentData<CarouselBlockProps, string, Record<string, _measured_puck.DefaultComponentProps>>, "type"> | null;
        appState: _measured_puck.AppState;
        parent: _measured_puck.ComponentData | null;
    }) => _measured_puck.Fields<CarouselBlockProps, {}> | Promise<_measured_puck.Fields<CarouselBlockProps, {}>>) | undefined;
    resolveData?: ((data: Omit<_measured_puck.ComponentData<CarouselBlockProps, string, Record<string, _measured_puck.DefaultComponentProps>>, "type">, params: {
        changed: Partial<Record<keyof CarouselBlockProps, boolean> & {
            id: string;
        }>;
        lastData: Omit<_measured_puck.ComponentData<CarouselBlockProps, string, Record<string, _measured_puck.DefaultComponentProps>>, "type"> | null;
        metadata: _measured_puck.Metadata;
        trigger: _measured_puck.ResolveDataTrigger;
    }) => (Omit<Omit<_measured_puck.ComponentData<CarouselBlockProps, string, Record<string, _measured_puck.DefaultComponentProps>>, "type">, "props"> & {
        props?: Partial<CarouselBlockProps> | undefined;
    }) | Promise<Omit<Omit<_measured_puck.ComponentData<CarouselBlockProps, string, Record<string, _measured_puck.DefaultComponentProps>>, "type">, "props"> & {
        props?: Partial<CarouselBlockProps> | undefined;
    }>) | undefined;
    resolvePermissions?: ((data: Omit<_measured_puck.ComponentData<CarouselBlockProps, string, Record<string, _measured_puck.DefaultComponentProps>>, "type">, params: {
        changed: Partial<Record<keyof CarouselBlockProps, boolean> & {
            id: string;
        }>;
        lastPermissions: Partial<_measured_puck.Permissions>;
        permissions: Partial<_measured_puck.Permissions>;
        appState: _measured_puck.AppState;
        lastData: Omit<_measured_puck.ComponentData<CarouselBlockProps, string, Record<string, _measured_puck.DefaultComponentProps>>, "type"> | null;
    }) => Promise<Partial<_measured_puck.Permissions>> | Partial<_measured_puck.Permissions>) | undefined;
    metadata?: _measured_puck.Metadata;
};
declare const Carousel2: {
    render: _measured_puck.PuckComponent<CarouselBlockProps>;
    label?: string;
    defaultProps?: CarouselBlockProps | undefined;
    fields?: _measured_puck.Fields<CarouselBlockProps, {}> | undefined;
    permissions?: Partial<_measured_puck.Permissions>;
    inline?: boolean;
    resolveFields?: ((data: Omit<_measured_puck.ComponentData<CarouselBlockProps, string, Record<string, _measured_puck.DefaultComponentProps>>, "type">, params: {
        changed: Partial<Record<keyof CarouselBlockProps, boolean> & {
            id: string;
        }>;
        fields: _measured_puck.Fields<CarouselBlockProps, {}>;
        lastFields: _measured_puck.Fields<CarouselBlockProps, {}>;
        lastData: Omit<_measured_puck.ComponentData<CarouselBlockProps, string, Record<string, _measured_puck.DefaultComponentProps>>, "type"> | null;
        appState: _measured_puck.AppState;
        parent: _measured_puck.ComponentData | null;
    }) => _measured_puck.Fields<CarouselBlockProps, {}> | Promise<_measured_puck.Fields<CarouselBlockProps, {}>>) | undefined;
    resolveData?: ((data: Omit<_measured_puck.ComponentData<CarouselBlockProps, string, Record<string, _measured_puck.DefaultComponentProps>>, "type">, params: {
        changed: Partial<Record<keyof CarouselBlockProps, boolean> & {
            id: string;
        }>;
        lastData: Omit<_measured_puck.ComponentData<CarouselBlockProps, string, Record<string, _measured_puck.DefaultComponentProps>>, "type"> | null;
        metadata: _measured_puck.Metadata;
        trigger: _measured_puck.ResolveDataTrigger;
    }) => (Omit<Omit<_measured_puck.ComponentData<CarouselBlockProps, string, Record<string, _measured_puck.DefaultComponentProps>>, "type">, "props"> & {
        props?: Partial<CarouselBlockProps> | undefined;
    }) | Promise<Omit<Omit<_measured_puck.ComponentData<CarouselBlockProps, string, Record<string, _measured_puck.DefaultComponentProps>>, "type">, "props"> & {
        props?: Partial<CarouselBlockProps> | undefined;
    }>) | undefined;
    resolvePermissions?: ((data: Omit<_measured_puck.ComponentData<CarouselBlockProps, string, Record<string, _measured_puck.DefaultComponentProps>>, "type">, params: {
        changed: Partial<Record<keyof CarouselBlockProps, boolean> & {
            id: string;
        }>;
        lastPermissions: Partial<_measured_puck.Permissions>;
        permissions: Partial<_measured_puck.Permissions>;
        appState: _measured_puck.AppState;
        lastData: Omit<_measured_puck.ComponentData<CarouselBlockProps, string, Record<string, _measured_puck.DefaultComponentProps>>, "type"> | null;
    }) => Promise<Partial<_measured_puck.Permissions>> | Partial<_measured_puck.Permissions>) | undefined;
    metadata?: _measured_puck.Metadata;
};

declare const buttonVariants: (props?: ({
    variant?: "default" | "outline" | "destructive" | "secondary" | "ghost" | "link" | null | undefined;
    size?: "sm" | "lg" | "xl" | "default" | "icon" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
    asChild?: boolean;
}
declare const Button: React.ForwardRefExoticComponent<ButtonProps & React.RefAttributes<HTMLButtonElement>>;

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
declare function Carousel({ orientation, opts, setApi, plugins, className, children, ...props }: React.ComponentProps<'div'> & CarouselProps): React.JSX.Element;
declare function CarouselContent({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element;
declare function CarouselItem({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element;
declare function CarouselPrevious({ className, variant, size, ...props }: React.ComponentProps<typeof Button>): React.JSX.Element;
declare function CarouselNext({ className, variant, size, ...props }: React.ComponentProps<typeof Button>): React.JSX.Element;

declare function Accordion({ ...props }: React.ComponentProps<typeof Accordion$2.Root>): React.JSX.Element;
declare function AccordionItem({ className, ...props }: React.ComponentProps<typeof Accordion$2.Item>): React.JSX.Element;
declare function AccordionTrigger({ className, children, ...props }: React.ComponentProps<typeof Accordion$2.Trigger>): React.JSX.Element;
declare function AccordionContent({ className, children, ...props }: React.ComponentProps<typeof Accordion$2.Content>): React.JSX.Element;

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

export { Accordion$1 as Accordion, type AccordionItem$1 as AccordionItem, type AccordionProps, Button$1 as Button, ButtonBlock, type ButtonBlockProps, type ButtonProps$1 as ButtonProps, Carousel$1 as Carousel, Carousel1, Carousel2, type CarouselApi, CarouselBlock, type CarouselBlockProps, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselProps$1 as CarouselProps, type CarouselSlideItem, type ColorPickerFieldOptions, Columns, type ColumnsProps, Container, type ContainerProps, DEFAULT_PRESETS, Divider, type DividerProps, GoogleMaps, type GoogleMapsProps, Heading, type HeadingProps, type ImageUploadFieldOptions, List, type ListListItem, type ListProps, type ParsedMapsLocation, type PuckComponentProps, Spacer, type SpacerProps, TEXT_COLOR_PRESETS, Tabs, type TabsProps, type TabsTab, Accordion as UIAccordion, AccordionContent as UIAccordionContent, AccordionItem as UIAccordionItem, AccordionTrigger as UIAccordionTrigger, Button as UIButton, type ButtonProps as UIButtonProps, Carousel as UICarousel, buttonVariants, createColorPickerField, createImageUploadField, createMapsLocationField, initialPuckData, mapEmbedQuery, parseMapsLocation, puckConfig };
