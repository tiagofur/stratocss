import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'Strato CSS',
  description: 'Utility-first CSS framework built on UnoCSS',

  lang: 'en-US',

  head: [
    ['link', { rel: 'icon', href: '/logo.png' }],
    ['meta', { name: 'og:title', content: 'Strato CSS' }],
    ['meta', { name: 'og:description', content: 'Utility-first CSS framework built on UnoCSS' }]
  ],

  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Guide', link: '/guide/introduction' },
      { text: 'Utilities', link: '/utilities/spacing' },
      { text: 'Presets', link: '/presets/preset-base' },
      { text: 'CLI', link: '/cli/overview' }
    ],

    sidebar: {
      '/guide/': [
        {
          text: 'Getting Started',
          items: [
            { text: 'Introduction', link: '/guide/introduction' },
            { text: 'Installation', link: '/guide/installation' },
            { text: 'Quick Start', link: '/guide/quick-start' },
            { text: 'Configuration', link: '/guide/configuration' }
          ]
        },
        {
          text: 'Core Concepts',
          items: [
            { text: 'Utility-First', link: '/guide/utility-first' },
            { text: 'Responsive Design', link: '/guide/responsive' },
            { text: 'Dark Mode', link: '/guide/dark-mode' },
            { text: 'States', link: '/guide/states' }
          ]
        },
        {
          text: 'Customization',
          items: [
            { text: 'Theme', link: '/guide/theme' },
            { text: 'Rules', link: '/guide/rules' },
            { text: 'Shortcuts', link: '/guide/shortcuts' },
            { text: 'Presets', link: '/guide/presets' }
          ]
        },
        {
          text: 'Integrations',
          items: [
            { text: 'Build Tools', link: '/guide/build-tools' },
            { text: 'Frameworks', link: '/guide/frameworks' },
            { text: 'CLI', link: '/guide/cli' }
          ]
        }
      ],
      '/utilities/': [
        {
          text: 'Layout',
          items: [
            { text: 'Display', link: '/utilities/display' },
            { text: 'Position', link: '/utilities/position' },
            { text: 'Overflow', link: '/utilities/overflow' }
          ]
        },
        {
          text: 'Spacing',
          items: [
            { text: 'Padding', link: '/utilities/spacing' },
            { text: 'Margin', link: '/utilities/margin' },
            { text: 'Gap', link: '/utilities/gap' }
          ]
        },
        {
          text: 'Typography',
          items: [
            { text: 'Font Size', link: '/utilities/font-size' },
            { text: 'Font Weight', link: '/utilities/font-weight' },
            { text: 'Text Align', link: '/utilities/text-align' }
          ]
        },
        {
          text: 'Colors',
          items: [
            { text: 'Text Color', link: '/utilities/text-color' },
            { text: 'Background', link: '/utilities/background' },
            { text: 'Border', link: '/utilities/border' }
          ]
        },
        {
          text: 'Effects',
          items: [
            { text: 'Shadows', link: '/utilities/shadows' },
            { text: 'Opacity', link: '/utilities/opacity' },
            { text: 'Transitions', link: '/utilities/transitions' }
          ]
        },
        {
          text: 'Advanced',
          items: [
            { text: 'Flexbox', link: '/utilities/flexbox' },
            { text: 'Grid', link: '/utilities/grid' },
            { text: 'Transforms', link: '/utilities/transforms' },
            { text: 'Animations', link: '/utilities/animations' }
          ]
        }
      ],
      '/presets/': [
        {
          text: 'Official Presets',
          items: [
            { text: 'Preset Base', link: '/presets/preset-base' },
            { text: 'Preset Advanced', link: '/presets/preset-advanced' }
          ]
        },
        {
          text: 'Creating Presets',
          items: [
            { text: 'Getting Started', link: '/presets/getting-started' },
            { text: 'Best Practices', link: '/presets/best-practices' },
            { text: 'Examples', link: '/presets/examples' }
          ]
        }
      ],
      '/cli/': [
        {
          text: 'CLI Reference',
          items: [
            { text: 'Overview', link: '/cli/overview' },
            { text: 'Build Command', link: '/cli/build' },
            { text: 'Inspect Command', link: '/cli/inspect' },
            { text: 'Init Command', link: '/cli/init' },
            { text: 'Version Command', link: '/cli/version' }
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/stratocss/stratocss' }
    ],

    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2024-present Strato CSS'
    },

    search: {
      provider: 'local'
    }
  },

  markdown: {
    lineNumbers: true
  },

  vite: {
    build: {
      minify: true
    }
  }
});
