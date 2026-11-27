# Run with Docker Compose

Create the backend environment file before starting the services:

```sh
cp backend/env_example.txt backend/.env
```

Set a private `JWT_SECRET` in `backend/.env`. Add the ImageKit credentials there
if you want food partners to upload videos. Compose overrides `DB_CONNECT` to
use the MongoDB container.

Start the app from the project root:

```sh
docker compose up --build
```

The frontend is available at
`http://localhost:5173/Youtube-project-food-view/` and the API at
`http://localhost:3000`. The frontend build uses Compose defaults matching the
configured Nginx path. To customize the API URL or base path, put
`VITE_API_URL` or `VITE_BASE_PATH` in a root `.env` file; Compose does not read
`frontend/.env` for build arguments. For a frontend served from a different
origin, set `FRONTEND_URL` in `backend/.env` to that origin.
