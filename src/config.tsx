import type { Config } from '@measured/puck'
import type { PuckComponentProps } from './types'
import {
    Spacer,
    Columns,
    Container,
    Heading,
    Button,
    ButtonBlock,
    Divider,
    GoogleMaps,
    Accordion,
    List,
    Tabs,
    Carousel,
    CarouselBlock,
    Carousel1,
    Carousel2,
} from './components'

export { initialPuckData } from './initial-data'
export type { PuckComponentProps } from './types'

export const puckConfig: Config<PuckComponentProps> = {
    categories: {
        layout: {
            components: [
                'Container',
                'Columns',
                'Spacer',
                'Divider',
            ],
        },
        typography: {
            components: ['Heading'],
        },
        elements: {
            components: [
                'Button',
                'Accordion',
                'List',
                'Tabs',
                'GoogleMaps',
                'Carousel',
            ],
        },
    },
    components: {
        Container,
        Columns,
        Spacer,
        Heading,
        Button,
        ButtonBlock,
        Divider,
        GoogleMaps,
        Accordion,
        List,
        Tabs,
        Carousel,
        CarouselBlock,
        Carousel1,
        Carousel2,
    },
}
