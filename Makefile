.PHONY: help init install verify up up-dev down build logs ps shell-backend shell-web clean

# Default target
help:
	@echo ""
	@echo "  Runkay Platform — Available commands"
	@echo "  ─────────────────────────────────────"
	@echo "  make init          Initializes/updates git submodules and copies .env"
	@echo "  make install       Installs the three apps from the root lockfile (npm ci)"
	@echo "  make verify        lint, typecheck, test and build of the three apps with Turborepo"
	@echo "  make up            Starts all services in production"
	@echo "  make up-dev        Starts all services in development mode (hot reload)"
	@echo "  make down          Stops and removes the containers"
	@echo "  make build         Rebuilds the Docker images"
	@echo "  make logs          Shows the logs of all services"
	@echo "  make logs-backend  Shows the backend logs"
	@echo "  make logs-web      Shows the web logs"
	@echo "  make logs-mobile   Shows the Metro bundler logs"
	@echo "  make ps            Lists the state of the containers"
	@echo "  make shell-backend Opens a shell in the backend container"
	@echo "  make shell-web     Opens a shell in the web container"
	@echo "  make clean         Removes containers, images and volumes"
	@echo ""

# Initializes submodules and creates .env if it does not exist
init:
	@echo "→ Initializing git submodules..."
	git submodule update --init --recursive
	@echo "→ Updating submodules to the latest version..."
	git submodule update --remote
	@if [ ! -f .env ]; then \
		echo "→ Creating .env from .env.example..."; \
		cp .env.example .env; \
		echo "  ✓ .env created. Please review and update the values."; \
	else \
		echo "  .env already exists, skipping."; \
	fi

# Installs the three apps from the single root lockfile
install:
	npm ci

# Verifies the three apps with Turborepo (reuses the cache of what did not change)
verify:
	npm run verify

# Starts all services (production)
up:
	@if [ ! -f .env ]; then cp .env.example .env; fi
	docker compose up -d --remove-orphans

# Starts all services in development mode
up-dev:
	@if [ ! -f .env ]; then cp .env.example .env; fi
	docker compose -f docker-compose.yml -f docker-compose.dev.yml up

# Stops the services
down:
	docker compose down --remove-orphans

# Rebuilds the images
build:
	docker compose build

# Logs of all services
logs:
	docker compose logs -f

logs-backend:
	docker compose logs -f runkay-backend

logs-web:
	docker compose logs -f runkay-web

logs-mobile:
	docker compose logs -f runkay-mobile-metro

# State of the containers
ps:
	docker compose ps

# Shell in the backend
shell-backend:
	docker compose exec runkay-backend sh

# Shell in the web
shell-web:
	docker compose exec runkay-web sh

# Full cleanup
clean:
	docker compose down --rmi all --volumes --remove-orphans
