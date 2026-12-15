# Hosting doyoueven.ai on Railway

Run `sh railway/package.sh` from the project root after installing the locked dependencies with `npm ci`. This rebuilds the prerendered site and creates DYE-Railway.zip in the parent directory. Extract it into a clean release directory outside the source tree. Only the public build and deployment configuration go to Railway. The archive contains no editable source project. Keep the original project for future edits.

## Release

1. In the extracted directory, confirm the personal workspace with `railway whoami --json`. Keep work credentials separate. On first deployment create the project with `railway init --name doyoueven-ai --workspace <personal-workspace-id>` and create a service with `railway add --service website`. On subsequent releases link to the existing project.
2. Run `railway up --service website --environment production --detach` and confirm SUCCESS with `railway deployment list --service website --json`. Generate a Railway preview domain for the service. Caddy listens on Railway's PORT and serves the existing page HTML. No database or runtime secrets are required.
3. Check all sitemap paths, assets, deep links, /robots.txt, /llms.txt and /404.html. Preview hosts send a noindex header. Check the forms without submitting test emails unless requested.

## Domain cutover

- Keep the old host online. Export the complete GoDaddy zone and check DNSSEC before a nameserver change. Current web records on 15 December 2026 are apex A 185.158.133.1 and www CNAME doyoueven.ai. Confirm them again before switching.
- Keep GoDaddy as registrar. To preserve the bare domain, use DNS supporting root CNAME flattening, such as Cloudflare. Copy the entire zone including mail and verification records. Keep old web targets in place through the nameserver transition and verify resolution before switching the web records.
- Add doyoueven.ai and www.doyoueven.ai to Railway. Use the exact verification TXT records and web targets it supplies. Use DNS-only mode for initial validation. Do not point the apex at a guessed Railway IP.
- Verify valid HTTPS, apex 200 without a noindex header, www redirect with path and query preserved, sitemap, booking links, and contact and speaking forms. Check from multiple networks after DNS propagation before retiring the old project.
- For rollback while the old site remains active, restore the previous web records at the active DNS provider. Keep mail and unrelated records intact.
