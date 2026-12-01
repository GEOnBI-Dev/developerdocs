---
slug: /
sidebar_position: 1
title: Introduction
---

# GEOnBI Developer Portal

GEOnBI lets you put a live map from your organization's workspace inside your own website or app. There are two ways to do it.

| | **Iframe embed** (`emb_…`) | **API key + Embed SDK** (`gk_live_…`) |
|---|---|---|
| Who sets it up | A map admin, from the map's **Share** dialog | A tenant admin, from **Tenant settings → API keys** |
| What you paste | One `<iframe>` snippet | `<script src=".../sdk/embed.js">` and a few lines of JavaScript |
| Which maps | One map per embed | Up to 100 **public** maps per key |
| Interaction | View only (pan/zoom, optional layer list and legend) | Read layers and annotations, toggle layers, draw and edit annotations, move the camera, listen to events |
| Code needed | None | JavaScript |

Both options are **locked to the websites you list** (allowed domains). Both can expire, and both can be switched off at any time.

## Where to start

- **You just want a map on a page**: [Create an iframe embed](./getting-started/create-embed.md).
- **You want to control the map from your code**: [Quickstart](./getting-started/quickstart.md), then the [Embed SDK reference](./sdk/reference.md).
- **You are building a non-JavaScript client or want to see the wire format**: [Message protocol](./sdk/protocol.md).
- **You are reviewing the security model**: [Security model](./concepts/security-model.md).

## Conventions in these docs

- `https://app.example.com` stands for your GEOnBI address: either the main app host or your organization's white-label subdomain.
- `https://www.your-site.com` stands for the website that embeds the map.
- API paths are written `/api/v1/...`. Version `v2` is accepted on the same paths.
