---
slug: /intro
sidebar_position: 1
title: Introduction
---

# GEOnBI Developer Portal

GEOnBI lets you put a live map from your organization's workspace inside your own website or app. There are two ways to do it.

| | **Share-dialog embed** (`emb_…` + key) | **API key on a map** (`gk_live_…`) |
|---|---|---|
| Who sets it up | A map admin creates the embed in the map's **Share** dialog. A tenant admin issues the key. | A tenant admin, from **Tenant management → API keys** |
| What you paste | An `<iframe>` with `?key=…`, or the SDK with `embedId` | The SDK with `mapId` (or an `<iframe>` with `?key=…`) |
| Which maps | One map per embed, with its own layer selection and display options | Up to 100 listed maps per key, or **all maps** of the organization |
| Interaction | View the map and toggle layers (if the key allows it). SDK: camera, layers, events. | Also draw and edit annotations (if the key allows it) |
| Code needed | None for the iframe | JavaScript for the SDK |

**Every embed needs an API key.** A Share-dialog embed id on its own opens nothing: the website must add a tenant API key that covers the map and allows the website's domain. Private maps can be embedded too, because the key is the gate.

Both options are **locked to the websites you list** (allowed domains). Both can expire, and both can be switched off at any time.

## Where to start

- **You just want a map on a page**: [Create an embed](./getting-started/create-embed.md) and add an API key to its snippet.
- **You want to control the map from your code**: [Quickstart](./getting-started/quickstart.md), then the [Embed SDK reference](./sdk/reference.md).
- **You are building a non-JavaScript client or want to see the wire format**: [Message protocol](./sdk/protocol.md).
- **You are reviewing the security model**: [Security model](./concepts/security-model.md).

## Conventions in these docs

- `https://app.example.com` stands for your GEOnBI address: either the main app host or your organization's white-label subdomain.
- `https://www.your-site.com` stands for the website that embeds the map.
- API paths are written `/api/v1/...`. Version `v2` is accepted on the same paths.
