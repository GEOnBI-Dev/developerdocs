---
sidebar_position: 1
title: Security model
---

# Security model

Embedding puts a credential in a public web page, so GEOnBI makes these credentials **useless anywhere except where you allow them**.

## Iframe embeds (`emb_…`)

- The embed id is **public by design**: it sits in your HTML.
- Each embed page is served with `Content-Security-Policy: frame-ancestors 'self' <allowed domains>`, so browsers refuse to show it inside any other site.
- Access is checked on **every request**: enabled, not expired, and the layer is within the embed's layer scope.
- An embed is treated as a **view-only share** of the map, so every existing share check applies.
- An embed id is refused on another organization's white-label subdomain.

## API keys (`gk_live_…`)

A key is a **browser key, not a secret**: your visitors' browsers always receive it. It is protected by what it is locked to:

| Lock | Enforced where |
|---|---|
| **Allowed domains** | CSP `frame-ancestors` on the embed page; the session handshake checks the parent origin; and every keyed API request is checked against `Origin`/`Referer` |
| **Maps** | Only the listed maps, and only while they are **public** |
| **Permissions** | `view` always; `layers` and `annotate` are opt-in, and are checked per command in the iframe and per request on the server |
| **Expiry and enabled switch** | Checked on every request |

Inside the iframe, the key is held **in memory only**. It is never in `localStorage` and never in a page URL that is sent to the server. If you use `?key=`, it is removed from the address bar at once. When the page reloads, the session is gone and the SDK sends the key again.

Only a **SHA-256 hash** of each key is stored. The full key is shown once, when it is created or rotated.

### The "our origin" rule

The map inside the iframe runs on GEOnBI's own origin, so its API calls come from GEOnBI's origin. The API accepts keyed requests that come either from an **allowed domain** or from **GEOnBI's own origins**. A script on any other website that tries to call the API with a leaked key is rejected with `403 forbidden`, because browsers set `Origin`/`Referer` themselves.

:::caution
The origin rule protects against use **in browsers**. A server-side script can forge headers, so treat a leaked key as you would any leaked credential: [rotate it](../getting-started/create-api-key.md#managing-keys). Only list maps that you are comfortable making public.
:::

## postMessage hygiene

- The map accepts commands only from `window.parent`, and only at the origin that passed the handshake.
- The map sends replies and events only to that origin, never to `'*'`.
- The SDK accepts messages only from its own iframe at the GEOnBI origin. Do the same if you [skip the SDK](../embedding/raw-iframe-with-key.md).
