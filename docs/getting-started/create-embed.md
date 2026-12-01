---
sidebar_position: 3
title: Create an iframe embed
---

# Create an iframe embed

An iframe embed gives you a copy-paste `<iframe>` snippet for one map. You don't write any code, and the map is view only. You need the right to **manage members** on the map. That is the same right that controls who the map is shared with.

## Steps

1. Open the map and click **Share**.
2. In **Embed on a website**, create a new embed:
   - **Name**: for your own reference.
   - **Allowed domains**: the sites that may show the map. See [Allowed domains](../embedding/allowed-domains.md).
   - **Layers**: all layers (including layers added later), or a fixed selection.
   - **Display options**: map title bar, layer list, annotations, legend, and an optional initial view.
   - **Expiry**: 4 hours, 1 day, 7 days, 1 month, 6 months, or no expiration.
3. Copy the generated snippet into your page:

```html
<iframe
  src="https://app.example.com/embed/emb_AbCdEfGh1234"
  width="100%" height="500"
  style="border:0" loading="lazy" allowfullscreen></iframe>
```

The snippet contains only the public embed id (`emb_` followed by 12 characters). It contains no key or secret.

{/* TODO: screenshot of the Embed on a website section */}

## Managing embeds

In the same Share dialog section you can:

- turn an embed on or off,
- change its expiry,
- delete it.

When an embed is disabled, deleted, or expired, the iframe stops showing the map. See [Iframe embeds](../embedding/iframe-embeds.md) for how this works.
