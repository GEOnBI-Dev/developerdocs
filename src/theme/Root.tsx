import React, {useEffect, useState, type FormEvent, type ReactNode} from 'react';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

type DocsAuth = {salt: string; iterations: number; hash: string} | null;

// Own key: the User Guide shares this github.io origin (and localStorage) with a different hash.
const STORAGE_KEY = 'geonbi-developerdocs-auth';

async function derive(material: string, auth: NonNullable<DocsAuth>): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(material), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    {name: 'PBKDF2', salt: enc.encode(auth.salt), iterations: auth.iterations, hash: 'SHA-256'},
    key,
    256,
  );
  return Array.from(new Uint8Array(bits), (b) => b.toString(16).padStart(2, '0')).join('');
}

function LoginForm({auth, onSuccess}: {auth: NonNullable<DocsAuth>; onSuccess: (hash: string) => void}) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    const hash = await derive(`${username}:${password}`, auth);
    setBusy(false);
    if (hash === auth.hash) onSuccess(hash);
    else setError('Incorrect username or password.');
  }

  return (
    <main style={{minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '1rem'}}>
      <form onSubmit={submit} className="card shadow--md" style={{width: '100%', maxWidth: 360}}>
        <div className="card__header">
          <h2 style={{marginBottom: 0}}>GEOnBI Developer Portal</h2>
          <p style={{marginBottom: 0}}>Sign in to read the documentation.</p>
        </div>
        <div className="card__body" style={{display: 'grid', gap: '0.75rem'}}>
          <label>
            Username
            <input
              className="docs-auth-input"
              autoComplete="username"
              autoFocus
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </label>
          <label>
            Password
            <input
              className="docs-auth-input"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>
          {error && <p style={{color: 'var(--ifm-color-danger)', margin: 0}}>{error}</p>}
        </div>
        <div className="card__footer">
          <button type="submit" className="button button--primary button--block" disabled={busy}>
            {busy ? 'Checking…' : 'Sign in'}
          </button>
        </div>
      </form>
    </main>
  );
}

export default function Root({children}: {children: ReactNode}): ReactNode {
  const auth = useDocusaurusContext().siteConfig.customFields?.docsAuth as DocsAuth;
  // 'checking' on the server and first client render, so prerendered HTML carries no doc content.
  const [status, setStatus] = useState<'checking' | 'locked' | 'open'>(auth ? 'checking' : 'open');

  useEffect(() => {
    if (!auth) return;
    setStatus(localStorage.getItem(STORAGE_KEY) === auth.hash ? 'open' : 'locked');
  }, [auth]);

  if (status === 'open') return <>{children}</>;
  // The pages' own <Head> (and so config.noIndex) never renders while gated: emit robots here.
  const noIndex = (
    <Head>
      <meta name="robots" content="noindex, nofollow" />
    </Head>
  );
  if (status === 'checking' || !auth) return noIndex;
  return (
    <>
      {noIndex}
      <LoginForm
        auth={auth}
        onSuccess={(hash) => {
          localStorage.setItem(STORAGE_KEY, hash);
          setStatus('open');
        }}
      />
    </>
  );
}
