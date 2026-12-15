---
sidebar_position: 1
title: Share-dialog embeds (emb_…)
---

# Share-dialog embeds

A Share-dialog embed packages one map for another site: allowed websites, layer selection, display options, and expiry. It only opens with a **tenant API key** that covers the map and allows the website's domain.

```
https://app.example.com/embed/emb_AbCdEfGh1234?key=gk_live_…
```

or with the SDK: `GeonbiEmbed.mount('#map', { embedId: 'emb_…', apiKey: 'gk_live_…' })`.

## What has to match

| Check | Where it is set |
|---|---|
| Embed is enabled and not expired | Share dialog |
| Key is enabled and not expired | Tenant management → API keys |
| Key covers the embed's map (listed, or **All maps**) | Tenant management → API keys |
| The page's origin is allowed by the **embed** and by the **key** | Both |

If any check fails, the map does not load. Without a key, the iframe shows "This map needs an API key".

## What the embedded map shows

You choose these when you create the embed:

| Option | Default | Effect |
|---|---|---|
| Layers | All layers | All layers, including ones added later, or only the layers you select (up to 100) |
| Map title bar | On | The map name bar at the top |
| Layer list | On | The layer panel that visitors use to toggle layers |
| Annotations | On | The map's drawings and markers |
| Legend | On | The legend, still subject to the map's own legend settings |
| Initial view | Map default | Use the map's default view, or the view you are looking at when you save |

Embedded maps are always **view only**. Visitors can pan, zoom, and toggle layers (if the layer list is on), but they cannot edit. With the SDK, your page can also move the camera, read layers and annotations, and toggle layers when the key has the **Toggle layers** permission. The **Annotate** permission does not apply to Share-dialog embeds.

Private maps can be embedded: the key is the gate.

## Size

The share dialog generates either a responsive snippet (`width="100%"` with a fixed height) or a fixed-size one. You can also adjust the attributes yourself:

```html
<iframe src="https://app.example.com/embed/emb_AbCdEfGh1234?key=gk_live_…"
        width="800" height="600" style="border:0" loading="lazy" allowfullscreen></iframe>
```

The embed page removes `?key=` from its address bar immediately and keeps the key in memory only. With the SDK the key never appears in a URL.

## Expiry and status

| State | What the iframe shows |
|---|---|
| Active | The map |
| Disabled or deleted | "This map is unavailable." |
| Expired | "This embedded map has expired." The frame-policy API returns `410 Gone`. |

Expiry presets: `4h`, `1d`, `7d`, `1m`, `6m`, `never`. You can change an embed's expiry at any time, and the new value is counted from the moment you change it. Disabling, rotating, or expiring the **key** also stops the embed immediately.

## White-label hosts

If your organization uses its own subdomain (for example `acme.app.example.com`), use that host in the snippet. An embed is refused on **another** organization's subdomain. The main host and hosts without a tenant subdomain always work.

## Need annotations?

To let users draw and edit annotations, open the map directly with an API key (`mapId` instead of `embedId`) that has the **Annotate** permission. See the [SDK reference](../sdk/reference.md).
