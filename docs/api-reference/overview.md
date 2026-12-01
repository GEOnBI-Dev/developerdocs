---
sidebar_position: 1
title: Overview
---

# API reference

These pages cover the **public, anonymous** HTTP endpoints that embedding relies on. You normally don't call them yourself: the GEOnBI embed pages and the SDK call them for you. They are documented here for debugging, for security review, and for custom integrations.

| Endpoint | Used by |
|---|---|
| [`GET /api/v1/embed/keys/frame-policy`](./key-frame-policy.md) | The `/embed/maps/{mapId}` page (API-key embeds), to build its CSP |
| [`POST /api/v1/embed/keys/session`](./key-session.md) | The API-key handshake |
| [`GET /api/v1/embeds/{embedId}/frame-policy`](./embed-frame-policy.md) | The `/embed/{emb_…}` page (iframe embeds), to build its CSP |

## Conventions

- **Base URL**: your GEOnBI API host. Paths are versioned as `/api/v1/...`, and `v2` is accepted on the same routes.
- **Errors**: the API-key endpoints return `{ "code": "...", "message": "..." }` with the HTTP status. The codes match the [protocol error codes](../sdk/protocol.md#error-codes).
- **API keys** go in the `X-Geonbi-Key` header, never in a query string, except for the frame-policy lookup.

:::note Management endpoints
Creating, rotating, and deleting keys and embeds is done in the GEOnBI app, which uses authenticated endpoints (`/api/v1/tenants/{tenantId}/api-keys`, `/api/v1/maps/{mapId}/embeds`). Those endpoints require a logged-in user session and are not part of the public developer API.
:::
