---
sidebar_position: 3
title: Create an iframe embed
---

# Create an iframe embed

An embed gives you a copy-paste snippet for one map, with its own allowed websites, layer selection, display options, and expiry. You need the right to **manage members** on the map. That is the same right that controls who the map is shared with.

:::info An embed only opens with an API key
The snippet has an empty key placeholder. The website owner must fill in a tenant API key (`gk_live_…`) that **covers this map** (listed, or an "All maps" key) and **allows their domain**. A tenant admin issues keys: see [Create an API key](./create-api-key.md). The Share dialog shows which active keys cover the map, or warns you when none does.
:::

## Steps

1. Open the map and click **Share**.
2. In **Embed on a website**, create a new embed:
   - **Name**: for your own reference.
   - **Allowed domains**: the sites that may show the map. See [Allowed domains](../embedding/allowed-domains.md).
   - **Layers**: all layers (including layers added later), or a fixed selection.
   - **Display options**: map title bar, layer list, annotations, legend, and an optional initial view.
   - **Expiry**: 4 hours, 1 day, 7 days, 1 month, 6 months, or no expiration.
3. Open **Get code** and choose a snippet.

**HTML iframe**: no JavaScript needed. Replace `YOUR_API_KEY`:

```html
<iframe
  src="https://app.example.com/embed/emb_AbCdEfGh1234?key=YOUR_API_KEY"
  width="100%" height="500"
  style="border:0" loading="lazy" allowfullscreen></iframe>
```

**JavaScript SDK**: the key is sent to the map by message and never appears in a URL. Your page can also control the map. See the [SDK reference](../sdk/reference.md).

```html
<div id="geonbi-map" style="height:500px"></div>
<script src="https://app.example.com/sdk/embed.js"></script>
<script>
  GeonbiEmbed.mount("#geonbi-map", {
    embedId: "emb_AbCdEfGh1234",
    apiKey: "", // your API key (gk_live_…)
  });
</script>
```

The page must be on a domain allowed by **both** the embed and the key.

{/* TODO: screenshot of the Embed on a website section */}

## Managing embeds

In the same Share dialog section you can:

- turn an embed on or off,
- change its expiry,
- delete it.

When an embed is disabled, deleted, or expired, the iframe stops showing the map. See [Iframe embeds](../embedding/iframe-embeds.md) for how this works.
