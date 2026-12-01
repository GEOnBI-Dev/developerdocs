# GEOnBI Developer Portal

Docs for developers who embed GEOnBI maps: iframe embeds, API keys, the Embed SDK (`/sdk/embed.js`), and the postMessage protocol. Built with [Docusaurus](https://docusaurus.io/) and published to GitHub Pages.

Live site (after the first deploy): https://geonbi-dev.github.io/geonbi-developer-portal/

## Local development

Requires Node 20+.

```bash
npm ci
npm start        # dev server with hot reload at http://localhost:3000/geonbi-developer-portal/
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

## Deploying (GitHub Pages)

`.github/workflows/deploy.yml` builds and deploys on every push to `main`. You can also run it manually from the Actions tab.

One-time setup after creating the GitHub repo:

1. Push this repo to `GEOnBI-Dev/geonbi-developer-portal`.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Push to `main` (or run the workflow). The site URL appears in the workflow summary.

PRs run `.github/workflows/ci.yml` (build + typecheck).

**Changing the org, repo name, or using a custom domain:** edit `organizationName` / `projectName` at the top of `docusaurus.config.ts`. For a custom domain, set `url` to the domain, set `baseUrl` to `/`, and add `static/CNAME` containing the domain.

**Private repos:** GitHub Pages on a private repo needs a paid plan (Team/Enterprise). The published site is still **public** unless the org is on Enterprise Cloud with private Pages enabled.

## Possible next step: generated API reference

The API reference pages are written by hand and cover only the public embed endpoints. To generate a full reference, export the OpenAPI spec from `geonbi.Api` (Swashbuckle, currently enabled in Development only) in CI and render it with [`docusaurus-plugin-openapi-docs`](https://github.com/PaloAltoNetworks/docusaurus-openapi-docs).
