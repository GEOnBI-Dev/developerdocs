import {useCallback, useEffect, useRef, useState, type ReactNode} from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import styles from './styles.module.css';

type Layer = {id: string; name: string; kind: string; visible: boolean};

type EmbedMap = {
  on(event: string, handler: (payload: any) => void): EmbedMap;
  getLayers(): Promise<Layer[]>;
  setLayerVisible(layerId: string, visible: boolean): Promise<void>;
  destroy(): void;
};

type GeonbiEmbedGlobal = {
  mount(
    target: HTMLElement,
    options: {apiKey: string; embedId?: string; mapId?: string; origin?: string; height?: string},
  ): Promise<EmbedMap>;
};

type Status =
  | {state: 'loading'}
  | {state: 'ready'; name: string; permissions: string[]}
  | {state: 'error'; code: string; message: string};

export type LiveEmbedDemoProps = {
  /** GEOnBI app origin that serves /sdk/embed.js and the embed pages. */
  origin: string;
  apiKey: string;
  embedId?: string;
  mapId?: string;
  height?: number;
};

const HINTS: Record<string, string> = {
  unauthorized: 'The key is wrong, disabled, or expired.',
  forbidden:
    "This page's origin is not in the allowed domains of the key and the embed. Add it to both, then reload.",
  not_found: 'The key does not cover the map, or the embed is disabled, deleted, or expired.',
  invalid: 'The map did not answer in time, or the SDK script could not be loaded.',
};

// One <script> per origin, shared by every demo on the page.
const scriptLoads = new Map<string, Promise<GeonbiEmbedGlobal>>();

function loadSdk(origin: string): Promise<GeonbiEmbedGlobal> {
  const w = window as unknown as {GeonbiEmbed?: GeonbiEmbedGlobal};
  if (w.GeonbiEmbed) return Promise.resolve(w.GeonbiEmbed);
  let load = scriptLoads.get(origin);
  if (!load) {
    load = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = `${origin}/sdk/embed.js`;
      script.async = true;
      script.onload = () =>
        w.GeonbiEmbed ? resolve(w.GeonbiEmbed) : reject(new Error('embed.js loaded without GeonbiEmbed'));
      script.onerror = () => {
        scriptLoads.delete(origin);
        script.remove();
        reject(Object.assign(new Error(`Could not load ${script.src}`), {code: 'invalid'}));
      };
      document.head.appendChild(script);
    });
    scriptLoads.set(origin, load);
  }
  return load;
}

function Demo({origin, apiKey, embedId, mapId, height = 500}: LiveEmbedDemoProps): ReactNode {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<EmbedMap | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<Status>({state: 'loading'});
  const [layers, setLayers] = useState<Layer[]>([]);
  const [events, setEvents] = useState<string[]>([]);

  const log = useCallback((line: string) => {
    const time = new Date().toLocaleTimeString();
    setEvents((prev) => [`${time}  ${line}`, ...prev].slice(0, 30));
  }, []);

  useEffect(() => {
    let cancelled = false;
    const container = containerRef.current;
    if (!container) return undefined;

    setStatus({state: 'loading'});
    setLayers([]);
    setEvents([]);

    loadSdk(origin)
      .then((sdk) => sdk.mount(container, {apiKey, embedId, mapId, origin, height: '100%'}))
      .then(async (map) => {
        if (cancelled) {
          map.destroy();
          return;
        }
        mapRef.current = map;
        map
          .on('layer:visibility', ({layerId, visible}) => {
            setLayers((prev) => prev.map((l) => (l.id === layerId ? {...l, visible} : l)));
            log(`layer:visibility  ${layerId} → ${visible}`);
          })
          .on('annotation:selected', ({id}) => log(`annotation:selected  ${id ?? 'null'}`))
          .on('view:changed', ({center, zoom}) =>
            log(`view:changed  [${center[0].toFixed(4)}, ${center[1].toFixed(4)}] z${zoom.toFixed(1)}`),
          )
          .on('error', ({code, message}) => log(`error  ${code}: ${message}`));

        const ready = await map.getLayers().then(
          (list) => ({list}),
          () => ({list: [] as Layer[]}),
        );
        if (cancelled) return;
        setLayers(ready.list);
        // `ready` already fired before mount resolved; read what it carried from the iframe session.
        setStatus((prev) => (prev.state === 'ready' ? prev : {state: 'ready', name: '', permissions: []}));
        log(`mounted  ${ready.list.length} layer(s)`);
      })
      .catch((err: {code?: string; message?: string}) => {
        if (cancelled) return;
        setStatus({state: 'error', code: err.code ?? 'invalid', message: err.message ?? String(err)});
      });

    // Capture the `ready` payload (map name + permissions) straight from the iframe's message.
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== origin) return;
      const data = event.data as {geonbi?: number; type?: string; payload?: any};
      if (data?.geonbi !== 1 || data.type !== 'ready') return;
      const iframe = container.querySelector('iframe');
      if (!iframe || event.source !== iframe.contentWindow) return;
      setStatus({state: 'ready', name: data.payload?.name ?? '', permissions: data.payload?.permissions ?? []});
    };
    window.addEventListener('message', onMessage);

    return () => {
      cancelled = true;
      window.removeEventListener('message', onMessage);
      mapRef.current?.destroy();
      mapRef.current = null;
    };
  }, [origin, apiKey, embedId, mapId, attempt, log]);

  const canToggle = status.state === 'ready' && status.permissions.includes('layers');

  const toggle = (layer: Layer) => {
    mapRef.current
      ?.setLayerVisible(layer.id, !layer.visible)
      .catch((err: {code?: string; message?: string}) => log(`setLayerVisible failed  ${err.code}: ${err.message}`));
  };

  return (
    <div className={styles.demo}>
      <div className={styles.statusBar}>
        {status.state === 'loading' && <span className={styles.badgeLoading}>Connecting…</span>}
        {status.state === 'ready' && (
          <>
            <span className={styles.badgeReady}>Ready</span>
            {status.name && <strong>{status.name}</strong>}
            {status.permissions.length > 0 && (
              <span className={styles.muted}>permissions: {status.permissions.join(', ')}</span>
            )}
          </>
        )}
        {status.state === 'error' && <span className={styles.badgeError}>{status.code}</span>}
        <button type="button" className={styles.reload} onClick={() => setAttempt((n) => n + 1)}>
          Reload
        </button>
      </div>

      <div className={styles.frame} style={{height}}>
        <div ref={containerRef} className={styles.mount} />
        {status.state === 'error' && (
          <div className={styles.errorOverlay}>
            <p>
              <strong>The demo map could not load</strong> ({status.code}).
            </p>
            <p>{HINTS[status.code] ?? status.message}</p>
            <p className={styles.muted}>{status.message}</p>
          </div>
        )}
      </div>

      {status.state === 'ready' && (
        <div className={styles.panels}>
          <div className={styles.panel}>
            <h4>Layers {canToggle ? '' : '(read-only)'}</h4>
            {layers.length === 0 ? (
              <p className={styles.muted}>No layers reported.</p>
            ) : (
              <ul className={styles.layerList}>
                {layers.map((layer) => (
                  <li key={layer.id}>
                    <label>
                      <input
                        type="checkbox"
                        checked={layer.visible}
                        disabled={!canToggle}
                        onChange={() => toggle(layer)}
                      />{' '}
                      {layer.name} <span className={styles.muted}>({layer.kind})</span>
                    </label>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className={styles.panel}>
            <h4>Events</h4>
            {events.length === 0 ? (
              <p className={styles.muted}>Pan, zoom, or click the map.</p>
            ) : (
              <pre className={styles.log}>{events.join('\n')}</pre>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function LiveEmbedDemo(props: LiveEmbedDemoProps): ReactNode {
  return (
    <BrowserOnly fallback={<div className={styles.demo} style={{height: props.height ?? 500}} />}>
      {() => <Demo {...props} />}
    </BrowserOnly>
  );
}
