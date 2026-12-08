# Alder demo brand

Alder is the Poppy-only phonebook-bench variant. This branch does not register anything with OSD and does not publish an ARD.

## Existing Render site

For `https://alder-demo-8ftz.onrender.com`, use repository `koundinya/sample-brands` with these settings:

| Setting | Value |
| --- | --- |
| Branch | alder |
| Root directory | blank |
| Build command | node brands/alder/build.mjs |
| Publish directory | brands/alder/dist |

Save the settings and deploy the latest commit. If old redirect rules point `/.well-known/poppy.json` to Birch, remove those rules. The Alder build serves its own Poppy document; no redirect is required.

Verify `/`, `/support.html`, and `/.well-known/poppy.json`. Support links and MCP point only to `z3naldershop.zendesk.com`. The Poppy organization domain intentionally stays `z3naldershop.zendesk.com` to match the hosted support identity, not the Render hostname. The manifest mirrors the published Zendesk document checked on 2 December 2026; keep it aligned when that hosted interface changes.

Historical Birch files are retained but are not deployed by these settings. Leave the existing Birch Render service on branch `birch`.
