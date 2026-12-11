# Deploy to Cloudflare Pages (Free, Custom-Domain Friendly)

Publish your fork at a `https://your-project.pages.dev` URL and optionally connect a custom domain. Cloudflare Pages supports private repositories and includes a global CDN.

## How it works

Cloudflare Pages connects to your GitHub repository and automatically builds each push. Configure the app's `web/` root, build command, and output directory. The project uses relative paths, so it can be served from the Pages root without code changes.

## Prerequisites

1. A free [Cloudflare](https://dash.cloudflare.com/sign-up) account.
2. The project in your GitHub account, by forking it or uploading the code.

## Create a Pages project

1. Open the [Cloudflare dashboard](https://dash.cloudflare.com).
2. Choose **Workers & Pages → Create → Pages → Connect to Git**.
3. Authorize Cloudflare to access your GitHub repository.
4. Select `sen-3d-resume` and begin setup.

## Configure the build

On the build setup page, use:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | `Vite` (or `None`) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `web` |

The root directory must be `web`, since the app is in that subdirectory. If the interface has no root-directory setting, use `cd web && npm install && npm run build` as the build command and `web/dist` as the output directory.

Add the environment variable `NODE_VERSION` with value `20`, then select **Save and Deploy**.

## Find the site URL

Wait for the build to finish and show **Success**. Cloudflare displays a URL such as `https://your-project.pages.dev`. Future pushes to `main` deploy automatically.

## Optional: connect a custom domain

1. Open the project's **Custom domains** tab and select **Set up a custom domain**.
2. Enter your domain and follow the DNS instructions. Domains hosted on Cloudflare can be configured automatically; other providers need a CNAME record.
3. Wait for DNS propagation. Cloudflare provisions the HTTPS certificate.

## Troubleshooting

- **Build failed:** Set `NODE_VERSION=20`, confirm the root directory is `web`, and try `cd web && npm run build` locally.
- **The site is blank or assets are missing:** Confirm the output directory is `dist` (or `web/dist` if no root directory is set) and that custom assets are in `web/public/`.
- **Can I use GitHub Pages too?** Yes. The services are independent.
- **Can I upload files manually?** Build locally with `cd web && npm run build` and upload `web/dist` using **Upload assets**. Each update must be uploaded manually.

## Next steps

Replace the author's personal content and assets after forking. See [`README.md`](../../README.md) and [`NOTICE`](../../NOTICE), or follow the [GitHub Pages guide](1-deploy-to-github-pages.md).
