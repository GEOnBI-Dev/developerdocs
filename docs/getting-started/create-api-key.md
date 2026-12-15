---
sidebar_position: 2
title: Create an API key
---

# Create an API key

API keys (`gk_live_…`) let a website use the [Embed SDK](../sdk/reference.md). Only users who can **edit tenant settings** can manage keys.

## Steps

1. In GEOnBI, open **Tenant management** and go to the **API keys** tab.
2. Click **New API key** and fill in:

   | Field | Notes |
   |---|---|
   | **Name** | For your own reference, e.g. "Public website". |
   | **Allowed domains** | The origins that may use the key, one per line. See [Allowed domains](../embedding/allowed-domains.md). |
   | **Maps** | The maps the key can open: pick up to 100 maps (public or private), or switch on **All maps (including maps created later)**. |
   | **Permissions** | View is always on. **Toggle layers**: the host can show/hide layers. **Annotate**: the host and its users can create, edit, and delete annotations. Annotations are saved as the map's owner. |
   | **Expires (optional)** | Leave empty for a key that never expires. |

:::warning "All maps" keys
An all-maps key can open **every** map in your organization, private ones included, from its allowed domains, including maps created after the key. Use it only for a site that really needs all of them, and keep its domain list tight.
:::

3. Save. The full key is shown **once** in the **Copy your API key** dialog. Copy it now. GEOnBI stores only a hash of the key and cannot show it to you again.

{/* TODO: screenshot of the New API key dialog */}

## Managing keys

The list shows each key's prefix (`gk_live_AbCd`), domains, maps, permissions, expiry, and status (**Active**, **Disabled**, or **Expired**).

- **Enable/disable**: takes effect on the next request. Embedded maps using the key stop loading.
- **Edit**: change domains, maps (or All maps), permissions, or expiry. The key string stays the same.

The same key also unlocks [Share-dialog embeds](./create-embed.md) of any map it covers.
- **Rotate**: issues a new key string and invalidates the old one immediately. Update your site before you rotate, or expect downtime.
- **Delete**: removes the key permanently.

:::info An API key is a browser key, not a secret
The key always ends up in your visitors' browsers. What makes it safe is what it is locked to: allowed domains, the listed maps, permissions, expiry, and the enabled switch. All of these are checked on every request. See [Security model](../concepts/security-model.md).
:::
