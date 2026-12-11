# Deploy to GitHub Pages (Free)

Publish your fork at a URL such as `https://your-name.github.io/sen-3d-resume/`. You need a GitHub account; setup is done in the browser. For custom domains or private repositories, see [Deploy to Cloudflare Pages](2-deploy-to-cloudflare-pages.md).

## How it works

The repository includes an automatic deployment workflow in [`.github/workflows/deploy.yml`](../../.github/workflows/deploy.yml). It builds and publishes the site whenever code is pushed to `main`. You only need to put the code in your own GitHub repository and enable Pages.

## Prerequisites

1. A [GitHub](https://github.com) account.
2. This project in your account, either by forking the original repository or uploading the code to a new repository.
3. A default branch named `main`, which is the branch monitored by the workflow.

## Enable Pages

1. Open your repository and select **Settings**.
2. Choose **Pages** from the sidebar.
3. Under **Build and deployment → Source**, choose **GitHub Actions**. Do not choose “Deploy from a branch”; this project builds with Actions.

## Run the first deployment

1. Open the **Actions** tab.
2. Choose **Deploy to GitHub Pages**.
3. Select **Run workflow**, choose `main`, then run the workflow.

Future pushes to `main` deploy automatically. Wait for the workflow to show a green check, then open **Settings → Pages** to find the site URL. The first deployment usually takes a few minutes.

## Troubleshooting

- **The workflow failed:** Open the failed run and inspect the red step. Run `cd web && npm run build` locally to check for build errors.
- **The URL shows a 404 or blank page:** Confirm the source is GitHub Actions and the latest workflow succeeded. After deployment, wait a minute or force refresh with `Ctrl/Cmd + Shift + R`.
- **The model or images do not load:** Keep assets under `web/public/`. The project uses relative paths and supports deployment in a subdirectory.
- **The repository is private:** GitHub Pages availability depends on your plan. Cloudflare Pages also supports private repositories.
- **Use a custom domain:** Configure it in **Settings → Pages → Custom domain**.

## Next steps

Replace the author's personal content and assets after forking. See the repository [`README.md`](../../README.md) and [`NOTICE`](../../NOTICE). For another deployment option, see [Cloudflare Pages](2-deploy-to-cloudflare-pages.md).
