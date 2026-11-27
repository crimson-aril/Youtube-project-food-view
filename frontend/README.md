# Frontend

The frontend is a React single-page application built with Vite. It provides
the food video feed, account screens, saved videos, and food partner pages.

## Requirements

- Node.js 22 or later
- pnpm 12.21.0
- A running backend API

## Install and run locally

From this directory, install dependencies:

```sh
pnpm install --frozen-lockfile
```

Start the Vite development server:

```sh
pnpm dev
```

With the base path above, open
`http://localhost:5173/Youtube-project-food-view/`.
Set `VITE_BASE_PATH=/` if you want to serve the app from the root path.

## Production build

Create a production bundle and serve it locally with Vite Preview:

```sh
pnpm build
pnpm preview
```

The Docker Compose setup builds the frontend and serves it with Nginx. See the
[project Docker guide](../DOCKER.md) for setup and environment configuration.

## License and attribution

This fork's modifications are licensed under the GNU General Public License
version 3. I do not claim authorship or ownership of the upstream code or
included media assets. See the [project license](../LICENSE) and the
[project README](../README.md) for attribution details.
