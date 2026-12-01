# Birch Poppy discovery

Birch redirects `/.well-known/poppy.json` to `https://z3nbirch.zendesk.com/.well-known/poppy.json`. The final document identifies `z3nbirch.zendesk.com` and advertises its MCP API. This selects the Zendesk-hosted company identity instead of the external brand identity.

The redirect is configured in `render.yaml`. For a manually created Render Static Site, also add the same Redirect rule in its dashboard. Render serves existing files before redirect rules, so the build deliberately removes the former generated Poppy document, including stale output from previous builds.

Build: `BRAND_DOMAIN=birch-demo.onrender.com node brands/birch/build.mjs`.

The ARD retains its existing MCP and Poppy entries. Its Poppy URL is the brand discovery URL that now redirects. This does not create an OSD registry listing; Poppy registration remains separate and must validate redirect handling.

Verify the deployed brand URL returns a redirect and the final HTTPS URL is exactly the Zendesk well-known path. Check organization.domain matches the final host. Native Poppy connectivity still needs verification; this change does not itself prove support access succeeds.

Reference: https://personalagentprotocol.org/docs/1.0/spec section 3 permits HTTPS discovery redirects and requires organization.domain to match the final host. No sign-in or separate conversation endpoint is introduced.
