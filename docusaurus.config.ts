import { Config } from '@docusaurus/types';

const config: Config = {
  title: 'Soroban ZK Toolkit',
  tagline: 'Zero-Knowledge infrastructure for Stellar Soroban',
  url: 'https://soroban-zk-toolkit.github.io',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  organizationName: 'soroban-zk-toolkit',
  projectName: 'soroban-zk-docs',

  markdown: {
    format: 'detect',
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/soroban-zk-toolkit/soroban-zk-docs/tree/main/',
        },
        blog: false,
      },
    ],
  ],

  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        indexBlog: false,
        docsRouteBasePath: '/',
        language: ['en'],
      },
    ],
  ],

  themeConfig: {
    navbar: {
      title: 'Soroban ZK Toolkit',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Docs',
        },
        {
          href: 'https://github.com/soroban-zk-toolkit/soroban-zk-docs',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Introduction',
              to: '/',
            },
            {
              label: 'Contributor Guide',
              to: '/getting-started/contributor-guide',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Stellar Dev Discord',
              href: 'https://discord.gg/stellardev',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Soroban ZK Toolkit. Built with Docusaurus.`,
    },
  },
};

export default config;
