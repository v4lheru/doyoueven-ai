# Hosting doyoueven.ai on Railway

Run `sh railway/package.sh` from the project root after installing the locked dependencies with `npm ci`. This rebuilds the prerendered site and creates DYE-Railway.zip in the parent directory. Extract it into a clean release directory outside the source tree. Only the public build and deployment configuration go to Railway. The archive contains no editable source project. Keep the original project for future edits.

## Release

1. In the extracted directory, confirm the personal workspace with `railway whoami --json`. Keep work credentials separate. On first deployment create the project with `railway init --name doyoueven-ai --workspace <personal-workspace-id>` and create a service with `railway add --service website`. On subsequent releases link to the existing project.
2. Run `railway up --service website --environment production --detach` and confirm SUCCESS with `railway deployment list --service website --json`. Generate a Railway preview domain for the service. Caddy listens on Railway's PORT and serves the existing page HTML. No database or runtime secrets are required.
3. Check all sitemap paths, assets, deep links, /robots.txt, /llms.txt and /404.html. Preview hosts send a noindex header. Check the forms without submitting test emails unless requested.

## Domain cutover

The canonical hostname is www.doyoueven.ai. Add it to the Railway website service on port 8080. At GoDaddy, set the Railway verification TXT and replace the existing www CNAME with the target supplied by Railway. Preserve mail and unrelated records.

Once HTTPS works on www, configure permanent unmasked forwarding from the bare domain to https://www.doyoueven.ai. Verify a nested URL with a query string, both forms and the sitemap. Never forward www back to the bare domain.
