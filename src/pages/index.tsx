import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import CodeBlock from '@theme/CodeBlock';
import Layout from '@theme/Layout';
import styles from './index.module.css';

type Feature = {icon: string; title: string; body: string; to: string};

const features: Feature[] = [
  {
    icon: '⚡',
    title: 'Quickstart',
    body: 'An interactive map on your page in five minutes with the Embed SDK.',
    to: '/getting-started/quickstart',
  },
  {
    icon: '🔑',
    title: 'API keys',
    body: 'Domain-locked browser keys that decide which maps a website may open.',
    to: '/getting-started/create-api-key',
  },
  {
    icon: '🧩',
    title: 'No-code embeds',
    body: 'Create an embed in the Share dialog and paste an iframe. No JavaScript needed.',
    to: '/getting-started/create-embed',
  },
  {
    icon: '📦',
    title: 'Embed SDK',
    body: 'mount(), layers, annotations, camera control and events, all in one small script.',
    to: '/sdk/reference',
  },
  {
    icon: '📡',
    title: 'Message protocol',
    body: 'The postMessage wire format, for non-JavaScript hosts and custom clients.',
    to: '/sdk/protocol',
  },
  {
    icon: '🛡️',
    title: 'Security model',
    body: 'Allowed domains, origin checks, frame policies and what a key can and cannot do.',
    to: '/concepts/security-model',
  },
];

const snippet = `<div id="map" style="height: 500px"></div>
<script src="https://app.example.com/sdk/embed.js"></script>
<script>
  GeonbiEmbed.mount('#map', {
    apiKey: 'gk_live_…',
    mapId: '00000000-0000-0000-0000-000000000000',
  }).then((map) => {
    map.on('annotation:created', ({feature}) => console.log(feature));
  });
</script>`;

function FeatureCard({icon, title, body, to}: Feature): ReactNode {
  return (
    <div className="col col--4 margin-bottom--lg">
      <Link to={to} className={styles.card}>
        <div className={styles.cardIcon}>{icon}</div>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardBody}>{body}</p>
      </Link>
    </div>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title="Home" description={siteConfig.tagline}>
      <header className={styles.hero}>
        <div className="container">
          <img className={styles.logo} src={useBaseUrl('/img/logo.svg')} alt="GEOnBI" />
          <h1 className={styles.title}>{siteConfig.title}</h1>
          <p className={styles.tagline}>
            Put live GEOnBI maps inside your own website or app, and control them from your code.
          </p>
          <div className={styles.snippet}>
            <CodeBlock language="html">{snippet}</CodeBlock>
          </div>
          <div className={styles.buttons}>
            <Link className="button button--primary button--lg" to="/getting-started/quickstart">
              Quickstart
            </Link>
            <Link className="button button--secondary button--lg" to="/sdk/live-demo">
              Live demo
            </Link>
            <Link className="button button--secondary button--lg" to="/intro">
              Read the docs
            </Link>
          </div>
        </div>
      </header>
      <main className={styles.features}>
        <div className="container">
          <div className="row">
            {features.map((f) => (
              <FeatureCard key={f.title} {...f} />
            ))}
          </div>
        </div>
      </main>
    </Layout>
  );
}
