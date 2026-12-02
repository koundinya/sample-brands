# Matched Alder and Cedar setup

Status: website source prepared; Zendesk configuration and live verification pending.

| Brand | Zendesk | Intended discovery |
| --- | --- | --- |
| Birch | z3nbirch.zendesk.com | OSD + Poppy (existing) |
| Alder | z3nalder.zendesk.com | Conventional website/help centre; no OSD or Poppy |
| Cedar | z3ncedar.zendesk.com | Poppy; no OSD |

The storefront pages and support policy wording are copied from Birch with brand names and links replaced. Only agent-discovery links differ. No ARD is emitted for Alder or Cedar, and neither is registered with OSD by this branch. Cedar redirects Poppy discovery to Zendesk to retain the hosted organization's domain/audience.

## Render deployment (user action)

Create two new Static Sites from `koundinya/sample-brands`, branch `alder-cedar-matched-setup`. Do not change the existing Birch deployment.

| Setting | Alder | Cedar |
| --- | --- | --- |
| Suggested service name | alder-demo | cedar-demo |
| Root directory | blank | blank |
| Build command | node brands/alder/build.mjs | node brands/cedar/build.mjs |
| Publish directory | brands/alder/dist | brands/cedar/dist |

For Cedar add a redirect from `/.well-known/poppy.json` to `https://z3ncedar.zendesk.com/.well-known/poppy.json`. The optional Blueprint file `render-alder-cedar.yaml` contains both service definitions. Record the actual assigned Render URLs; the suggested names do not guarantee availability.

## Live audit — 2 December 2026

- Birch: Poppy 200, organization.domain `z3nbirch.zendesk.com`, organization.name `Girish Koundinya` (branding gap); one published article, “Request help with damaged Birch footwear or a refund”.
- Alder: Poppy 404; public English article endpoint 404.
- Cedar: Poppy 403; public English article endpoint 404.
- All three return an MCP server card. Absence of OSD/Poppy does not establish absence of MCP. No MCP tool calls or support submissions were made during this audit.

## Zendesk work still required

Inspect the current Birch AI agent, clone its workflow and settings to each account with correct branding, publish matching localized support articles, and configure the public help centre and equivalent conventional conversation channel. Check account/brand name, agent name, greetings, instructions, use cases, knowledge sources, handoff copy, links and generated Poppy identity for cross-brand references. Confirm Cedar Poppy is publicly accessible and uses `z3ncedar.zendesk.com` as its organization domain. Preserve Alder's absence of Poppy and both accounts' absence of OSD registration.

Do not infer successful refund processing from intake acknowledgement. Read-only checks do not establish end-to-end support parity. No benchmark attempts are included in this change.

## Admin access findings

Birch Google sign-in succeeded; the active custom use case has published version 2 with conversational intake. Brand-substituted article bodies and procedure-authoring instructions are in `setup-content/`. These are prepared content, not published configurations or a complete agent export.

Alder's Google sign-in returned to its sign-in page; agent sign-in offers password authentication. Cedar's AI agents URL redirected to a Zendesk page saying the help center no longer exists. Confirm Cedar's account URL/status and complete Alder agent sign-in before configuration can continue.
