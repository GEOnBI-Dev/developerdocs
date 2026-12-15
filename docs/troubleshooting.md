---
title: Troubleshooting
description: Fixes for the common reasons an embedded GEOnBI map does not load.
---

# Troubleshooting

Start with the browser's developer tools. The **Console** shows CSP and SDK errors. The **Network** tab shows the `embed/keys/session` request and its JSON error body.

## The frame is blank, or says "refused to connect"

The browser blocked the frame because of the CSP `frame-ancestors` header. The console names the blocked origin, for example:

```text
Refused to frame 'https://app.example.com/' because an ancestor violates the following
Content Security Policy directive: "frame-ancestors 'self' https://www.your-site.com".
```

Add your page's **exact** origin to the allowed domains. For a Share-dialog embed, add it to the embed **and** the key. Check these details:

- `https://your-site.com` does not cover `https://www.your-site.com`.
- `https://*.your-site.com` does not cover the bare `https://your-site.com`.
- A non-default port must be listed (`http://localhost:5173`).
- Real hosts must use `https`. `http` is accepted only for `localhost` and `127.0.0.1`.

See [Allowed domains](./embedding/allowed-domains.md).

## The iframe says "This map needs an API key"

You opened a Share-dialog embed without a key. Add `?key=gk_live_…` to the iframe URL, or use the SDK with `apiKey`. Every embed needs a tenant API key: see [Create an API key](./getting-started/create-api-key.md).

## `mount()` rejects

The error has a `code`:

| `code` | Usual cause | Fix |
|---|---|---|
| `unauthorized` | The key is mistyped, disabled, expired, or was rotated | Check the key in **Tenant management → API keys**. After a rotation, use the new key string. |
| `forbidden` | The page's origin is not in the key's allowed domains, or, for an embed, not in the embed's allowed domains | Add the origin to both lists. Compare it character for character. |
| `not_found` | The key does not cover the map, the map was deleted, or the embed is disabled, deleted, or in another organization | Add the map to the key, or switch on **All maps**. Check the embed in the map's **Share** dialog. |
| `not_found` (HTTP 410) | The embed has expired | Change the embed's expiry in the **Share** dialog |
| `invalid` | The map did not answer within `timeoutMs` (20 s by default), `embed.js` was loaded from a different host than the map, or the payload was bad | See below |

### `invalid`: "The map did not respond in time"

- **Load `embed.js` from your GEOnBI address.** The SDK uses the origin of the script as the map's origin. If you host a copy of `embed.js` yourself, pass `origin: 'https://app.example.com'` to `mount`.
- **The container has no height.** The iframe is `height: 100%` by default. Give the container a height (`style="height:500px"`) or pass `height: '500px'`.
- **The frame was blocked by CSP.** In this case the iframe never answers. Check the console for a `frame-ancestors` error.
- **The network is slow.** Raise `timeoutMs`.

## A command rejects with `forbidden`

The key does not have the command's permission:

| Command | Needs |
|---|---|
| `setLayerVisible` | **Toggle layers** |
| `addAnnotation`, `updateAnnotation`, `deleteAnnotation`, `startDrawing`, `stopDrawing` | **Annotate**, and the map must be opened by `mapId` |

Share-dialog embeds (`embedId`) are always view-only. **Annotate** does not apply to them, even when the key has it.

## It works locally but not in production (or the other way around)

Allowed domains are exact origins. Add every origin the page runs on: `http://localhost:3000`, your staging host, and your production host.

## It works on the main host but not on our white-label subdomain

An embed id is refused on **another** organization's subdomain. Use the main host, or your own organization's subdomain, in the iframe `src` and in the `embed.js` URL.

## The map loads, then stops working

Something changed on the GEOnBI side, and it applies on the next request:

- the key was disabled, rotated, expired, or deleted,
- the map was removed from the key,
- the embed was disabled, deleted, or expired,
- your origin was removed from an allowed-domains list.

Reloading the page shows the current error.

## Still stuck?

Send your GEOnBI admin:

- the page URL and its origin,
- the key prefix (`gk_live_AbCd`, shown in the key list). Never send the whole key.
- the embed id (`emb_…`) or map id,
- the response body of the failing `embed/keys/session` request from the Network tab.
