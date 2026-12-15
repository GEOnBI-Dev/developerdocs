---
sidebar_position: 2
title: GET embed/keys/frame-policy
---

# `GET /api/v1/embed/keys/frame-policy`

Returns the origins allowed to frame an API-key embed of a map. The web app calls this for every `/embed/maps/{mapId}` document and turns the result into the CSP `frame-ancestors` header.

**Auth:** anonymous.

## Query parameters

| Name | Type | Required | Description |
|---|---|---|---|
| `mapId` | GUID | ✅ | The map |
| `key` | string | | A `gk_live_…` key. If present, the policy contains **that key's** domains. If absent (the SDK case, where the key arrives later by message), the policy is the union of the domains of every active key that covers the map (listed, or All maps). Each keyed request is still checked against its own key's domains. |

## Responses

**200 OK**

```json
{
  "mapId": "3f0c…",
  "allowedDomains": ["https://www.your-site.com", "https://*.your-site.com"],
  "frameAncestors": "'self' https://www.your-site.com https://*.your-site.com"
}
```

| Status | `code` | When |
|---|---|---|
| 401 | `unauthorized` | `key` was given and is invalid, disabled, or expired |
| 404 | `not_found` | The map is not covered by the key, or (without `key`) no active key covers the map |
