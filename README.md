# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

## Deploying to Litepod

The GitHub Actions workflow builds the app and publishes a container image to GHCR on pushes to `main` and `neo-brutalist`. It publishes a commit-SHA tag for each build and a branch tag (`main` or `neo-brutalist`); `latest` points to the default branch. You can also start a build from the Actions tab with **Build and publish container** → **Run workflow**.

The workflow uses `GITHUB_TOKEN`; no personal access token is needed. After the first successful publish, make the GHCR package public in its GitHub package settings so Litepod can pull it without registry credentials.

In Litepod, create or update the app to run the container image instead of building this repository with Railpack:

- **Image:** `ghcr.io/<owner>/nuxt-portfolio:latest`
- **Registry authentication:** none (after making the package public)
- **Container port:** `3000`
- **Protocol:** HTTP
- **Environment:** `NODE_ENV=production`, `NITRO_HOST=0.0.0.0`, `PORT=3000`

After each successful workflow run, manually redeploy the Litepod app to pull the latest image. For reproducible deployments, use the commit-SHA image tag shown in the workflow logs instead of `latest`.

To build the image locally for testing, run:

```bash
docker build -t nuxt-portfolio .
docker run --rm -p 3000:3000 nuxt-portfolio
```
