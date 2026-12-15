# doyoueven.ai

The studio website uses React, TypeScript and Vite. The build prerenders routes and generates the sitemap and Markdown versions.

## Development

Use Node 24. Run `npm ci` and `npm run dev`. Run `npm run build` to generate the static site in dist. No credentials are required to build or run the site.

## Production

On each push to main, GitHub Actions deploys the root Dockerfile to Railway using the RAILWAY_TOKEN repository secret. Check the Actions tab and Railway health status after each release. Caddy serves the generated files on the assigned port. Only the custom domain is intended for indexing. Keep credentials out of Git and browser code.

To roll back a release, revert the offending commit and push to main. The optional standalone export in railway/package.sh is for manual recovery.
