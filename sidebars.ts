import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docs: [
    'intro',
    {
      type: 'category',
      label: 'Getting started',
      collapsed: false,
      items: [
        'getting-started/quickstart',
        'getting-started/create-api-key',
        'getting-started/create-embed',
      ],
    },
    {
      type: 'category',
      label: 'Embedding',
      items: [
        'embedding/iframe-embeds',
        'embedding/allowed-domains',
        'embedding/raw-iframe-with-key',
      ],
    },
    {
      type: 'category',
      label: 'Embed SDK',
      items: ['sdk/live-demo', 'sdk/reference', 'sdk/protocol', 'sdk/examples'],
    },
    {
      type: 'category',
      label: 'API reference',
      items: [
        'api-reference/overview',
        'api-reference/key-frame-policy',
        'api-reference/key-session',
        'api-reference/embed-frame-policy',
      ],
    },
    {
      type: 'category',
      label: 'Concepts',
      items: ['concepts/security-model', 'concepts/limits'],
    },
    'troubleshooting',
  ],
};

export default sidebars;
