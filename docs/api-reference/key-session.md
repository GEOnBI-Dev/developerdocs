---
sidebar_position: 3
title: POST embed/keys/session
---

# `POST /api/v1/embed/keys/session`

The API-key embed handshake. It turns a key and the embedding page's origin into a session for one map, or for a Share-dialog embed when `embedId` is given.

**Auth:** anonymous. The key goes in the `X-Geonbi-Key` header.

## Request

```http
POST /api/v1/embed/keys/session
X-Geonbi-Key: gk_live_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
Content-Type: application/json

{
  "mapId": "3f0c…",
  "parentOrigin": "https://www.your-site.com"
}
```

| Field | Type | Description |
|---|---|---|
| `mapId` | GUID | The map to open. The key must cover it (listed, or an All-maps key). Ignored when `embedId` is set. |
| `embedId` | string | Optional. A Share-dialog embed (`emb_…`) to unlock. The embed must be active, the key must cover the embed's map in the same organization, and `parentOrigin` must be allowed by both the embed and the key. |
| `parentOrigin` | string | The embedding page's origin, as the browser reported it to the iframe (`event.origin`) |

## Responses

**200 OK**

```json
{
  "mapId": "3f0c…",
  "workspaceId": "a91e…",
  "name": "Flood monitoring",
  "permissions": ["view", "layers"],
  "allowedDomains": ["https://www.your-site.com"],
  "shareToken": "gk_live_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx.3f0c…",
  "embedId": null
}
```

With `embedId`, `permissions` is `view` (plus `layers` if the key has it), `embedId` is echoed back, and `shareToken` is `{embedId}.{key}`.

`shareToken` (`{key}.{mapId}`, or `{embedId}.{key}`) is what the embedded map sends as `?shareToken=` on its later requests (map data, tiles, files, annotation writes). Each of those requests is checked again by origin.

| Status | `code` | When |
|---|---|---|
| 400 | `invalid` | Neither `mapId` nor `embedId` was given |
| 401 | `unauthorized` | The header is missing, or the key is invalid, disabled, or expired |
| 403 | `forbidden` | `parentOrigin` is missing, or is not allowed by the key (or, with `embedId`, by the embed) |
| 404 | `not_found` | The map is not covered by the key, or the embed is unknown, disabled, or in another organization |
| 410 | `not_found` | With `embedId`: the embed has expired |
