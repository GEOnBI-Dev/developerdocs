---
sidebar_position: 4
title: GET embeds/{embedId}/frame-policy
---

# `GET /api/v1/embeds/{embedId}/frame-policy`

Returns the frame policy for a Share-dialog embed (`emb_…`). The web app calls this for every `/embed/{embedId}` document, to set its CSP. It returns no map data: the map itself only opens after the [key session](./key-session.md) succeeds.

**Auth:** anonymous. The embed id is public by design.

## Parameters

| Name | In | Type | Description |
|---|---|---|---|
| `embedId` | path | string | `emb_` followed by 12 base62 characters |
| `host` | query | string | Optional. The host the embed page was served on. If it names a tenant subdomain, it must belong to the embed's own tenant. |

## Responses

**200 OK**

```json
{
  "mapId": "3f0c…",
  "workspaceId": "a91e…",
  "allowedDomains": ["https://www.your-site.com"],
  "frameAncestors": "'self' https://www.your-site.com"
}
```

| Status | When |
|---|---|
| 404 | The embed is unknown or disabled, or it was requested on another tenant's subdomain |
| 410 | The embed has expired |
