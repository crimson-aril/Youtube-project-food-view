# Backend

The backend is an Express API that stores users, food partners, and food posts
in MongoDB. It provides authentication, feed, save, like, and food partner
profile endpoints.

## Requirements

- Node.js 22 or later
- pnpm 12.21.0
- MongoDB

## Configure and run locally

From this directory, create the environment file and install dependencies:

```sh
cp env_example.txt .env
pnpm install --frozen-lockfile
```

Edit `.env` and set a private `JWT_SECRET`. Set `DB_CONNECT` to your MongoDB
connection string. Add the ImageKit credentials to enable video uploads. The
local frontend origin is `http://localhost:5173`; set `FRONTEND_URL` if the
frontend uses a different origin.

Start MongoDB, then start the API:

```sh
pnpm start
```

The API listens on port `3000`. Its health route is `/`.

## API routes

- `/api/auth` handles user and food partner registration, login, and logout.
- `/api/food` provides the feed and supports creating, liking, and saving posts.
- `/api/food-partner/:id` returns a food partner profile.

Most food routes require an authenticated user or food partner.

## Docker Compose

To run the backend with the frontend and MongoDB, follow the
[project Docker guide](../DOCKER.md). Compose sets `DB_CONNECT` to reach the
MongoDB service by its container name.

## License and attribution

This fork's modifications are licensed under the GNU General Public License
version 3. I do not claim authorship or ownership of the upstream code or
included media assets. See the [project license](../LICENSE) and the
[project README](../README.md) for attribution details.
