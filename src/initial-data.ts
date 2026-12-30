import type { Data } from '@puckeditor/core'

export const initialPuckData: Data = {
  content: [
    {
      type: 'Hero',
      props: {
        id: 'hero-1',
        title: 'Page Title - Headline',
        subtitle:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        ctaText: 'Get Started',
        ctaLink: '#',
        align: 'center',
      },
    },
    {
      type: 'CTASection',
      props: {
        id: 'cta-1',
        title: 'Ready to elevate your digital experience?',
        subtitle:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.',
        buttonText: 'Create Your Account',
        buttonLink: '#',
      },
    },
  ],
  root: {
    props: {
      title: 'Page Title - Website',
    },
  },
  zones: {},
}
