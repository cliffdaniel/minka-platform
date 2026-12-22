# Runkay Platform (runkay-platform)

The product is **Runkay**. The project uses `runkay` everywhere; nothing keeps the product's previous name (section 3 of [.agents/tasks/archive/rename-internal-runkay/INSTRUCTIONS.md](.agents/tasks/archive/rename-internal-runkay/INSTRUCTIONS.md)).

Orchestrator repository of the Runkay platform. It manages the three independent projects through Git submodules and runs them together with Docker Compose.

The [contributing guide](CONTRIBUTING.md) gathers the working rules, the verification commands and the delivery flow for the team.

The [features register](FEATURES.md) documents the available flows and the endpoints behind them. The API can be explored in [Swagger UI](http://localhost:4000/api/docs) with the local backend running.

The [diagram library](docs/architecture/index.html) gathers the architecture and the PostgreSQL schema in HTML pages you can open locally in the browser. The [documentation index](docs/README.md) lists the rest of the docs, and agent work orders live in [`.agents/tasks/`](.agents/tasks/).

## Repositories

| Project                            | Technology                            | Port   |
| ---------------------------------- | ------------------------------------- | ------ |
| [runkay-web](./runkay-web)         | Next.js 16 (App Router, Tailwind CSS) | `3000` |
| [runkay-backend](./runkay-backend) | NestJS 11 (TypeScript)                | `4000` |
| [runkay-mobile](./runkay-mobile)   | React Native (Metro Bundler)          | `8081` |

## Requirements

- [Docker](https://www.docker.com/) >= 24
- [Docker Compose](https://docs.docker.com/compose/) >= 2
- [Git](https://git-scm.com/) >= 2.20
- [Make](https://www.gnu.org/software/make/)
- [Node.js](https://nodejs.org/) 22.20 (the version in `.nvmrc`; mobile requires 22.13 or later) and npm 10.9

## Initial setup

### 1. Create the repositories on GitHub

Create three repositories on GitHub (they can be private):

- `runkay-web`
- `runkay-backend`
- `runkay-mobile`

### 2. Update the submodule URLs

Edit `.gitmodules` and replace `YOUR_GITHUB_USERNAME` with your GitHub user or organization:

```bash
# Example with the user "acme-org"
git config -f .gitmodules submodule.runkay-web.url https://github.com/acme-org/runkay-web.git
git config -f .gitmodules submodule.runkay-backend.url https://github.com/acme-org/runkay-backend.git
git config -f .gitmodules submodule.runkay-mobile.url https://github.com/acme-org/runkay-mobile.git
```

### 3. Push each subrepository to GitHub

```bash
# runkay-web
cd runkay-web
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/runkay-web.git
git push -u origin main

# runkay-backend
cd ../runkay-backend
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/runkay-backend.git
git push -u origin main

# runkay-mobile
cd ../runkay-mobile
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/runkay-mobile.git
git push -u origin main
```

### 4. Clone the project (on a new machine)

```bash
git clone --recurse-submodules https://github.com/YOUR_GITHUB_USERNAME/runkay-platform.git
cd runkay-platform
make init
nvm use        # Node from .nvmrc
npm ci         # installs the three apps from the single root package-lock.json
```

## Monorepo with Turborepo

The platform is an npm workspace with [Turborepo](https://turborepo.dev/): `runkay-backend`, `runkay-web` and `runkay-mobile` (package `RunkayApp`) are installed together from the root with a single `package-lock.json`. The apps no longer have a lockfile of their own.

```bash
npm run verify                              # lint, typecheck, test and build of the three apps
npx turbo run test --filter=runkay-web       # one app
npx turbo run lint test --filter=RunkayApp   # mobile
npm run dev -w runkay-web                    # one script of one app
```

Turborepo caches the result of every task (`.turbo/`): if an app did not change, its tasks do not run again. The Docker images are built from the root and each Dockerfile trims the workspace with `turbo prune`.

## Commands

```bash
make up        # Starts every service (production)
make up-dev    # Starts in development mode with hot reload
make down      # Stops the services
make build     # Rebuilds the Docker images
make logs      # Live logs of every service
make ps        # Container status
make clean     # Removes containers, images and volumes
make help      # Shows every available command
```

## Environment variables

Copy the example file and adjust the values:

```bash
cp .env.example .env
```

| Variable              | Description                          | Default                 |
| --------------------- | ------------------------------------ | ----------------------- |
| `POSTGRES_USER`       | Database user                        | `runkay`                |
| `POSTGRES_PASSWORD`   | Database password                    | `runkay_secret`         |
| `POSTGRES_DB`         | Database name                        | `runkay_db`             |
| `POSTGRES_PORT`       | Exposed Postgres port                | `5432`                  |
| `BACKEND_PORT`        | NestJS API port                      | `4000`                  |
| `WEB_PORT`            | Next.js web port                     | `3000`                  |
| `METRO_PORT`          | Metro bundler port                   | `8081`                  |
| `NEXT_PUBLIC_API_URL` | Public API URL (used in the browser) | `http://localhost:4000` |

## Architecture

```
┌─────────────────────────────────────────────┐
│              runkay-network (Docker)          │
│                                             │
│  ┌──────────────┐    ┌──────────────────┐  │
│  │  runkay-web   │───▶│  runkay-backend   │  │
│  │  Next.js     │    │  NestJS API      │  │
│  │  :3000       │    │  :4000           │  │
│  └──────────────┘    └────────┬─────────┘  │
│                               │            │
│                      ┌────────▼─────────┐  │
│                      │    postgres       │  │
│                      │    :5432         │  │
│                      └──────────────────┘  │
│                                             │
│  ┌──────────────────────────────────────┐  │
│  │  runkay-mobile-metro (Metro Bundler)   │  │
│  │  :8081  ◀── physical device/emulator  │  │
│  └──────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
```

## Notes on React Native

The Metro bundler runs inside Docker on port `8081`. To connect your device or emulator:

- **Android Emulator**: the emulator uses `10.0.2.2` as the host machine. Point the app to `http://10.0.2.2:4000` for the API.
- **Physical device**: use your machine's local IP (`ifconfig` / `ip addr`).
- **iOS Simulator**: use `http://localhost:4000` directly.

## Repository structure

```
runkay-platform/
├── .agents/tasks/         ← Agent work orders (in progress, and archive/)
├── .gitmodules            ← URLs of the three submodules
├── package.json           ← npm workspace and Turborepo scripts
├── package-lock.json      ← Single lockfile of the three apps
├── turbo.json             ← Turborepo tasks (lint, typecheck, test, build)
├── .nvmrc / .npmrc        ← Node version and legacy-peer-deps
├── docker-compose.yml     ← Production orchestration
├── docker-compose.dev.yml ← Development overrides (hot reload)
├── .env.example           ← Environment variables template
├── Makefile               ← Convenience commands
├── docs/                  ← Project documentation (index in docs/README.md)
├── packages/              ← Shared workspace packages (@runkay/rules)
├── scripts/               ← Platform scripts (backups, demo, beta deploys)
├── runkay-web/             ← Submodule: Next.js
├── runkay-backend/         ← Submodule: NestJS
└── runkay-mobile/          ← Submodule: React Native
```
