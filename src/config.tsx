import type { Config } from '@puckeditor/core'
import type { PuckComponentProps } from './types'
import {
    Spacer,
    Columns,
    Container,
    Heading,
    RichText,
    Button,
    ButtonBlock,
    Icon,
    Divider,
    GoogleMaps,
    Accordion,
    List,
    Tabs,
    Carousel,
    CarouselBlock,
    Carousel1,
    Carousel2,
    Image,
    Video,
    Badge,
} from './components'

export { initialPuckData } from './initial-data'
export type { PuckComponentProps } from './types'

export const puckConfig: Config<PuckComponentProps> = {
    categories: {
        layout: {
            title: 'Layout',
            defaultExpanded: true,
            components: [
                'Container',
                'Columns',
            ],
        },
        elements: {
            title: 'Main',
            defaultExpanded: false,
            components: [
                'Button',
                'Badge',
                'GoogleMaps',
                'Spacer',
                'Divider',
                'Heading',
                'RichText',
                'Icon',
                'Image',
                'Video'
            ],
        },

        general: {
            title: 'Blocks',
            defaultExpanded: false,
            components: [
                'Accordion',
                'List',
                'Tabs',
                'Carousel',
            ],
        },

        // Alias backward-compat (data lama) — tetap terdaftar di `components`,
        // tapi disembunyikan dari drawer supaya tidak masuk kategori "Other".
        legacy: {
            title: 'Legacy',
            visible: false,
            components: [
                'ButtonBlock',
                'CarouselBlock',
                'Carousel1',
                'Carousel2',
            ],
        },
        // Fallback "Other" (komponen tanpa kategori) — biarkan tertutup.
        // other: {
        //     title: 'Other',
        //     defaultExpanded: false,
        // },
    },
    components: {
        Container,
        Columns,
        Spacer,
        Heading,
        RichText,
        Button,
        ButtonBlock,
        Icon,
        Badge,
        Divider,
        GoogleMaps,
        Accordion,
        List,
        Tabs,
        Carousel,
        CarouselBlock,
        Carousel1,
        Carousel2,
        Image,
        Video,
    },
}
