---
sidebar_position: 2
title: Allowed domains
---

# Allowed domains

Both iframe embeds and API keys have a list of **allowed domains**: the website origins that may show the map. The same rules apply to both.

## Format

An allowed domain is an **origin**: scheme, host, and optional port, with **no path**.

| Value | Valid? | Notes |
|---|---|---|
| `https://www.your-site.com` | ✅ | |
| `https://your-site.com` | ✅ | Does **not** cover `www.your-site.com`. Add both if you need both. |
| `https://*.your-site.com` | ✅ | Any subdomain, e.g. `https://shop.your-site.com`. Does **not** match the bare `your-site.com`. |
| `https://your-site.com:8443` | ✅ | A non-default port must be listed explicitly |
| `http://localhost:3000` | ✅ | `http` is allowed only for `localhost` and `127.0.0.1`, for development |
| `http://your-site.com` | ❌ | Only `https` is allowed for real hosts |
| `https://your-site.com/maps` | ❌ | No paths, queries, or fragments |
| `*` or `https://*` | ❌ | A bare wildcard is never allowed |
| `https://*.com` | ❌ | A wildcard needs a registrable domain |

Values are lower-cased and de-duplicated, and a trailing `/` is removed. You can list **up to 10** domains.

## How it is enforced

1. **Browser (CSP).** Every embed page is served with
   `Content-Security-Policy: frame-ancestors 'self' <your allowed domains>`.
   The browser refuses to render the map inside a page on any other origin.
2. **Server (API keys).** The SDK handshake sends the parent page's origin, and the API checks it against the key's domains (`403 forbidden` if it is not listed). Every later map request that uses the key is also checked against the request's `Origin`/`Referer`. See [Security model](../concepts/security-model.md).

`'self'` is always included. This lets GEOnBI's own share dialog preview the embed.

## Troubleshooting

- **The map shows a blank frame or "refused to connect".** Your page's origin is not in the list. Open the browser console: the CSP error names the blocked origin. Compare it character for character, including `www.` and the port.
- **It works on staging but not production.** Add both origins.
