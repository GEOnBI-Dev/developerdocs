---
sidebar_position: 3
title: Examples
---

# Examples

All examples assume:

```html
<div id="map" style="height: 500px"></div>
<script src="https://app.example.com/sdk/embed.js"></script>
```

and a key with the permissions noted on each example.

## Your own layer switcher (`layers`)

```js
const map = await GeonbiEmbed.mount('#map', { apiKey: KEY, mapId: MAP_ID });
const list = document.getElementById('layers');

for (const layer of await map.getLayers()) {
  const box = Object.assign(document.createElement('input'), { type: 'checkbox', checked: layer.visible });
  box.onchange = () => map.setLayerVisible(layer.id, box.checked);
  box.dataset.layerId = layer.id;
  list.append(box, ` ${layer.name}`, document.createElement('br'));
}

// Keep the checkboxes in sync when the user toggles layers inside the map.
map.on('layer:visibility', ({ layerId, visible }) => {
  const box = list.querySelector(`[data-layer-id="${layerId}"]`);
  if (box) box.checked = visible;
});
```

## Let users drop a point (`annotate`)

```js
const map = await GeonbiEmbed.mount('#map', {
  apiKey: KEY,
  mapId: MAP_ID,
  user: { id: currentUser.id, name: currentUser.name },
});

document.getElementById('report').onclick = () => map.startDrawing('point');

map.on('annotation:created', async ({ feature }) => {
  await map.stopDrawing();
  await fetch('/my-backend/reports', { method: 'POST', body: JSON.stringify(feature) });
});
```

## Add an annotation from your data (`annotate`)

```js
const saved = await map.addAnnotation({
  type: 'Feature',
  geometry: { type: 'Point', coordinates: [106.8456, -6.2088] },
  properties: { name: 'Site A', description: 'Inspection due', color: '#e11d48', ticket: 'OPS-142' },
});
console.log('annotation id', saved.id); // `ticket` is kept as a custom property
```

## Fly to a record when it is clicked in your table (view)

```js
row.onclick = () => map.flyTo([record.lng, record.lat], 16);
```

## Highlight a table row when an annotation is selected (view)

```js
map.on('annotation:selected', ({ id }) => {
  document.querySelectorAll('tr.selected').forEach((r) => r.classList.remove('selected'));
  if (id) document.querySelector(`tr[data-annotation-id="${id}"]`)?.classList.add('selected');
});
```

## React

```tsx
import { useEffect, useRef } from 'react';

export function GeonbiMap({ apiKey, mapId }: { apiKey: string; mapId: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: any;
    let cancelled = false;
    window.GeonbiEmbed.mount(ref.current!, { apiKey, mapId }).then((m) => {
      if (cancelled) m.destroy();
      else map = m;
    }).catch((err) => console.error('GEOnBI embed failed', err.code, err.message));
    return () => {
      cancelled = true;
      map?.destroy();
    };
  }, [apiKey, mapId]);

  return <div ref={ref} style={{ height: 500 }} />;
}
```

Load `embed.js` once (for example with Next.js `<Script src=... strategy="afterInteractive" />`) before the component mounts.
