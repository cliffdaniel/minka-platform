# Guía de contribución a Runkay

## Dónde trabajar

| Repositorio | Responsabilidad | Puerto local habitual |
| --- | --- | --- |
| `runkay-platform` | Docker Compose, revisiones de los submódulos y workspace de Turborepo (`package.json`, `package-lock.json`, `turbo.json`) | — |
| [`packages/rules`](packages/rules/README.md) (`@runkay/rules`) | Reglas compartidas por backend, web y mobile: RUC, WhatsApp, redes sociales, mensajes de error de esos campos y perfil incompleto. Vive en la plataforma, no es submódulo | — |
| [`runkay-mobile`](runkay-mobile/README.md) | App React Native para Android e iOS | `8081` para Metro |
| [`runkay-backend`](runkay-backend/README.md) | API NestJS y PostgreSQL | `4000` para la API, `5432` para la base |
| [`runkay-web`](runkay-web/README.md) | App web en Next.js | `3000` |

Clona la plataforma con sus submódulos. Para un clon existente, `git submodule update --init --recursive` prepara las revisiones que la plataforma tiene fijadas. Revisa los cambios locales antes de actualizar.

```sh
git clone --recurse-submodules https://github.com/jdanielarenasv/runkay-platform.git
cd runkay-platform
nvm use   # Node de .nvmrc (22.20)
npm ci    # instala las tres apps desde el lockfile de la raíz
```

La plataforma es un workspace de npm con Turborepo. Las dependencias se instalan **siempre desde la raíz**: los submódulos no tienen `package-lock.json` propio y `npm install` dentro de una app no se usa. Para agregar o cambiar una dependencia de una app, usa `npm install <paquete> -w runkay-web` (o `-w runkay-backend`, `-w RunkayApp`) desde la raíz e incluye el cambio de `package-lock.json` de la raíz en el commit de la plataforma.

Abre la raíz de `runkay-platform` como carpeta de trabajo en Claude Code o Codex para cargar las instrucciones compartidas. Si trabajas con un clon independiente de un submódulo, consulta esta guía desde la plataforma y el README del submódulo para sus comandos.

## Cómo hacer cambios

- Revisa `git status --short --branch` en el repositorio que vas a editar. Conserva los cambios que ya estaban en el árbol de trabajo y mantén el diff enfocado en la tarea.
- Si modificas un contrato de API o de autenticación, revisa los consumidores web y móvil afectados. Para cambios de esquema, verifica el camino de actualización de una base existente con datos de prueba.
- Si cambias un token en `docs/design-system/tokens.json`, ejecuta `node scripts/sync-tokens.mjs` para regenerar el CSS de Web y actualiza `runkay-mobile/src/theme/tokens.ts`. Un componente nuevo se agrega al [inventario](docs/design-system/inventario.md) y a las dos plataformas con su historia.
- Registra cada funcionalidad nueva o modificada en [FEATURES.md](FEATURES.md). Documenta en Swagger la entrada, respuesta, permisos y errores esperados de cada endpoint que agregues o cambies.
- Mantén credenciales, tokens y datos personales fuera de Git y de los logs. Usa variables de entorno para secretos y valores de ejemplo en la documentación.
- Usa `npm ci` en la raíz al preparar las dependencias (`.npmrc` ya activa `legacy-peer-deps`). Usa el Node de `.nvmrc`; mobile requiere 22.13 o posterior. Con `legacy-peer-deps` npm no instala los peers, así que la raíz fija `ajv-keywords` 3 (lo usa el backend con ajv 6) y web y mobile fijan `react` y `react-dom` en la misma versión: sin eso npm sube a la raíz versiones que no combinan. Incluye los cambios del `package-lock.json` de la raíz cuando cambien dependencias y deja fuera del commit los artefactos generados por las verificaciones (`.turbo/`, `dist/`, `.next/`).

## Estándar de código

- Usa TypeScript para código de aplicación y JavaScript moderno donde corresponda, como en scripts y archivos de configuración. Prefiere módulos ES, `const` y `let`, y `async` y `await`. Trata las entradas externas sin un tipo conocido como `unknown` y valídalas antes de usarlas. Usa `import type` para tipos que solo existen durante la compilación y conserva los imports de valor que requieren los decoradores o la inyección de dependencias.
- Usa nombres que expliquen la intención y el vocabulario del dominio, como `useSession` o `GetUpcomingEventsUseCase`. Conserva las convenciones, nombres y ubicaciones de los archivos vecinos. Coloca el cambio en el módulo responsable y actualiza sus consumidores si necesitas mover un archivo o cambiar su contrato.
- Mantén funciones y archivos enfocados en una responsabilidad. Separa una parte cuando tenga un propósito propio y la extracción facilite entenderla o probarla. Conserva juntas las partes que cambian juntas.
- Busca primero componentes, estilos, casos de uso, validaciones y clientes de API existentes. Extrae lógica común cuando comparte el mismo comportamiento y significado. Elige la implementación más directa que cubra el caso y tenga un punto claro de extensión cuando haga falta.
- Una regla de negocio que deben aplicar igual la API y los formularios va en `packages/rules` (`@runkay/rules`), no copiada en cada app. Cámbiala ahí, agrega su prueba en `packages/rules/src/*.test.ts` y corre `npm run verify`: Turborepo compila el paquete antes que las apps. `npm ci` lo compila solo (`postinstall`); si lo editas y corres una app directo, ejecuta `npm run build -w @runkay/rules`. Como el paquete no es un submódulo, su cambio se publica en la plataforma junto con la referencia de los submódulos que lo usan.
- Ejecuta el lint de cada submódulo que cambies (`npx turbo run lint --filter=<paquete>` desde la raíz o `npm run lint` dentro de la app). Para aplicar las correcciones automáticas de ESLint, usa `npm run lint -- --fix` y revisa el diff resultante.

## Arquitectura

Aplica DDD para organizar las funcionalidades por dominio y Clean Architecture para mantener las dependencias hacia adentro.

| Capa | Responsabilidad |
| --- | --- |
| `domain` | Entidades, reglas del negocio y contratos expresados con el vocabulario del dominio. |
| `application` | Casos de uso que coordinan las reglas y dependen de los contratos que necesitan. |
| `infrastructure` | Adaptadores de base de datos, HTTP, almacenamiento y servicios externos. |
| `presentation` o `interfaces` | Pantallas, rutas y controladores que traducen entradas y respuestas. Los módulos, rutas o hooks de entrada pueden ensamblar el caso de uso con sus adaptadores. |

Ubica primero el comportamiento y el módulo que lo posee. Una operación sencilla puede tener un solo caso de uso o reutilizar el que ya existe. Introduce un contrato cuando proteja un límite real, como persistencia o un servicio externo. Mantén el formato de transporte y los detalles de frameworks fuera de las reglas nuevas del dominio. Conserva la estructura de un módulo existente cuando el cambio sea puntual y deja cualquier migración de arquitectura para el cambio que la necesite.

## Cómo verificar

Ejecuta los comandos desde el repositorio correspondiente. Cubre el comportamiento que cambió y agrega una prueba de regresión si las pruebas existentes dejan ese caso sin cubrir.

Desde la raíz, `npm run verify` ejecuta `lint`, `typecheck`, `test` y `build` de las tres apps con Turborepo y reutiliza la caché de lo que no cambió. Para una sola app, filtra por su nombre de paquete: `npx turbo run lint typecheck test --filter=runkay-web`, `--filter=runkay-backend` o `--filter=RunkayApp` (`--filter=@runkay/rules` para el paquete compartido). Los comandos de la tabla también funcionan dentro de cada app.

| Cambios en | Verificación |
| --- | --- |
| Mobile | `npm run lint`, `npm run typecheck` y `npm test -- --runInBand` (incluye el render de todas las historias). Si cambia una pantalla o un flujo, pruébalo en el emulador o dispositivo correspondiente. Para un componente del catálogo, usa `npm run storybook` en lugar del Metro normal y recarga la app. |
| Backend | `npm run lint`, `npm run build` y `npm test -- --runInBand`. Para API o persistencia, ejecuta `npm run test:e2e -- --runInBand` con `DATABASE_URL` configurada para una base local de pruebas (su usuario debe poder crear bases: la prueba de migraciones usa bases desechables). Si cambia una entidad, agrega su migración y comprueba con `npm run db:check` que el esquema queda igual. |
| Web | `npm run lint`, `npm test` (Vitest) y `npm exec -- tsc --noEmit --incremental false`. Si tocas un componente o una historia, ejecuta también `npm run test:stories`. Para cambios de UI, abre la página afectada en el navegador. Para cambios de empaquetado, ejecuta `npm run build`. |
| Plataforma | `npm run verify` y `docker compose config --quiet`. Si cambia un Dockerfile o cómo arranca un servicio, construye la imagen (`docker compose build <servicio>`), levántala y comprueba que su `HEALTHCHECK` quede `healthy`. Variables, despliegue y respaldos: [docs/despliegue.md](docs/despliegue.md). |

Para probar autenticación en móvil, inicia PostgreSQL y el backend desde la raíz con `docker compose up -d postgres runkay-backend`. Desde `runkay-mobile`, ejecuta `npm start` en una terminal y `npm run android` en otra. La compilación nativa de iOS se verifica desde macOS con Xcode siguiendo el README de Mobile.

## Cómo entregar cambios

1. Revisa `git diff` y `git status` en los repositorios afectados. Agrupa los cambios en commits que describan un resultado concreto.
2. Cuando corresponda publicar cambios de un submódulo, publica primero sus commits y después actualiza y publica su referencia en `runkay-platform`. Así el commit al que apunta la plataforma se puede descargar.
3. En la entrega, indica qué cambió, qué comandos o flujos verificaste y qué queda pendiente por comprobar. Si una verificación falla, incluye el error relevante y el repositorio afectado.
