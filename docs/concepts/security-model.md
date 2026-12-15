---
sidebar_position: 1
title: Security model
---

# Security model

Embedding puts a credential in a public web page, so GEOnBI makes these credentials **useless anywhere except where you allow them**.

## Share-dialog embeds (`emb_…`)

- The embed id is **public by design**, and **on its own it opens nothing**. A map only loads when a tenant API key unlocks the embed.
- Each embed page is served with `Content-Security-Policy: frame-ancestors 'self' <embed's allowed domains>`, so browsers refuse to show it inside any other site.
- The handshake requires the embed and the key to be active, the key to cover the embed's map in the same organization, and the parent page's origin to be allowed by **both** the embed and the key.
- After the handshake the iframe uses `{embedId}.{key}` as its share token, held in memory only. **Every request** re-checks the embed (enabled, not expired, layer scope) and the key (enabled, not expired, covers the map, caller's domain).
- An unlocked embed is a **view-only share** of the map. Toggling layers needs the key's `layers` permission. Annotating is never allowed through an embed.
- An embed id is refused on another organization's white-label subdomain.

## API keys (`gk_live_…`)

A key is a **browser key, not a secret**: your visitors' browsers always receive it. It is protected by what it is locked to:

| Lock | Enforced where |
|---|---|
| **Allowed domains** | CSP `frame-ancestors` on the embed page; the session handshake checks the parent origin; and every keyed API request is checked against `Origin`/`Referer` |
| **Maps** | Only the listed maps, or every map of the organization for an **All maps** key. Private maps included: the key is the gate. |
| **Permissions** | `view` always; `layers` and `annotate` are opt-in, and are checked per command in the iframe and per request on the server |
| **Expiry and enabled switch** | Checked on every request |

Inside the iframe, the key is held **in memory only**. It is never in `localStorage` and never in a page URL that is sent to the server. If you use `?key=`, it is removed from the address bar at once. When the page reloads, the session is gone and the SDK sends the key again.

Only a **SHA-256 hash** of each key is stored. The full key is shown once, when it is created or rotated.

### The "our origin" rule

The map inside the iframe runs on GEOnBI's own origin, so its API calls come from GEOnBI's origin. The API accepts keyed requests that come either from an **allowed domain** or from **GEOnBI's own origins**. A script on any other website that tries to call the API with a leaked key is rejected with `403 forbidden`, because browsers set `Origin`/`Referer` themselves.

:::caution
The origin rule protects against use **in browsers**. A server-side script can forge headers, so treat a leaked key as you would any leaked credential: [rotate it](../getting-started/create-api-key.md#managing-keys). Give a key only the maps a site needs. An **All maps** key exposes every map, including private ones and maps created later.
:::

## postMessage hygiene

- The map accepts commands only from `window.parent`, and only at the origin that passed the handshake.
- The map sends replies and events only to that origin, never to `'*'`.
- The SDK accepts messages only from its own iframe at the GEOnBI origin. Do the same if you [skip the SDK](../embedding/raw-iframe-with-key.md).
