# Runkay Platform (runkay-platform)

The product is **Runkay (formerly Minka)**. Internal names keep `minka` (repositories, packages, `MINKA_*` variables, databases, Docker services, bundle IDs): see section 2.2 of [docs/rebrand-runkay/INSTRUCTIONS.md](docs/rebrand-runkay/INSTRUCTIONS.md).

Repositorio orquestador de la plataforma Runkay. Gestiona los tres proyectos independientes via Git submodules y los levanta en conjunto mediante Docker Compose.

La [guía de contribución](CONTRIBUTING.md) reúne las reglas de trabajo, los comandos de verificación y el flujo de entrega para el equipo.

El [registro de funcionalidades](FEATURES.md) documenta los flujos disponibles y los endpoints que los respaldan. La API se puede explorar en [Swagger UI](http://localhost:4000/api/docs) con el backend local levantado.

La [biblioteca de diagramas](docs/diagramas/index.html) reúne la arquitectura y el esquema de PostgreSQL en páginas HTML que se pueden abrir localmente en el navegador.

## Repositorios

| Proyecto | Tecnología | Puerto |
|---|---|---|
| [runkay-web](./runkay-web) | Next.js 15 (App Router, Tailwind CSS) | `3000` |
| [runkay-backend](./runkay-backend) | NestJS 11 (TypeScript) | `4000` |
| [runkay-mobile](./runkay-mobile) | React Native (Metro Bundler) | `8081` |

## Requisitos

- [Docker](https://www.docker.com/) >= 24
- [Docker Compose](https://docs.docker.com/compose/) >= 2
- [Git](https://git-scm.com/) >= 2.20
- [Make](https://www.gnu.org/software/make/)
- [Node.js](https://nodejs.org/) 22.20 (la versión de `.nvmrc`; mobile exige 22.13 o posterior) y npm 10.9

## Setup inicial

### 1. Crear los repositorios en GitHub

Crea tres repositorios en GitHub (pueden ser privados):
- `runkay-web`
- `runkay-backend`
- `runkay-mobile`

### 2. Actualizar las URLs de los submodules

Edita `.gitmodules` y reemplaza `YOUR_GITHUB_USERNAME` con tu usuario u organización de GitHub:

```bash
# Ejemplo con usuario "acme-org"
git config -f .gitmodules submodule.runkay-web.url https://github.com/acme-org/runkay-web.git
git config -f .gitmodules submodule.runkay-backend.url https://github.com/acme-org/runkay-backend.git
git config -f .gitmodules submodule.runkay-mobile.url https://github.com/acme-org/runkay-mobile.git
```

### 3. Hacer push de cada subrepo a GitHub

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

### 4. Clonar el proyecto (en una máquina nueva)

```bash
git clone --recurse-submodules https://github.com/YOUR_GITHUB_USERNAME/runkay-platform.git
cd runkay-platform
make init
nvm use        # Node de .nvmrc
npm ci         # instala las tres apps desde el único package-lock.json de la raíz
```

## Monorepo con Turborepo

La plataforma es un workspace de npm con [Turborepo](https://turborepo.dev/): `runkay-backend`, `runkay-web` y `runkay-mobile` (paquete `RunkayApp`) se instalan juntos desde la raíz con un solo `package-lock.json`. Las apps ya no tienen lockfile propio.

```bash
npm run verify                              # lint, typecheck, test y build de las tres apps
npx turbo run test --filter=runkay-web       # una sola app
npx turbo run lint test --filter=RunkayApp   # mobile
npm run dev -w runkay-web                    # un script de una app
```

Turborepo guarda en caché el resultado de cada tarea (`.turbo/`): si una app no cambió, sus tareas no se vuelven a ejecutar. Las imágenes Docker se construyen desde la raíz y cada Dockerfile recorta el workspace con `turbo prune`.

## Comandos

```bash
make up        # Levanta todos los servicios (producción)
make up-dev    # Levanta en modo desarrollo con hot reload
make down      # Detiene los servicios
make build     # Reconstruye las imágenes Docker
make logs      # Logs de todos los servicios en tiempo real
make ps        # Estado de los contenedores
make clean     # Elimina contenedores, imágenes y volúmenes
make help      # Muestra todos los comandos disponibles
```

## Variables de entorno

Copia el archivo de ejemplo y ajusta los valores:

```bash
cp .env.example .env
```

| Variable | Descripción | Defecto |
|---|---|---|
| `POSTGRES_USER` | Usuario de la base de datos | `minka` |
| `POSTGRES_PASSWORD` | Contraseña de la base de datos | `minka_secret` |
| `POSTGRES_DB` | Nombre de la base de datos | `minka_db` |
| `POSTGRES_PORT` | Puerto expuesto de Postgres | `5432` |
| `BACKEND_PORT` | Puerto del API NestJS | `4000` |
| `WEB_PORT` | Puerto del web Next.js | `3000` |
| `METRO_PORT` | Puerto del Metro bundler | `8081` |
| `NEXT_PUBLIC_API_URL` | URL pública del API (usada en el browser) | `http://localhost:4000` |

## Arquitectura

```
┌─────────────────────────────────────────────┐
│              minka-network (Docker)          │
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
│  │  :8081  ◀── dispositivo físico/emu   │  │
│  └──────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
```

## Notas sobre React Native

El Metro Bundler corre dentro de Docker en el puerto `8081`. Para conectar tu dispositivo/emulador:

- **Android Emulator**: el emulador usa `10.0.2.2` como host de la máquina anfitriona. Configura la app para apuntar a `http://10.0.2.2:4000` para el API.
- **Dispositivo físico**: usa la IP local de tu máquina (`ifconfig` / `ip addr`).
- **iOS Simulator**: usa `http://localhost:4000` directamente.

## Estructura del repositorio

```
runkay-platform/
├── .gitmodules            ← URLs de los tres submodules
├── package.json           ← Workspace de npm y scripts de Turborepo
├── package-lock.json      ← Único lockfile de las tres apps
├── turbo.json             ← Tareas de Turborepo (lint, typecheck, test, build)
├── .nvmrc / .npmrc        ← Versión de Node y legacy-peer-deps
├── docker-compose.yml     ← Orquestación producción
├── docker-compose.dev.yml ← Overrides desarrollo (hot reload)
├── .env.example           ← Template de variables de entorno
├── Makefile               ← Comandos de conveniencia
├── runkay-web/             ← Submodule: Next.js
├── runkay-backend/         ← Submodule: NestJS
└── runkay-mobile/          ← Submodule: React Native
```
