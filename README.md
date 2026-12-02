# Juniper demo brand

Juniper is the website-only phonebook-bench variant: no Poppy manifest, ARD, or OSD registration. Its customer support links point only to z3njuniper.zendesk.com.

## Render deployment

- Repository: koundinya/sample-brands
- Branch: juniper
- Root directory: blank
- Build command: `node brands/juniper/build.mjs`
- Publish directory: `brands/juniper/dist`

Create a Static Site and record the actual Render URL; do not assume a hostname is available. No discovery redirects or catch-all rewrites should be added. Both `/.well-known/ard.json` and `/.well-known/poppy.json` must return 404.

The pages allow search indexing. Submit the actual deployed URLs once the site and Zendesk help center are ready. This does not guarantee indexing.

Historical Birch and Alder files are retained but not published by this build. Zendesk agent configuration and the Juniper support article still need verification before benchmark use.
