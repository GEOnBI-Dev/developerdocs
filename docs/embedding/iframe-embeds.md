---
sidebar_position: 1
title: Iframe embeds (emb_…)
---

# Iframe embeds

An iframe embed is the no-code way to show one map on another site.

```
https://app.example.com/embed/emb_AbCdEfGh1234
```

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

Embedded maps are always **view only**. Visitors can pan, zoom, and toggle layers (if the layer list is on), but they cannot edit.

## Size

The share dialog generates either a responsive snippet (`width="100%"` with a fixed height) or a fixed-size one. You can also adjust the attributes yourself:

```html
<iframe src="https://app.example.com/embed/emb_AbCdEfGh1234"
        width="800" height="600" style="border:0" loading="lazy" allowfullscreen></iframe>
```

## Expiry and status

| State | What the iframe shows |
|---|---|
| Active | The map |
| Disabled or deleted | "This map is unavailable." |
| Expired | "This embedded map has expired." The frame-policy API returns `410 Gone`. |

Expiry presets: `4h`, `1d`, `7d`, `1m`, `6m`, `never`. You can change an embed's expiry at any time, and the new value is counted from the moment you change it.

## White-label hosts

If your organization uses its own subdomain (for example `acme.app.example.com`), use that host in the snippet. An embed is refused on **another** organization's subdomain. The main host and hosts without a tenant subdomain always work.

## Need interaction?

Iframe embeds cannot be controlled from your page. To toggle layers from your own UI, draw annotations, or react to clicks, use an [API key with the Embed SDK](../sdk/reference.md).
