---
sidebar_position: 3
title: API key without the SDK
---

# Using an API key without the SDK

The [Embed SDK](../sdk/reference.md) is a thin wrapper. You can also create the iframe yourself and speak the [message protocol](../sdk/protocol.md) directly. This is useful with frameworks that own the DOM, or when you want full control.

There are two ways to hand the key to the iframe.

## Option A: send the key by message (recommended)

This is what the SDK does. The key never appears in a URL.

```html
<iframe id="geonbi" src="https://app.example.com/embed/maps/MAP_ID"
        style="border:0;width:100%;height:500px" allow="fullscreen"></iframe>
<script>
  const APP = 'https://app.example.com';
  const frame = document.getElementById('geonbi');

  // The page inside may not be listening yet when `load` fires, so repeat init until it answers.
  let timer;
  frame.addEventListener('load', () => {
    const init = () => frame.contentWindow.postMessage(
      { geonbi: 1, id: 'init', type: 'init', payload: { apiKey: 'gk_live_…', user: null } },
      APP,
    );
    init();
    timer = setInterval(init, 250);
  });

  window.addEventListener('message', (e) => {
    if (e.origin !== APP || e.source !== frame.contentWindow) return;
    if (e.data?.geonbi !== 1) return;
    if (e.data.id === 'init') clearInterval(timer); // init answered, stop retrying
    if (e.data.type === 'ready') console.log('map ready', e.data.payload);
  });
</script>
```

## Option B: `?key=` in the iframe URL

```html
<iframe src="https://app.example.com/embed/maps/MAP_ID?key=gk_live_…"
        style="border:0;width:100%;height:500px" allow="fullscreen"></iframe>
```

The embed page removes `?key=` from its address bar immediately and keeps the key only in memory. This option is simpler, but the key is visible in your page's HTML (which is true for any browser key) and in the iframe's initial request.

## Sending commands

With either option, wait for the `ready` event, then post commands and match the replies by `id`:

```js
let seq = 0;
const pending = new Map();

function send(type, payload) {
  return new Promise((resolve, reject) => {
    const id = `cmd-${++seq}`;
    pending.set(id, { resolve, reject });
    frame.contentWindow.postMessage({ geonbi: 1, id, type, payload }, APP);
  });
}

window.addEventListener('message', (e) => {
  if (e.origin !== APP || e.source !== frame.contentWindow || e.data?.geonbi !== 1) return;
  const { id, type, payload } = e.data;
  if (type === 'result' && pending.has(id)) {
    const p = pending.get(id);
    pending.delete(id);
    payload.ok ? p.resolve(payload.data) : p.reject(payload.error);
  }
});

// after `ready`:
const layers = await send('getLayers');
```

:::warning Always check `event.origin` and `event.source`
Ignore every message that is not from your GEOnBI origin **and** from your iframe's window. Always pass the GEOnBI origin as the `postMessage` target. Never pass `'*'`.
:::
