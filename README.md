<div align="center">

<img src="static/img/logo.svg" alt="GEOnBI" width="96" />

# GEOnBI Developer Portal

**Embed live GEOnBI maps in your own website or app, and drive them from code.**

[![Deploy](https://github.com/GEOnBI-Dev/developerdocs/actions/workflows/deploy.yml/badge.svg)](https://github.com/GEOnBI-Dev/developerdocs/actions/workflows/deploy.yml)
[![Built with Docusaurus](https://img.shields.io/badge/built%20with-Docusaurus-3ECC5F?logo=docusaurus&logoColor=white)](https://docusaurus.io/)
![Embed protocol](https://img.shields.io/badge/embed%20protocol-v1-2f7f72)

[**📖 Read the docs**](https://geonbi-dev.github.io/developerdocs/) ·
[Quickstart](docs/getting-started/quickstart.md) ·
[SDK reference](docs/sdk/reference.md) ·
[User Guide](https://geonbi-dev.github.io/userdocs/)

</div>

---

## At a glance

```html
<div id="map" style="height: 500px"></div>
<script src="https://app.example.com/sdk/embed.js"></script>
<script>
  GeonbiEmbed.mount('#map', {
    apiKey: 'gk_live_…',                            // domain-locked browser key
    mapId: '00000000-0000-0000-0000-000000000000',  // or embedId: 'emb_…'
  }).then((map) => {
    map.on('annotation:created', ({ feature }) => console.log(feature));
  });
</script>
```

Two ways to embed:

| | Share-dialog embed (`emb_…` + key) | API key on a map (`gk_live_…`) |
|---|---|---|
| Set up by | Map admin (embed) + tenant admin (key) | Tenant admin |
| You paste | An `<iframe>` or the SDK with `embedId` | The SDK with `mapId` (or an `<iframe>`) |
| Code needed | None for the iframe | JavaScript |

## What's inside

| Section | Pages |
|---|---|
| ⚡ **Getting started** | [Quickstart](docs/getting-started/quickstart.md) · [Create an API key](docs/getting-started/create-api-key.md) · [Create an embed](docs/getting-started/create-embed.md) |
| 🧩 **Embedding** | [Iframe embeds](docs/embedding/iframe-embeds.md) · [Allowed domains](docs/embedding/allowed-domains.md) · [Raw iframe with a key](docs/embedding/raw-iframe-with-key.md) |
| 📦 **Embed SDK** | [Live demo](docs/sdk/live-demo.mdx) · [Reference](docs/sdk/reference.md) · [Message protocol](docs/sdk/protocol.md) · [Examples](docs/sdk/examples.md) |
| 🔌 **API reference** | [Overview](docs/api-reference/overview.md) · [Key frame policy](docs/api-reference/key-frame-policy.md) · [Key session](docs/api-reference/key-session.md) · [Embed frame policy](docs/api-reference/embed-frame-policy.md) |
| 🛡️ **Concepts** | [Security model](docs/concepts/security-model.md) · [Limits](docs/concepts/limits.md) |
| 🩺 **Troubleshooting** | [Troubleshooting](docs/troubleshooting.md) |

## Project structure

```
docs/                 Markdown pages (one folder per sidebar section)
src/pages/index.tsx   Landing page (hero, code sample, feature cards)
src/components/       LiveEmbedDemo (the SDK live demo on docs/sdk/live-demo.mdx)
static/demo/          Plain-HTML copy of the live demo snippet
src/css/custom.css    Brand colors
static/img/           Logo and favicon
sidebars.ts           Sidebar order
docusaurus.config.ts  Site config (URL, navbar, footer, search)
.github/workflows/    ci.yml (PR build check) · deploy.yml (GitHub Pages)
```

## Local development

Requires Node 20+.

```bash
npm ci
npm start        # dev server with hot reload at http://localhost:3000/developerdocs/
npm run build    # production build into build/ (fails on broken links)
npm run serve    # serve the production build locally
```

Search (`@easyops-cn/docusaurus-search-local`) only indexes the production build, so use `build` + `serve` to try it.

## Writing docs

- Pages live in `docs/` as Markdown/MDX. The sidebar order is set in `sidebars.ts`.
- To add a page, create `docs/<section>/<page>.md` with `title` front matter and add its id (`<section>/<page>`) to `sidebars.ts`.
- Link to other pages with relative `.md` paths (`../sdk/reference.md`) so the build can check them.
- Use admonitions (`:::tip`, `:::warning`, …) for callouts.
- The source of truth is the `aspire-geonbi` repo. When the embed protocol, SDK, or API-key rules change there, update:
  - `geonbi.frontend/public/sdk/embed.js` → `docs/sdk/reference.md`
  - `geonbi.frontend/src/lib/embed/protocol.ts` → `docs/sdk/protocol.md`
  - `geonbi.Api/Extensions/ApiKeyEndpoints.cs`, `EmbedEndpoints.cs` → `docs/api-reference/`
  - `geonbi.Api/Models/TenantApiKey.cs`, `EmbedConfig.cs` → `docs/concepts/`, `docs/embedding/allowed-domains.md`

## Live demo

`docs/sdk/live-demo.mdx` and `static/demo/embed.html` mount a real Share-dialog embed from
`https://cmsgis.gpslands.com` with a real `gk_live_…` key. It only loads when the page's origin is in
the allowed domains of **both** that embed and that key: add `https://geonbi-dev.github.io` (and
`http://localhost:3000` for `npm start`). If you move the site to another host or rotate the key,
update the origin, `embedId` and `apiKey` in both files.

## Login gate

The site is behind a username/password screen (`src/theme/Root.tsx`), the same as the User Guide.
`deploy.yml` reads `DOCS_AUTH_USERNAME` and `DOCS_AUTH_PASSWORD` from the repo's **Actions secrets**
and fails rather than publish an ungated site when they are missing. Only a PBKDF2 hash of
`username:password` goes into the bundle; a successful sign-in is remembered in `localStorage`.
Local `npm start` / `npm run build` without those variables has no gate.

This is a client-side gate: it keeps casual visitors and search engines out (`noIndex` is set), but
the built files themselves (JS bundles, `search-index.json`, `static/demo/embed.html`) are still
publicly fetchable on GitHub Pages. Don't put real secrets in the docs.

## Deploying (GitHub Pages)

`.github/workflows/deploy.yml` builds and deploys on every push to `main`. You can also run it manually from the Actions tab.

One-time setup after creating the GitHub repo:

1. Push this repo to `GEOnBI-Dev/developerdocs`.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. In **Settings → Secrets and variables → Actions**, add `DOCS_AUTH_USERNAME` and `DOCS_AUTH_PASSWORD`.
4. Push to `main` (or run the workflow). The site URL appears in the workflow summary.

PRs run `.github/workflows/ci.yml` (build + typecheck).

**Changing the org, repo name, or using a custom domain:** edit `organizationName` / `projectName` at the top of `docusaurus.config.ts`. For a custom domain, set `url` to the domain, set `baseUrl` to `/`, and add `static/CNAME` containing the domain.

**Private repos:** GitHub Pages on a private repo needs a paid plan (Team/Enterprise). The published site is still **public** unless the org is on Enterprise Cloud with private Pages enabled.

## Possible next step: generated API reference

The API reference pages are written by hand and cover only the public embed endpoints. To generate a full reference, export the OpenAPI spec from `geonbi.Api` (Swashbuckle, currently enabled in Development only) in CI and render it with [`docusaurus-plugin-openapi-docs`](https://github.com/PaloAltoNetworks/docusaurus-openapi-docs).
