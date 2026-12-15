---
sidebar_position: 1
title: SDK reference
---

# Embed SDK reference

```html
<script src="https://app.example.com/sdk/embed.js"></script>
```

The script defines the global `window.GeonbiEmbed`. It uses protocol version **1** and has no dependencies. It works in all evergreen browsers.

## `GeonbiEmbed.mount(target, options)` → `Promise<EmbedMap>`

Creates the map iframe inside `target` and resolves when the map reports `ready`.

| Option | Type | Required | Description |
|---|---|---|---|
| `apiKey` | `string` | ✅ | Your `gk_live_…` key. It is sent to the iframe by `postMessage`, never in the URL. |
| `mapId` | `string` | one of | The map's GUID. The key must cover it (listed, or an All-maps key). |
| `embedId` | `string` | one of | A Share-dialog embed (`emb_…`) instead of a bare map. The embed's layers and display options apply, and the session is view-only, plus layers if the key has **Toggle layers**. |
| `user` | `{ id?: string; name?: string }` | | An optional label for the person using your page. GEOnBI does not verify it. |
| `origin` | `string` | | Your GEOnBI origin. Defaults to the origin `embed.js` was loaded from. |
| `height` | `string` | | CSS height of the iframe. Default `100%`, so give the container a height. |
| `title` | `string` | | The iframe's accessible title. Default `"GeoNBI map"`. |
| `timeoutMs` | `number` | | How long to wait for `ready`. Default `20000`. |

Pass exactly one of `mapId` or `embedId`. `target` is a CSS selector or an element. `mount` rejects at once if `apiKey` or both `mapId` and `embedId` are missing, or if the target is not found. It **rejects** if the handshake fails (bad key, wrong domain, map not on the key) or times out. When it rejects, the iframe is removed.

## `EmbedMap`

Every command method returns a Promise. It resolves with the command's data, or rejects with an `Error` that has a `.code` (see [Errors](#errors)).

### Layers

| Method | Permission | Resolves with |
|---|---|---|
| `getLayers()` | view | `EmbedLayerInfo[]` |
| `setLayerVisible(layerId, visible)` | **layers** | `undefined` |

```ts
interface EmbedLayerInfo {
  id: string;
  name: string;
  kind: 'vector' | 'raster' | 'external';
  visible: boolean;
}
```

### Annotations

Annotations are exchanged as GeoJSON `Feature`s. The `id` is the annotation id, and `properties.annotationType` holds the stored kind (`Marker`, `Polyline`, `Polygon`, `Circle`, …). A circle travels as a `Point`.

| Method | Permission | Resolves with |
|---|---|---|
| `getAnnotations()` | view | `FeatureCollection` |
| `addAnnotation(feature)` | **annotate** | the saved `Feature` (with its new `id`) |
| `updateAnnotation(id, feature)` | **annotate** | the saved `Feature` |
| `deleteAnnotation(id)` | **annotate** | `undefined` |
| `startDrawing(type)` | **annotate** | `undefined`. Puts the map in draw mode: `'point'`, `'line'`, or `'polygon'`. |
| `stopDrawing()` | **annotate** | `undefined` |

On write, a feature must be a GeoJSON `Feature` with a `Point`, `LineString`, or `Polygon` geometry. The properties `name`, `description`, `color`, and `fillColor` set the annotation's label and style. Any other properties are stored as custom properties. Properties that start with `_`, and `annotationType`, are ignored.

Annotations created through an API key are saved **as the map's owner**.

### Camera

| Method | Permission | Notes |
|---|---|---|
| `flyTo(center, zoom?)` | view | `center` is `[lng, lat]` |
| `fitBounds(bounds)` | view | `bounds` is `[west, south, east, north]` |

### Events

```js
map.on('view:changed', (view) => { /* … */ });
map.off('view:changed', handler); // or map.off('view:changed') to remove all handlers
```

| Event | Payload |
|---|---|
| `ready` | `{ mapId, name, permissions }`. Already fired when `mount` resolves. |
| `layer:visibility` | `{ layerId, visible }` |
| `annotation:created` | `{ feature }` |
| `annotation:updated` | `{ feature }` |
| `annotation:deleted` | `{ id }` |
| `annotation:selected` | `{ id }`. `id` is `null` when the selection is cleared. |
| `view:changed` | `{ center: [lng, lat], zoom, bounds: [w, s, e, n] \| null }` |
| `error` | `{ code, message }` |

Events fire for changes made through the SDK **and** for changes the user makes in the map.

### Low level

- `map.send(type, payload)`: sends any [protocol](./protocol.md) command.
- `map.destroy()`: removes the iframe and listeners, and rejects pending commands.
- `map.iframe`: the iframe element.

## Errors

| `code` | Meaning |
|---|---|
| `unauthorized` | Missing, invalid, disabled, or expired key |
| `forbidden` | The page's origin is not allowed, or the key lacks the command's permission |
| `not_found` | The map is not covered by the key, the embed is disabled, expired or deleted, or the map does not exist |
| `invalid` | Bad payload, unknown command, timeout, or the embed was destroyed |

## TypeScript

`embed.js` ships no `.d.ts`. You can declare the parts you use:

```ts
declare global {
  interface Window {
    GeonbiEmbed: {
      mount(target: string | HTMLElement, options: {
        apiKey: string; mapId?: string; embedId?: string;
        user?: { id?: string; name?: string } | null;
        origin?: string; height?: string; title?: string; timeoutMs?: number;
      }): Promise<GeonbiMap>;
      version: 1;
    };
  }
}

export interface GeonbiMap {
  send(type: string, payload?: unknown): Promise<unknown>;
  on(event: string, handler: (payload: any) => void): GeonbiMap;
  off(event: string, handler?: (payload: any) => void): GeonbiMap;
  getLayers(): Promise<{ id: string; name: string; kind: string; visible: boolean }[]>;
  setLayerVisible(layerId: string, visible: boolean): Promise<void>;
  getAnnotations(): Promise<GeoJSON.FeatureCollection>;
  addAnnotation(feature: GeoJSON.Feature): Promise<GeoJSON.Feature>;
  updateAnnotation(id: string, feature: GeoJSON.Feature): Promise<GeoJSON.Feature>;
  deleteAnnotation(id: string): Promise<void>;
  startDrawing(type: 'point' | 'line' | 'polygon'): Promise<void>;
  stopDrawing(): Promise<void>;
  flyTo(center: [number, number], zoom?: number): Promise<void>;
  fitBounds(bounds: [number, number, number, number]): Promise<void>;
  destroy(): void;
}
```
