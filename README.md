# NestJS, MySQL and React with one Docker command

Companion code for the article **Run a Full Stack NestJS, MySQL and React App Locally with One Docker Command**.

One command starts the whole stack:

- **MySQL 8.4** with a health check and a named volume for the data
- **NestJS 12 API** with TypeORM, request validation and Swagger docs, running in watch mode
- **React frontend** built with Vite, running the dev server with hot reload

## Requirements

- Docker Desktop, or Docker Engine with the Compose plugin

Node is not required on your machine, because the containers bring their own Node 24.

## Quick start

```bash
git clone https://github.com/oniseun/nestjs-mysql-react-docker-one-command.git
cd nestjs-mysql-react-docker-one-command
docker compose up --build
```

The first start takes a minute or two while Docker pulls MySQL and installs dependencies. Add `-d` to run in the background.

When the logs settle, open:

| What | URL |
| --- | --- |
| Frontend | http://localhost:5173 |
| API health | http://localhost:3000/health |
| Swagger docs | http://localhost:3000/api |

## Project layout

```text
.
  docker-compose.yml
  Makefile
  backend/      NestJS API (TypeORM, MySQL, Swagger)
  frontend/     React app (Vite)
```

## Useful commands

```bash
docker compose up --build   # build and start everything
docker compose ps           # show container status
docker compose logs -f      # follow logs
docker compose down         # stop everything, keep the data
docker compose down -v      # stop everything and delete the data and dependency volumes
```

If you prefer `make`:

```bash
make up      # docker compose up --build
make ps      # docker compose ps
make logs    # docker compose logs -f
make down    # docker compose down
make reset   # docker compose down -v
```

## Try the API

```bash
curl http://localhost:3000/health

curl -X POST http://localhost:3000/notes \
  -H "Content-Type: application/json" \
  -d '{"title":"First note"}'

curl http://localhost:3000/notes
```

## How it fits together

- The backend waits for MySQL to pass its health check before it starts, so the first connection does not fail while MySQL is still booting.
- Inside Docker, the backend reaches the database at the service name `mysql`. The browser reaches the API at `http://localhost:3000`, the port published on your machine.
- The source folders are mounted into the containers, so edits reload automatically. Named volumes keep each container's own `node_modules`.
- After adding a package, rebuild and renew the dependency volumes with `docker compose down -v` followed by `docker compose up --build`, or remove only the dependency volumes.

## Before you ship to production

This setup is built for local development. Before real users arrive:

- Load secrets from your hosting provider or a secrets manager instead of plain text in `docker-compose.yml`.
- Turn off `synchronize` and use TypeORM migrations.
- Connect to the database over TLS and keep `allowPublicKeyRetrieval` off.
- Build production images with a multi stage Dockerfile and run as a non root user. Serve the frontend as static files.
- Set CORS to your real frontend domain.
- Do not publish the MySQL port.
- Point the load balancer health check at `/health`.

## License

MIT
