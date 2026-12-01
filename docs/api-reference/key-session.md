---
sidebar_position: 3
title: POST embed/keys/session
---

# `POST /api/v1/embed/keys/session`

The API-key embed handshake. It turns a key and the embedding page's origin into a session for one map.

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
| `mapId` | GUID | The map to open. It must be one of the key's maps and must be public. |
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
  "shareToken": "gk_live_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx.3f0c…"
}
```

`shareToken` (`{key}.{mapId}`) is what the embedded map sends as `?shareToken=` on its later requests (map data, tiles, files, annotation writes). Each of those requests is checked again by origin.

| Status | `code` | When |
|---|---|---|
| 401 | `unauthorized` | The header is missing, or the key is invalid, disabled, or expired |
| 403 | `forbidden` | `parentOrigin` is missing or is not in the key's allowed domains |
| 404 | `not_found` | The map is not on the key, or it is no longer public |
