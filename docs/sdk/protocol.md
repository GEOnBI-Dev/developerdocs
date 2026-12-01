---
sidebar_position: 2
title: Message protocol
---

# Embed message protocol (v1)

The SDK is a thin wrapper over plain JSON messages sent with `window.postMessage` between your page (the **host**) and the map iframe. Any client that can post messages can use the protocol directly.

## Message shapes

```text
host → map   { geonbi: 1, id, type: <command>, payload }
map  → host  { geonbi: 1, id, type: "result", payload: { ok: true, data } }
map  → host  { geonbi: 1, id, type: "result", payload: { ok: false, error: { code, message } } }
map  → host  { geonbi: 1, type: <event>, payload }        // events carry no id
```

- `geonbi` is the protocol version. It is always `1`.
- `id` is any non-empty string you choose. The reply carries the same `id`.
- Messages are sent only to the exact origin on the other side. The map replies **only** to the parent origin that passed the handshake.

## Handshake

1. The host creates `<iframe src="https://app.example.com/embed/maps/{mapId}">`.
2. The host posts `init` with `{ apiKey, user? }`. It should retry every ~250 ms until it gets an answer, because the page may still be loading.
3. The map calls [`POST /api/v1/embed/keys/session`](../api-reference/key-session.md) with the key and the host's origin.
4. On success the map loads and emits `ready`. On failure it replies to `init` with `ok: false` and emits `error`.

Commands sent before `ready` are queued and run once the map is ready. Events start with `ready`. Anything that happens earlier is not sent.

## Commands

| `type` | `payload` | Permission | `data` on success |
|---|---|---|---|
| `init` | `{ apiKey: string, user?: { id?, name? } }` | none | `{ mapId, name, permissions }` |
| `getLayers` | none | view | `EmbedLayerInfo[]` |
| `setLayerVisible` | `{ layerId: string, visible: boolean }` | layers | none |
| `getAnnotations` | none | view | `FeatureCollection` |
| `addAnnotation` | `{ feature: Feature }` | annotate | `Feature` |
| `updateAnnotation` | `{ id: string, feature: Feature }` | annotate | `Feature` |
| `deleteAnnotation` | `{ id: string }` | annotate | none |
| `startDrawing` | `{ type: "point" \| "line" \| "polygon" }` | annotate | none |
| `stopDrawing` | none | annotate | none |
| `flyTo` | `{ center: [lng, lat], zoom?: number }` | view | none |
| `fitBounds` | `{ bounds: [west, south, east, north] }` | view | none |

`view` is always granted. `layers` and `annotate` come from the API key's permissions. A missing permission returns `forbidden`.

## Events

| `type` | `payload` |
|---|---|
| `ready` | `{ mapId, name, permissions }` |
| `layer:visibility` | `{ layerId, visible }` |
| `annotation:created` | `{ feature }` |
| `annotation:updated` | `{ feature }` |
| `annotation:deleted` | `{ id }` |
| `annotation:selected` | `{ id \| null }` |
| `view:changed` | `{ center, zoom, bounds }` |
| `error` | `{ code, message }` |

## Error codes

`unauthorized` · `forbidden` · `not_found` · `invalid`. HTTP 401/403/404 from the API map to the first three. Everything else maps to `invalid`.

## Versioning

Breaking changes will use a new `geonbi` version number. New commands, events, and optional payload fields may be added to version 1, so ignore message types you do not recognize.
