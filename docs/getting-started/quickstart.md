---
sidebar_position: 1
title: Quickstart
---

# Quickstart: an interactive map in 5 minutes

This puts a GEOnBI map on your page with the Embed SDK, lists its layers, and logs new annotations.

## 1. Get an API key

Ask a tenant admin to [create an API key](./create-api-key.md) that has:

- your site's origin (for example `https://www.your-site.com`) under **Allowed domains**,
- the map you want under **Maps** (or **All maps**). Private maps work too.
- the permissions you need: **Toggle layers** and/or **Annotate**. View access is always included.

You will receive a key like `gk_live_AbCd…` and the map's id (a GUID).

:::tip Developing locally
`http://localhost:<port>` is accepted as an allowed domain, so you can test before deploying.
:::

## 2. Add the SDK and a container

```html
<div id="map" style="height: 500px"></div>

<script src="https://app.example.com/sdk/embed.js"></script>
```

Load `embed.js` **from your GEOnBI address**. The SDK uses the address it was loaded from as the map's origin.

## 3. Mount the map

```html
<script>
  (async () => {
    const map = await GeonbiEmbed.mount('#map', {
      apiKey: 'gk_live_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
      mapId: '00000000-0000-0000-0000-000000000000',
    });

    const layers = await map.getLayers();
    console.log('Layers:', layers);

    map.on('annotation:created', ({ feature }) => {
      console.log('New annotation', feature);
    });
  })().catch((err) => console.error(err.code, err.message));
</script>
```

`mount()` resolves when the map has loaded and sent `ready`. It rejects with an error that has a `code` property: `unauthorized`, `forbidden`, `not_found`, or `invalid`.

## 4. Check it

Open your page from an allowed origin. The map should render, and the browser console should print the layer list.

If you see an error, check:

| Error code | Usual cause |
|---|---|
| `unauthorized` | Wrong key, disabled key, or expired key |
| `forbidden` | The page's origin is not in the key's **Allowed domains** (watch for `www.` and the port), or the key is missing a permission for the command you sent |
| `not_found` | The map is not covered by the key, or the embed is disabled or deleted |
| `invalid` | Bad command payload, or the map did not respond within 20 s |

## Next steps

- [SDK reference](../sdk/reference.md): every method and event.
- [Examples](../sdk/examples.md): drawing, syncing a sidebar, and fitting to data.
