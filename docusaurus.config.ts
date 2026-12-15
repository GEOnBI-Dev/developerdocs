import {pbkdf2Sync} from 'node:crypto';
import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// GitHub Pages: https://<org>.github.io/<repo>/. For a custom domain, set `url` to it,
// set `baseUrl` to '/', and add static/CNAME.
const organizationName = 'GEOnBI-Dev';
const projectName = 'developerdocs';
const pagesHost = `https://${organizationName.toLowerCase()}.github.io`;
const userGuideUrl = `${pagesHost}/userdocs/`;

// Login gate. DOCS_AUTH_USERNAME / DOCS_AUTH_PASSWORD come from repo secrets at build time.
// Only a PBKDF2 hash goes into the bundle, never the credentials. Unset = no gate (local dev).
const authUser = process.env.DOCS_AUTH_USERNAME;
const authPass = process.env.DOCS_AUTH_PASSWORD;
const authSalt = 'geonbi-developerdocs';
const authIterations = 210_000;
const docsAuth =
  authUser && authPass
    ? {
        salt: authSalt,
        iterations: authIterations,
        hash: pbkdf2Sync(`${authUser}:${authPass}`, authSalt, authIterations, 32, 'sha256').toString('hex'),
      }
    : null;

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
  noIndex: docsAuth !== null,
  customFields: {docsAuth},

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
            {label: 'Live demo', to: '/sdk/live-demo'},
            {label: 'Embed SDK', to: '/sdk/reference'},
            {label: 'Message protocol', to: '/sdk/protocol'},
            {label: 'Troubleshooting', to: '/troubleshooting'},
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
