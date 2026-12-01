import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// GitHub Pages: https://<org>.github.io/<repo>/. For a custom domain, set `url` to it,
// set `baseUrl` to '/', and add static/CNAME.
const organizationName = 'GEOnBI-Dev';
const projectName = 'geonbi-developer-portal';
const pagesHost = `https://${organizationName.toLowerCase()}.github.io`;
const userGuideUrl = `${pagesHost}/geonbi-user-guide/`;

const config: Config = {
  title: 'GEOnBI Developer Portal',
  tagline: 'Embed GEOnBI maps in your own site and drive them from code',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: pagesHost,
  baseUrl: `/${projectName}/`,
  organizationName,
  projectName,
  trailingSlash: false,

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          editUrl: `https://github.com/${organizationName}/${projectName}/edit/main/`,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        docsRouteBasePath: '/',
        indexBlog: false,
        highlightSearchTermsOnTargetPage: true,
      },
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'GEOnBI Developers',
      logo: {
        alt: 'GEOnBI',
        src: 'img/logo.svg',
      },
      items: [
        {type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Docs'},
        {to: '/sdk/reference', label: 'SDK', position: 'left'},
        {to: '/api-reference/overview', label: 'API', position: 'left'},
        {href: userGuideUrl, label: 'User Guide', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {label: 'Quickstart', to: '/getting-started/quickstart'},
            {label: 'Embed SDK', to: '/sdk/reference'},
            {label: 'Message protocol', to: '/sdk/protocol'},
          ],
        },
        {
          title: 'More',
          items: [{label: 'User Guide', href: userGuideUrl}],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} GEOnBI.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
