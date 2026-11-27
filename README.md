# YouTube Project Food View

A full-stack food video app with MERN. Users can browse food videos, like and save posts, and view food
partner profiles. Food partners can publish videos and manage their profiles.

## Project layout

- `frontend/` contains the React and Vite application.
- `backend/` contains the Express API and MongoDB models.
- `compose.yaml` starts the frontend, backend, and MongoDB services.
- `videos/` contains media assets included with the project.

Read the [frontend guide](frontend/README.md) or the
[backend guide](backend/README.md) for component-specific instructions.

## Run with Docker Compose

Install Docker Engine and Docker Compose. From the project root, create the
backend environment file:

```sh
cp backend/env_example.txt backend/.env
```

Set a private `JWT_SECRET` in `backend/.env`. Add the ImageKit credentials if
you want to enable video uploads. Compose configures the database connection
for its MongoDB container.

Build and start the services:

```sh
docker compose up --build
```

Open the app at `http://localhost:5173/Youtube-project-food-view/`. The API is
available at `http://localhost:3000`.

## Run the frontend and backend separately

Start MongoDB, configure the backend and frontend environment files, then
follow the local development steps in the [frontend guide](frontend/README.md)
and [backend guide](backend/README.md).

## Attribution and license

This repository is a fork of the
[original project][original-repository]. This copy is maintained at the
[crimson-aril fork][fork-repository].

My modifications in this fork are licensed under the GNU General Public
License version 3. See the [license text](LICENSE). I do not claim authorship
or ownership of the original project's code or the included media assets.

[original-repository]: https://github.com/ankurdotio/Youtube-project-food-view
[fork-repository]: https://github.com/crimson-aril/Youtube-project-food-view
