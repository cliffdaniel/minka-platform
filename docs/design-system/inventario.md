# Inventario del sistema de diseño Minka

Fuente única de qué componentes existen y cómo se llaman. Web y Mobile implementan **los mismos nombres**, con los tokens de [tokens.json](tokens.json). Los textos visibles van en español; los nombres de componentes, props y títulos de Storybook van en inglés, como en cualquier sistema de diseño.

## Design System v1 (en curso)

El sistema visual de Minka ahora sale del **Minka Design System v1** ([fuente/](fuente/README.md): README, tokens y la guía y vista de cada componente). Se aplica por fases (rama `feat/design-system-v1`). Sus valores están en [tokens.json](tokens.json) desde el 2026-12-02 (aprobados por el dueño), sincronizados en Web (`tokens.css`) y Mobile (`tokens.ts`). No se renombró ningún token del repo; la correspondencia con el sistema es: `ink-muted` → `color.muted`; `space-1…4` → `space.1…4`, `space-5` (24) → `space.6`, `space-6` (32) → `space.8`, `space-7` (48) → `space.12`, `space-8` (72) → `space.18`; `small` (14) → `typeSize.label`; `label` (12, mayúsculas) → `typeSize.caption`; `body-strong` → `typeSize.body` con `fontWeight.label`; `radius-sm/md/lg/pill` y `shadow-card/float` → `radius.*` y `shadow.card/float`. Grupo nuevo `letterSpacing` (variables `--minka-tracking-*`). Variantes de portada aprobadas fuera del README del sistema: `mountain-coral-*` (Andes rojizos, Ciclismo), `sea-violet-*` (mar violeta, Triatlón) y `dune-mint-*` (dunas verdes, Atletismo). Componentes del sistema: `Button` (átomo), `Chip` (átomo), `SearchBar` (molécula), `EventCover` (molécula), `EventCard` (organismo). **Excepción aprobada en el prompt del dueño:** `EventCover` y `EventCard` son molécula y organismo del sistema aunque nombran eventos; viven en `minka-web/src/presentation/components/PublicSite/` (no en `ui/`, que sigue sin vocabulario de Minka) y sus historias van en `Molecules/` y `Organisms/`. Una prueba (`theme/design-system-v1.test.ts`) rechaza colores, radios o sombras sueltos en los archivos del sistema v1.

## Panel con el Design System v1 (fase 4)

Paneles, indicadores y tarjetas llevan `shadow-card`; los radios viejos se cambiaron por los del sistema en `ui.css` (`field` → `sm`, `panel` → `md`, `hero` → `lg`, `shadow.raised` → `shadow.card`). `compact` (8 px) sigue para casillas, ítems de menú y botones chicos, porque el sistema no define un radio menor que 14 px. Los campos (`Input/fields.css`), el selector (`Select/select.css`) y el calendario (`Schedule/schedule.css`) usan tokens directos, sin colores de reserva. Los botones que envían un formulario van en `brand`. Colores de datos por disciplina: `disciplineAccent` en `PublicSite/cover-palettes.ts` (el tono más firme del paisaje, con 3:1 o más sobre `surface`).

## Mobile con el Design System v1 (fase 5)

Mismos tokens (`minka-mobile/src/theme/tokens.ts`, con `shadowFloat` como traducción de `shadow.float`) y mismos nombres que web: `Button` (`primary` en tinta, `brand`, `secondary` con borde fino), `Chip` (`variant` `pill` o `filter`, activo en tinta), `SearchBar` (molécula nueva), `EventCover` (molécula nueva, con `react-native-svg` y las mismas paletas: `molecules/EventCover/cover-palettes.ts`), `EventCard` (organismo nuevo en `components/Events/`) y `OrganizerEventCard` (la tarjeta de gestión, antes `EventCard`). `StatCard` acepta `accent` (en web se llama `tone`, porque en mobile `tone` ya colorea el texto de ayuda); los gráficos aceptan `color` por dato. `theme/mix.ts` mezcla colores como `color-mix`. Los radios `field`, `panel` y `hero` se quitaron de `tokens.json`: web y mobile usan `compact`, `sm`, `md`, `lg` y `pill`.

## Reglas

- Niveles de Atomic Design en Storybook: `Foundations`, `Atoms`, `Molecules`, `Organisms`, `Templates`. No hay nivel `Pages`: una pantalla es una composición de plantillas y no pertenece al catálogo.
- Título de historia: `Atoms/Button`, `Molecules/FormField`, etc. Un archivo de historias por componente.
- Un átomo no importa otros átomos con lógica propia. Una molécula compone átomos. Un organismo compone moléculas y átomos.
- Colores, espaciado, radios, tamaños de texto, sombras y tiempos salen de los tokens. Nada de hex sueltos en componentes.
- No se cambia la identidad visual (verde `#265846`). La tipografía oficial es **Geist** (y **Geist Mono** para código y teclas), en Web, Android e iOS; los tokens `font.sans` y `font.mono` de `tokens.json` la definen. Los archivos están en `docs/design-system/fonts/` (Web y documentación), `minka-web/.storybook/fonts/` (Storybook) y `minka-mobile/assets/fonts/` (Mobile), con su licencia OFL.
- Cada componente documenta sus variantes, estados (normal, foco, deshabilitado, error, carga cuando aplique) y tamaños en historias.

## Fundamentos (Foundations)

| Historia | Contenido |
| --- | --- |
| `Foundations/Colors` | Todos los colores de `tokens.json` agrupados (marca, neutros, estados), con nombre, valor y contraste contra el fondo. |
| `Foundations/Typography` | Escala (caption, label, body, section, display), pesos, interlineados y la familia real de la app. |
| `Foundations/Spacing` | Escala `space.1` a `space.12` con su medida visual. |
| `Foundations/Radius` | `compact`, `field`, `panel`, `hero`, `pill`. |
| `Foundations/Elevation` | Sombras y capas (`layers`). |
| `Foundations/Layout` | Anchos de barra, rail, altura de barras, tamaño mínimo de toque, breakpoints. |
| `Foundations/Motion` | Duraciones `fast` y `standard`. |
| `Foundations/Iconography` | Todos los íconos del sistema en una cuadrícula con su nombre. |

## Átomos (Atoms), 58

| # | Nombre | Variantes y props principales |
| --- | --- | --- |
| 1 | `Button` | `variant` (Design System v1): primary (tinta, la acción principal de una zona), brand (verde, la acción de un buscador o formulario), secondary (superficie con borde fino); también outline, ghost y danger. `size`: sm, md, lg. `loading`, `disabled`, `leadingIcon`, `trailingIcon` (Web: oculto mientras carga, como la flecha de «Entrar»), `fullWidth`, `compact="mobile"` (solo ícono en teléfonos). Con `href` es un enlace con el mismo aspecto; `linkAs`, y `target`/`rel` solo en modo enlace |
| 2 | `IconButton` | `icon`, `label` (accesible), `variant`, `size`. Con `href` (+ `linkAs`) es un enlace |
| 3 | `Link` | `href`, `tone`: brand, muted. `external`, `linkAs` |
| 4 | `Input` | `type`, `size`, `invalid`, `disabled`, `leading`, `trailing`. Web: `fieldSize="lg"` (54 px y anillo de foco de marca, para las pantallas de acceso), `leading` como prefijo fijo (`+51`), `labelAside` (un enlace al costado de la etiqueta, como «¿La olvidaste?») y `ref` al campo |
| 5 | `Textarea` | `rows`, `invalid`, `disabled`, `maxLength` con contador |
| 6 | `Select` | opciones nativas, `invalid`, `disabled`, `placeholder` |
| 7 | `Checkbox` | `checked`, `indeterminate`, `disabled`, `invalid` |
| 8 | `Radio` | `checked`, `disabled` |
| 9 | `Switch` | `checked`, `disabled`, `size` |
| 10 | `Slider` | `min`, `max`, `step`, `value`, `disabled` |
| 11 | `Label` | `required`, `optional` |
| 12 | `HelperText` | texto de ayuda de campo |
| 13 | `ErrorText` | mensaje de error de campo, `role="alert"` |
| 14 | `Icon` | `name`, `size`, `tone`. Web suma `arrow-right` y `smartphone` |
| 15 | `Badge` | `tone`: neutral, brand, success, warning, danger, info. `size` |
| 16 | `StatusDot` | `tone`, `pulse` |
| 17 | `Counter` | número con tope (`99+`) |
| 18 | `Tag` | etiqueta de texto, `tone` |
| 19 | `Chip` | `selected`, `removable`, `disabled`. Design System v1: `variant` `pill` (disciplinas) o `filter` (radio `sm`); con `href` (+ `linkAs`) es un enlace y `selected` se anuncia con `aria-current`. El activo va en tinta. Web: `as="span"` para una etiqueta fija sin acción |
| 20 | `Avatar` | `src`, `name` (iniciales), `size`, `decorative` (no se anuncia si el nombre está escrito al lado) |
| 21 | `Logo` | marca Minka, `variant`: full, mark |
| 22 | `Spinner` | `size`, `tone` |
| 23 | `Skeleton` | `shape`: line, block, circle |
| 24 | `ProgressBar` | `value`, `max`, `tone` |
| 25 | `ProgressCircle` | `value`, `size` |
| 26 | `Divider` | `orientation`, `label` |
| 27 | `Heading` | `level` 1-4, `tone` |
| 28 | `Text` | `size`: body, label, caption. `weight`, `tone` |
| 29 | `Caption` | texto secundario pequeño |
| 30 | `Kbd` | tecla de teclado |
| 31 | `InlineCode` | código en línea |
| 32 | `Tooltip` | `content`, `placement` |
| 33 | `Surface` | `elevation`: flat, raised. `padding`, `radius` |
| 34 | `Stack` | apila con `gap` y `align` |
| 35 | `Inline` | fila con `gap`, `wrap`, `align` |
| 36 | `Grid` | columnas con `gap`; `layout`: `quarters` (4 → 2 → 1), `thirds` (3 → 1), `main-aside` (2/3 + 1/3 → apilado), `fields` (campos de a dos → uno en móvil); `align="start"` para que cada celda tenga su altura. `GridItem span="full"` ocupa todo el ancho |
| 37 | `Container` | ancho máximo centrado |
| 38 | `Spacer` | espacio fijo con token |
| 39 | `Image` | `src`, `alt`, `ratio`, `fit` |
| 40 | `Thumbnail` | imagen cuadrada con borde y radio |
| 41 | `VisuallyHidden` | texto solo para lectores de pantalla |
| 42 | `SkipLink` | salto al contenido |
| 43 | `Time` | fecha y hora en horario de Perú |
| 44 | `ToggleButton` | `pressed`, `variant` |
| 45 | `Tab` | `selected`, `disabled` |
| 46 | `MenuItem` | `icon`, `tone`, `disabled`, `href`, `linkAs` |
| 47 | `ListItem` | `leading`, `trailing`, `selected` |
| 48 | `Breadcrumb` | un tramo del camino, `current` |
| 49 | `PaginationButton` | `page`, `current`, `disabled`; con `href` es un enlace. Design System v1: píldora con borde fino, la actual en tinta |
| 50 | `Rating` | `value`, `max`, solo lectura |
| 51 | `FocusRing` | demostración y utilidad del foco |
| 52 | `Banner` | franja de aviso, `tone` |
| 53 | `DisciplineIcon` | running, athletics, trail, triathlon, duathlon, cycling, swimming, fitness, other |
| 54 | `DisciplineBadge` | disciplina con ícono y nombre |
| 55 | `EventStatusBadge` | draft, published, completed, cancelled |
| 56 | `RoleBadge` | super_admin, organizer, athlete |
| 57 | `SignInButton` (solo Web) | Una forma de entrar en una grilla pareja: `icon` arriba y `label` corto debajo, `accessibleLabel` («Continuar con Google»); con `href` (+ `linkAs`) es un enlace. Borde fino, radio `md`, foco de marca |
| 58 | `ContourPattern` (solo Web) | Curvas de nivel decorativas en SVG para el fondo de un panel; dibujo fijo (sin azar), `aria-hidden`, toma `currentColor` |

## Moléculas (Molecules), 29

Piezas genéricas que componen átomos. Ninguna conoce el dominio de Minka.

`StatCard` acepta `tone` (Design System v1: `brand`, `sky`, `sun`, `coral`, `violet` o `mint`; tiñe suavemente el ícono, en tinta); `BarChart` y `DonutChart` aceptan `color` (token) por dato; `FormField`, `PasswordInput` (Web, con `fieldSize="lg"`: el botón de mostrar es un ícono de ojo), `CodeInput` (solo Web: código de un solo uso en casillas de un dígito; `name`, `label`, `length`, `error`, `hint`, `disabled`, `onChange`, `onComplete`; pegar el código entero lo reparte y la primera casilla lleva `autocomplete="one-time-code"`; `ref` con `focus` y `clear`), `PasswordStrength` (solo Web: barra de 3 tramos y la ayuda bajo una contraseña nueva, con la regla real de `@minka/rules`; `value` e `id` para `aria-describedby`), `SearchField`, `Pagination` acepta `hrefTemplate` (con `{page}`) para paginar con enlaces sin JavaScript; `SearchBar` (Design System v1: formulario GET en píldora con botón de marca; `elevation` `float` sobre un héroe o `flat` en barras; acepta campos ocultos), `SearchSelect`, `DatePicker`, `TimePicker`, `ScheduleField`, `FileUpload` (genérico: `label`, `help`, `accept`, `preview`, `error`; se apila sola en columnas de menos de 420 px), `Dropzone` (solo Web: zona para arrastrar y soltar varios archivos o elegirlos con el botón; `label`, `help`, `accept`, `multiple`, `disabled`, `error`, `chooseLabel`, `dropLabel` y `onFiles`, que recibe los archivos sin filtrar), `UploadList` (solo Web: cola de subida; `items` con `name`, `detail`, `status` `queued`, `uploading` con `progress` en `ProgressBar`, `done` o `error` con su mensaje y `retryable`; resumen «3 de 40 subidas · 1 con error», `onRetry`, `onRemove` y `actions` para toda la cola; la lista se desplaza dentro de 360 px), `FormFooter` (pie de formulario: `note` a la izquierda y `actions` a la derecha, Descartar y la acción principal; se apila en móvil), `Alert`, `Toast`, `Breadcrumbs`, `Pagination` (con `pageSize`, `pageSizeOptions`, `onPageSizeChange` y `total` se vuelve una barra: «Filas por página» y «1–10 de 24» a la izquierda, páginas a la derecha; se apila en móvil), `Tabs`, `SegmentedControl`, `ButtonGroup`, `Stepper`, `EmptyState`, `StatCard` (`label`, `value`, `icon` en un recuadro destacado, `detail` y `trend`: flecha, texto como «+25 %» y color `success`, `danger` o neutro; `trendContext` dice con qué se compara para lectores de pantalla), `Panel`, `Card` (`media`, `title`, `meta`, `actions`), `BreakdownList` (desglose en tarjeta: `items` con `label`, `value`, `percent`, `detail`, `leading`; el % del total va junto al valor y la barra se escala contra el mayor), `BarChart` (barras verticales: `label`, `items` con `id`, `label` y `value`, `formatValue`; escaladas contra el mayor), `DonutChart` (dona con leyenda de color, valor y %: `label`, `items`, `centerValue`, `centerLabel`; tonos `chart-*` en orden y «otros» en `border-strong`), `TrendChart` (solo Web: columnas compactas para una serie larga, como un dato por día, que no cabe en `BarChart`; `label`, `items` en orden, `formatValue`, `height` y `color` (token); sin valor sobre cada columna, con «Máximo» como escala y el primer y último dato en el eje; su nombre accesible resume total, máximo y rango). Los tres gráficos traen «Ver como tabla», un nombre accesible con todos los datos y los estados `status` (`loading`, `error` con `onRetry`) y vacío (`emptyTitle`); Mobile los dibuja con `react-native-svg`, usa `accessibilityLabel` en lugar de `label` y acepta `shortLabel` en las barras para el eje («Mar») sin perder el nombre completo en el resumen hablado, `DropdownMenu` (disparador + `MenuItem`, `header`, opciones con `href`) y `AvatarGroup`. `Panel` vive en el catálogo con una anatomía fija: cabecera con `title` (y `description`) a la izquierda y `action` (botón, enlace o selector) a la derecha, separada por una línea; `metrics` (números clave); el contenido; y `footer` (`{ label, href }`, por ejemplo «Ver todo», con `linkAs`). `StatCard` acepta `detail` bajo el valor (`helper` en Mobile). Dentro de una fila de `Grid`, `Panel` ocupa todo el alto de la fila y deja el `footer` abajo.

## Organismos (Organisms), 16

Secciones completas que componen moléculas y átomos. **Son genéricos: reciben datos y contenido por props y no conocen eventos, organizadores ni roles.** Si un componente nombra algo de Minka, es de producto y va en el grupo `Product`.

**Enlaces del router.** `Link`, `Button`, `IconButton`, `MenuItem`, `DropdownMenu`, `Navbar`, `Sidebar` y `TabBar` aceptan `href` y, en Web, `linkAs` (por defecto `a`; la app pasa `next/link` para navegar sin recargar). En Mobile la navegación va por `onPress`/`onSelect`.

| Nombre | Para qué sirve | Props principales |
| --- | --- | --- |
| `Navbar` | Barra superior | `brand`, `brandOn` (`'compact'`: solo sin barra lateral), `leading` (por ejemplo volver), `items` (`label`, `href`, `current`), `actions`, `onMenu` en pantallas pequeñas. `variant`: `solid` (aplicaciones), `plain` (sitio público, navegación en píldora) o `floating` (como `plain`, sobre el héroe); en el teléfono la navegación de `plain`/`floating` pasa a una segunda fila |
| `Sidebar` | Navegación lateral | `sections` (`title`, `items` con `id`, `label`, `icon`, `href`, `current`, `badge`), `collapsed` (`true` o `'auto'`: riel en tablet), `header`, `footer`, `account` (`name`, `detail`, `avatarUrl`: fija al pie). Design System v1: barra clara; el destino actual en `brand-soft` con texto en tinta |
| `TabBar` | Destinos principales en móvil | `items` (`id`, `label`, `icon`, `badge`, `href`), `value`, `onChange` |
| `Footer` | Pie de página | `brand`, `columns` (`title`, `links`), `legal`. Design System v1: sobre el fondo de la página con un borde fino arriba |
| `Hero` | Bloque de bienvenida | `title`, `description`, `actions`, `media`, `align` |
| `PageHeader` | Cabecera de pantalla | `title`, `description`, `breadcrumbs`, `status`, `actions` |
| `Form` | Formulario por campos | `fields` (`type`: text, email, password, textarea, select, checkbox, switch; `name`, `label`, `required`, `helper`, `options`), `onSubmit(values)`, `submitLabel`, `pending`, `error` y validación con mensajes |
| `FilterBar` | Barra de herramientas de una lista | `searchLabel`, `filters` (`id`, `label`, `options`), `value`, `onChange`, `actions` (a la derecha: «Exportar», «Nuevo …»); buscador a la izquierda; se apila en móvil |
| `DataTable` | Tabla de datos | `columns`, `rows`, `rowKey`, `sort`, `onSortChange`, `loading`, `emptyTitle`, `stackOn: 'mobile'` (cada fila como tarjeta en pantallas pequeñas), columnas con `kind: 'actions'` (acciones por fila: última columna; en móvil al pie de la tarjeta), `emptyAction` y `emptyDescription` (por ejemplo «Limpiar filtros»). Design System v1: encabezado en `chip-bg`, filas con borde fino, marco con radio `md` |
| `Dialog` | Diálogo modal centrado | `open`, `title`, `onClose`, `children`, `actions` |
| `Drawer` | Panel lateral | `open`, `side`, `title`, `onClose`, `children`, `actions` |
| `CollectionView` | Lista o cuadrícula con estados | `items`, `renderItem`, `layout`, `loading`, `error`, `onRetry`, `emptyTitle` |
| `StatsGrid` | Cuadrícula de métricas | `title`, `stats` (`label`, `value`, `delta`, `tone`, `icon`) |
| `Accordion` | Secciones plegables | `items` (`id`, `title`, `content`), `multiple` |
| `Wizard` | Flujo por pasos | `steps` (`id`, `label`, `content`, `valid`), `onFinish`, `value`, `busy` (Web and Mobile: while finishing, the finish button shows loading and «Atrás» and the finish button are disabled) |
| `Timeline` | Línea de actividad | `items` (`id`, `title`, `description`, `time`, `dateTime`, `fullTime`, `icon`, `tone`); con `dateTime`, `time` va en un `<time>` y `fullTime` se ve al pasar el cursor y lo leen los lectores de pantalla; en Mobile, la fecha completa va en `accessibilityLabel` |

## Producto (Product)

Componentes que usan el vocabulario de Minka. Se documentan en Storybook bajo `Product/` para probarlos, pero **no forman parte del sistema de diseño**: son envoltorios finos que **componen** los componentes genéricos de arriba y no traen estilos propios de navegación, paneles ni formularios.

El sitio público (`PublicSite/public-site.css` y `Landing/landing.css`) agrega decoración y animación de producto con tokens: fondos `ink` y `brand`, vidrio con `color-mix`, franjas y anillos en `chart-amber` (solo decorativo, nunca lleva texto), y los tokens `typeSize.display-hero` (88) y `motionMs.slow` (640) agregados para la portada.

| Producto | Compone |
| --- | --- |
| `DashboardShell` | Plantilla `DashboardLayout` con `AppSidebar`, `AppTopBar` y `AppTabBar` |
| `BetaGateView` (`/beta`, solo Web) | Tarjeta con `Logo`, `Heading`, `Text` y `BetaGateForm`: `Input` «Código de acceso» con su error y `Button` «Entrar» |
| `BetaBanner` (solo Web) | `Banner` `info` de ancho completo con «Versión beta de demostración. Los datos pueden cambiar.» mientras `MINKA_BETA_MODE=true` |
| `AppSidebar` | `Sidebar` con `collapsed="auto"`, `Logo` y los destinos del rol |
| `AppTabBar` | `TabBar` con los destinos del rol |
| `AppTopBar` | `Navbar` con `leading` (volver), `brandOn="compact"`, `Button` «Nuevo evento» (`compact="mobile"`) y el menú de la cuenta; sin título (va en el `PageHeader`) |
| `AccountMenu` | `DropdownMenu` con `Avatar`, nombre y rol en `header`, perfil y cierre de sesión |
| `NotificationBell` (solo Web) | `DropdownMenu` con `Icon` `bell` y `Badge` con los avisos sin leer; `header` «Avisos» con cuántos faltan leer; cada aviso es un `MenuItem` con enlace (`bell` sin leer, `check` leído) y «Marcar todo como leído». Va en `AppTopBar` antes de `AccountMenu` |
| `EventResultsView` (`/eventos/[id]/resultados`, solo Web) | `Breadcrumbs`; por modalidad, `DataTable` oficial con `stackOn="mobile"` y, aparte, «Clasificación comunitaria» con `Badge` «No oficial», `Alert` `warning` que explica que no es una posición oficial y otra `DataTable` con `Link` externo a la actividad; `EmptyState` sin resultados |
| `ResultsDesk` (`/dashboard/eventos/[id]/resultados`, solo Web) | Tres `Panel`: oficiales con `metrics`, `Select` de modalidad, `FileUpload` del CSV, `Alert` con el resumen y los problemas por línea y `DataTable`; «Por vincular» con `Select` de la inscripción y `Button` «Vincular»; «Tiempos autodeclarados» con `Badge` y `Button` «Ocultar»/«Mostrar» |
| `CircuitPublicView` (`/circuitos/[id]`, solo Web) | `Breadcrumbs` (organizador y circuito); «Sobre el circuito»; «Fechas» en tarjetas con «Fecha N», `Badge` «Realizada»/«Próxima» y «Final», enlace al evento y «Ver resultados»; «Clasificación» con `CircuitStandings`; «Cómo se calculan los puntos» como lista |
| `CircuitStandings` (en `CircuitPublicView` y `CircuitEditor`, solo Web) | Por grupo, un título y un `DataTable` con `stackOn="mobile"`: puesto, nombre, club, puntos por fecha (tachados si no cuentan), total y fechas que cuentan; `EmptyState` «Aún no hay resultados oficiales cargados» |
| `CircuitsListView` (`/dashboard/circuitos`, solo Web) | `Panel` «Nuevo circuito» con `Input` nombre y temporada, `Textarea` descripción, `Alert` y `Button` «Crear circuito»; `Panel` «Mis circuitos» con `DataTable` (`Link` al circuito, fechas, `Badge` del estado) y `stackOn="mobile"` |
| `CircuitEditor` (`/dashboard/circuitos/[id]`, solo Web) | `Panel` «Publicación» con `Badge` del estado, `Alert` si faltan fechas y `Button` publicar, volver a borrador, ver página o eliminar borrador; `Panel` de datos (`Input` nombre, temporada y número de la primera fecha en Minka, `Textarea`); `Panel` «Fechas» con la lista ordenada (`Checkbox` «Final», `Button` subir, bajar y quitar) y `Select` + `Button` «Agregar fecha»; `Panel` «Grupos de la clasificación» con `Textarea` y «Sugerir grupos desde las fechas»; `Panel` «Equivalencias» con un `DataTable` por fecha y un `Select` de grupo por modalidad y categoría; `Panel` «Reglas de puntos» (`Input`, `Switch` «La final vale doble», `Alert` `warning` si ya está publicado); vista previa con `CircuitStandings`. Cada panel muestra su `Alert` al guardar |
| `AthleteCircuitsPanel` (en `PassportView`, solo Web) | `Panel` «Circuitos» con `DataTable` y `stackOn="mobile"`: `Link` al circuito con su temporada, grupo, puesto («3.º de 25»), puntos y fechas que cuentan; no se muestra si está vacío |
| `SelfReportButton` (en `MyRegistrationsView`, solo Web) | `Button` «Registrar mi tiempo» o «Cambiar mi tiempo» que abre `Dialog` con `Input` del tiempo y del enlace de Strava o Garmin, `Alert` de error y `Button` «Guardar tiempo»; el resultado se muestra con `Badge` «Oficial» o «No oficial» |
| `PassportView` (`/dashboard/pasaporte`, `/dashboard/pasaporte/[id]` y `/deportistas/[slug]`, solo Web) | `Panel` de resumen con `Badge` de disciplinas y `Alert` (público, privado o menor); logros en tarjetas propias (`athletes.css`, solo tokens) con `Badge` «Logrado»/«Pendiente» y `ProgressBar`; `DataTable` de mejores tiempos e historial con `stackOn="mobile"`, `Badge` «Oficial»/«No oficial» y `Link` al evento; `EmptyState` sin eventos; miniaturas de las fotos compradas con enlace a la galería; `Button` al pasaporte de cada persona a cargo; «Circuitos» con `AthleteCircuitsPanel` |
| `KitDesk` (`/dashboard/eventos/[id]/kits`, solo Web) | `Panel` «Entregar un kit» con `KitScanner` y `SearchBar` del código y la tarjeta del kit (`Badge` del estado y «Falta firmar», `Alert` `warning` si faltan firmas, `Input` «Entregado a», `Button` «Marcar kit entregado»); `Panel` «Kits y dorsales» con `metrics`, «Numerar dorsales» (`Select` de modalidad, `Input` del número), `FileUpload` «Cargar dorsales desde un CSV» con `Button` «Descargar inscritos (CSV)» y `Alert` de las filas que no se aplicaron, `SearchField` y `DataTable` con `stackOn="mobile"`; `Dialog` para poner o cambiar un dorsal; «Deshacer» (`Button` `outline`) durante 5 minutos tras la entrega; para el organizador, `dl` «Kits entregados por persona» y `Button` «Descargar registro de entregas (CSV)». Con acceso de staff solo quedan el escáner, el buscador, la tarjeta y la tabla sin dorsales |
| `KitScanner` (en `KitDesk`, solo Web) | `Button` «Escanear QR con la cámara» (`brand`, `lg`, ancho completo) que abre un `video` cuadrado con la cámara trasera, `Caption` y `Button` «Cerrar cámara»; `Alert` `warning` si no hay cámara o el QR no es de un kit. Lee con `BarcodeDetector` o `jsqr` |
| `EventStaffPanel` (en `/dashboard/eventos/[id]`, solo Web) | `Panel` «Staff del evento» con `metrics`, `Input` del correo y `Button` «Invitar», `DataTable` con `stackOn="mobile"` (`Badge` del estado, `Button` «Reenviar», «Cancelar invitación» o «Quitar acceso») e `Input` de los días de acceso después del evento |
| `StaffInvitationView` (`/staff/invitacion`, solo Web) | Como `GuardianInvitationView`: `PublicShell`, `Text` del evento y del permiso, `Button` «Entrar para aceptar» y «Crear una cuenta», `Alert` si la cuenta es otra y `Button` «Aceptar y ayudar» |
| `StaffEventsView` (`/dashboard/entrega-de-kits`, solo Web) | `Panel` «Tus eventos» con una tarjeta por evento (`Text`, `Caption` de la fecha y del fin del acceso, `Button` «Entregar kits») o `EmptyState` |
| `CompanionForm` (en `RegistrationWizard` y `CompanionsPanel`; Web and Mobile, Mobile only in `RegistrationWizard`) | `Input` de nombre, documento, fecha de nacimiento, correo y celular, `Select` del tipo de documento; `Alert` con `Link` «agregarla como menor a cargo» si tiene menos de 18; `Button` guardar y cancelar (while saving, guardar shows loading and cancelar is disabled; a double click saves once) |
| `CompanionsPanel` (`/dashboard/perfil`, solo Web) | `Panel` «Otras personas que inscribes» con la lista de adultos sin cuenta, `Badge` del enlace enviado o pendiente, `Button` «Corregir datos» (abre `CompanionForm`) y «Reenviar enlace», `Alert` con el resultado |
| `OwnAccountInvite` (en `DependentView`, Web y Mobile) | `Text` que explica el traspaso, `Input` del correo de la persona que cumplió 18, `Alert` con el resultado y `Button` «Enviar invitación» |
| `AthleteProfileView` (`/dashboard/perfil`, Web and Mobile) | Web: one page of `Panel`s. Mobile: `Tabs` «Mis datos» / «Personas a mi cargo»; `Panel` «Tu perfil» with `ProfileCompletion` (`ProgressBar` and `Text` of what is missing), one `Panel` per section with its own `ProfileSectionForm` («Guardar», `Alert` with the result), `HealthForm`, `Switch` of the public passport; «Personas a mi cargo» with `DependentsList` (`ListItem`, `Badge` «Ya cumplió 18», `Button` «Ver ficha») or `EmptyState`, and (Mobile) `Panel` «Invitación de apoderado» with `Button` «Abrir una invitación» |
| `AthleteFields` (`BasicFields`, `SportsFields`, `KitFields`, `EmergencyFields`, `HealthFields`; Web and Mobile) | `Input`, `FormField` with `Select` (`SearchSelect` for the region in Mobile), `DatePicker` (Mobile) for the birth date, `Checkbox` + `Select` per discipline, `Textarea` for health; labels and messages from `@minka/rules` |
| `HealthForm` (Web and Mobile) | `HealthFields`, `Checkbox` with the health consent, `Alert` and `Button` «Guardar datos de salud» / «Retirar autorización y borrar» |
| `DependentView` (`/dashboard/perfil/menores/[id]`, Web and Mobile) | `Alert` (just added, turned 18), `Panel` «Su propia cuenta» with `OwnAccountInvite`, `ProfileCompletion`, the section forms, `HealthForm`, `GuardiansPanel` and `RemoveDependentButton` (`Button` `danger` and `Dialog` to confirm) |
| `GuardiansPanel` (in `DependentView`, Web and Mobile) | List of guardians (`ListItem` in Mobile) with `Badge` «Principal» or `Button` «Quitar»; `Input` «Invitar a otro apoderado», `Alert` and `Button` «Enviar invitación» for the primary guardian, `Text` for the others |
| `NewDependentForm` (`/dashboard/perfil/menores/nuevo`, Web and Mobile) | `Heading` per block, `BasicFields` (minor), `EmergencyFields`, `KitFields`, `FormField` + `Select` of the relationship, `Checkbox` with the guardian declaration, `Alert` and `Button` «Agregar a mi cargo» (`brand`, `lg`) |
| `WelcomeWizard` (`/dashboard/bienvenida`, Web and Mobile) | `Wizard` of 3 steps («Tú», «Tus deportes», «Tu contacto de emergencia») with live errors, `Checkbox` «También inscribo a mis hijos…», `Alert` and `Button` `ghost` «Completar después» |
| `GuardianInvitationView` (`/apoderados/invitacion`, Web and Mobile) | Web: inside `PublicShell`. Mobile (no deep links): `Input` «Enlace de la invitación» and `Button` «Abrir invitación», then the same `Text` of who invites and for whom, `Alert` if the account is another one and `AcceptInvitationForm` (`Select` of the relationship, `Checkbox` with the declaration, `Button` «Aceptar y quedar a cargo») |
| `TransferSlot` (en `MyRegistrationsView`, solo Web) | `Button` «Ceder mi cupo» que abre `Dialog` con `Text` de las condiciones, `Input` del correo y `Button` «Enviar el enlace»; con un ofrecimiento pendiente, `Text` a quién y hasta cuándo y `Button` «Anular el ofrecimiento»; `Alert` con el resultado |
| `YapePaymentStep` (en `MyRegistrationsView` y `PhotoOrderView`, solo Web; dice a quién se paga: el organizador o el fotógrafo) | `Text` «Paga exactamente» con el monto en grande, la imagen del QR de Yape con `Button` «Descargar QR», `dl` con el número (y `Button` «Copiar») y el titular, la lista de los tres pasos y, solo en el celular, el aviso para pagar desde el mismo teléfono |
| Lectura de la captura (`PaymentProofReview`, en `OrderReviewPanel` y `PhotographerOrdersPanel`, solo Web) | `Badge` del resultado («Coincide» `success`, «Revisar» `warning`, «No se pudo leer» o «Revisar a mano» `neutral`, «Leyendo la captura…» `info`), lista de motivos, el código de seguridad en grande con su `Text` de ayuda, `dl` del monto, la hora, el destinatario y la operación leídos, la miniatura de la captura que abre `Dialog` y `Checkbox` «Ya lo comprobé en mi Yape» antes de `Button` «Confirmar pago» cuando no coincide |
| `EventDocumentsPanel` (`/dashboard/eventos/[id]/documentos`, solo Web) | `Panel` «Subir un documento para firmar» con `Input` del título, `Select` de quién firma y `FileUpload` del PDF; por documento, `Panel` con `Badge` de la versión, `Button` «Ver PDF», «Descargar firmados (ZIP)», «Subir versión nueva» (con `Checkbox` «Pedir que firmen otra vez quienes ya firmaron») o «Cambiar el PDF» y «Quitar» si nadie firmó; sin documentos, `EmptyState`, y la lista de inscritos con `Badge` «Firmado (versión N)» o «Falta firmar» y `Button` «Descargar» |
| `DocumentSigningFlow` (`/dashboard/inscripciones/firmar`, solo Web) | Por documento, `Panel` con `DocumentViewer`, `Checkbox` «Leí el documento completo», `fieldset` de por quién firma (`Checkbox` «Firmo como apoderado de…»), `dl` con el nombre y el documento del perfil, `SignaturePad`, `Input` del código con `Button` «Enviarme el código» o «Reenviar», aviso de firma electrónica, `Alert` de error y `Button` «Firmar»; al terminar, `Alert` `success` y `SignedDocumentsList` |
| `DocumentViewer` (en `DocumentSigningFlow`, solo Web) | El PDF dibujado con pdf.js en `canvas` dentro de un recuadro con desplazamiento propio (`documents.css`, solo tokens), `Skeleton` mientras carga, `Alert` si no se puede mostrar y `Button` «Abrir el PDF» y «Descargar» |
| `SignaturePad` (en `DocumentSigningFlow`, solo Web) | `SegmentedControl` «Dibujar» o «Escribir mi nombre»; recuadro `canvas` para firmar con el dedo o el mouse con `Button` «Borrar la firma», o `Input` «Tu nombre completo» con la vista previa en letra manuscrita |
| `SignedDocumentsList` (en `DocumentSigningFlow` y `MyRegistrationsView`, solo Web) | Lista de documentos firmados con `Text` del título, por quién, versión, fecha y código de verificación, y `Button` «Descargar» y «Verificar» |
| `SignatureVerificationView` (`/verificar` y `/verificar/[codigo]`, solo Web) | `PublicShell`; `Alert` `success` con `dl` de título, evento, fecha, huella SHA-256 e iniciales, o `Alert` `danger` si el código no existe; formulario `GET` con `Input` «Código de verificación» y `Button` «Verificar» |
| `RegistrationTransferView` (`/ceder-cupo`, solo Web) | `PublicShell` con tarjeta: `Text` de quién cede, evento y modalidad, `Button` «Crear mi cuenta» y «Ya tengo cuenta: entrar», `Alert` si la sesión es de otro correo o el enlace ya no sirve, `LegalConsentField`, `Button` «Aceptar el cupo» y «Revisar mi perfil» |
| `ProfileClaimView` (`/reclamar`, solo Web) | `PublicShell` con tarjeta: `Text` de quién inscribió o invitó, `Button` «Crear mi cuenta» y «Ya tengo cuenta: entrar», `Alert` si la sesión es de otro correo o el enlace ya no sirve, y `Button` «Tener mi perfil en mi cuenta» |
| `AuthPageLayout` | Acceso (rediseño de dic. 2026, `docs/rediseno-acceso/`): en escritorio, a la izquierda sobre `canvas` y sin tarjeta, `Logo` con el enlace para cambiar de modo, título, bajada, aviso opcional y el formulario de 420 px; al pie, «Pide tu acceso de organizador» y «Ver eventos sin cuenta». A la derecha, un panel `brand-soft` con `ContourPattern`, `Chip` fijos de disciplinas, el titular, la `Foto` de un organizador (con la etiqueta «Gratis para deportistas» o «Próximo evento») y, al crear cuenta, tres beneficios (`Icon`). En el teléfono el panel es una cabecera con el logo, el cambio de modo, el titular y la foto en miniatura |
| `SignInOptions` (solo Web) | Grilla de 3 × 2 de `SignInButton`: Google, Apple, Facebook, Strava, Garmin (logos en sus colores de marca, de terceros) y «Celular» (`Icon` `smartphone`). Va arriba de `Divider` «o con tu correo» |
| `AuthUpcomingEvent` (solo Web) | Tarjeta del próximo evento sobre la foto del panel al iniciar sesión: `EventDate`, disciplina y modalidades, título con enlace e `Icon` `map-pin` con lugar y hora |
| `PhoneCodeForm` (solo Web) | Entrar o vincular un celular en dos pasos: `Input` `lg` con `+51`, `SegmentedControl` del canal (WhatsApp o SMS) y `Button` de marca; luego `CodeInput`, `Button` «Verificar», reenvío con cuenta regresiva y «Cambiar número». `Alert` si la API aún no puede enviar códigos |
| `PhoneSignUpForm` (`/login/completar`, solo Web) | `Text` con el celular enmascarado, `Input` de nombre y correo opcional, `LegalConsentField`, `Alert` y `Button` de marca |
| `AccountPhonePanel` (en Mi cuenta, solo Web) | El celular con `Badge` «Verificado» y «Quitar celular» con confirmación, o «Agregar celular», que abre `PhoneCodeForm`; `Alert` con el resultado |
| `AccountProfile` (solo Web) | «Tus datos» en Mi cuenta: `Avatar`, nombre, tipo de cuenta, correo («Sin correo» en una cuenta creada con el celular) y forma de acceso (contraseña, red social o celular). Solo lectura |
| `SocialSignUpForm` (solo Web) | `Text`, `Input`, `Alert`, `Button` y `Link`, como `AuthForm` |
| `EventsTable` (`/dashboard/eventos`) y `UsersTable` (`/dashboard/usuarios`) | Patrón de lista: `Panel` con `FilterBar` (buscador, filtros, «Exportar CSV», «Nuevo …»), `DataTable` con acciones por fila, `Pagination` con filas por página; «Ver programa» abre un `Drawer`, «Nuevo organizador» un `Dialog`; en Usuarios, el estado de cada cuenta es un `Badge` y «Desactivar cuenta» (en `DropdownMenu`) pide confirmación en un `Dialog` |
| `EventsListView` y `UsersListView` (Mobile) | El mismo patrón con `CollectionView` de tarjetas en lugar de tabla y sin «Exportar CSV»; «Ver programa» abre un `Dialog`; en Usuarios, estado con `Badge` y «Desactivar» o «Reactivar» al pie de cada organizador |
| `DashboardView` (`/dashboard`) / `DashboardHome` (Mobile) | `Grid` (`quarters`, `main-aside`, `thirds`) con `StatCard`, `Panel`, `BarChart`, `DonutChart`, `BreakdownList`, `DataTable` y `Timeline`; `PeriodSelect` (un `Select`) en las acciones del `PageHeader`. Design System v1: cada indicador con su `tone` (eventos `brand`, organizadores `sky`, ciudades `sun`, próximo evento `coral`, próximos `mint`, perfiles incompletos `violet`) y la dona por disciplina con `disciplineAccent` |
| `DashboardShell` (Web) / `AppDashboardLayout` (Mobile) | Plantilla `DashboardLayout` con `AppSidebar`, `AppTopBar` y `AppTabBar` |
| `PublicShell` (solo Web) | Marco del sitio público: `PublicHeader` (plain), `main` y `PublicFooter` |
| `PublicHeader`, `PublicFooter` (solo Web) | Design System v1: `Navbar` (`plain` o `floating`) con `Logo`, Eventos, Disciplinas, Organizadores, «Entrar» (`Button` ghost) y «Crear cuenta» (`Button` primary), más el enlace para saltar al contenido; `Footer` con Explora, Tu cuenta, Minka (créditos de las fotos) y Legal (términos, privacidad y Libro de Reclamaciones) y los valores de Minka |
| `LandingView` (`/`, solo Web) | Home v4 (`minka-web/docs/design/home-v4.html`) armado con el Design System v1: `PublicHeader` flotante, héroe con `EventCover` o `Foto`, `SearchBar`, tarjeta del próximo evento, `Chip` de disciplina y filtros de ciudad y fecha en la dirección, «Lo más destacado» (`FeaturedEvents`), «Descubre más eventos» (`EventCard`), disciplinas, ciudades (`Chip`), bloques con `Button` y `PublicFooter`. Un solo `h1`. Solo tokens |
| `EventCover` (molécula del Design System v1, solo Web por ahora) | Paisaje en SVG: Andes (Running, Ciclismo), mar (Natación, Triatlón) y dunas (Atletismo, Duatlón, Trail), teñido solo con tokens (`sunset-*`, `mountain-*`, `sea-*`, `dune-*` y las variantes `mountain-coral-*`, `sea-violet-*`, `dune-mint-*`); decorativo (`aria-hidden`). Paletas en `cover-palettes.ts` |
| `EventCard` (organismo del Design System v1, solo Web por ahora) | Portada `EventCover` (o `Foto`) de 168 px con la fecha (`EventDate`) y la disciplina, nombre, ciudad y hora, distancias en chips y organizador al pie; un solo enlace (el título). Sin precios |
| `EventsCatalogView` (`/eventos`, solo Web) | Design System v1: `PublicShell`, `Breadcrumbs`, `SearchBar` compacto, `EventFilters`, cuadrícula de `EventCard`, `Pagination` con enlaces, `Alert` si falla la API, `EmptyState` sin resultados y `CoverBlock` para crear cuenta |
| `EventFilters` (solo Web) | Chips de disciplina (`Chip` como enlaces, con cifra opcional) y formulario GET con ciudad, fecha y `Button` «Aplicar»; conserva el texto buscado. Lo usan el home y `/eventos` |
| `CoverBlock` (solo Web) | Bloque con `EventCover` de fondo, etiqueta, título y una acción (`Button`) o nota. «Para organizadores», «Para deportistas» y la invitación de `/eventos` |
| `OrganizerPublicProfile` (Web) / `OrganizerPage` (Mobile) | Web (Design System v1): `Breadcrumbs`, banda `brand-soft` con `Avatar`, contacto (`Button` de WhatsApp y de correo, `Link` a la web y a las redes) y cuadrícula de `EventCard`; va dentro de `PublicShell` |
| `EventDetailView` (`/eventos/[id]`, solo Web) | Design System v1: `Breadcrumbs`, etiquetas, tarjeta de fecha (`EventDate`), portada con `Foto`, modalidades, programa, categorías (`groupCategories`), recorrido y lugar, `EventRegistrationPanel`, organizador con `Avatar` y relacionados con `EventCard` |
| `PhotoCreditsView` (`/creditos`, solo Web) y `Foto` | Créditos desde `photo-registry.ts` con «Foto: autor · evento, año». `Foto` muestra una foto con crédito visible solo si la ruta está permitida (`photo-source.ts`: `public/fotos/` siempre, la carpeta de desarrollo fuera de producción); si no, `EventCover` |
| `ProfileHistory` | `Panel` con `Timeline`, `EmptyState`, `Alert` y «Ver cambios anteriores» |
| `ProfileCompletionNotice` | `Alert` de aviso con `Button` «Completar perfil» |
| `OrganizerEventCard`, `EventList` | Tarjeta de gestión del panel (antes `EventCard`, renombrada para dejar ese nombre al Design System v1): `Card`, `CollectionView`, `ListItem` con `Avatar` y `RoleBadge` |
| `EventForm`, `OrganizerForm`, `OrganizerProfileForm`, `AuthForm`, `PasswordForm` | `FormField`, `Input`, `Textarea`, `Stack`, `Inline`, `Alert` |
| `EventProgramDetails`, `DisciplineSelect` | `Accordion`, `Surface`, `Time`, `Link`, `SearchSelect` |
| `ActivateAccountForm` (`/activar-cuenta`, solo Web), `ForgotPasswordForm`, `ResetPasswordForm` (`/restablecer-contrasena`, solo Web) | Dentro de `AuthPageLayout` (Web) o `AuthLayout` (Mobile): `Input`, `PasswordInput`, `Alert`, `Button` de marca. `ForgotPasswordForm` está en Web y Mobile |
| `RegistrationWizard` (`/eventos/[id]/inscripcion`, Web and Mobile) | `Wizard` of 5 steps («Quiénes», «Datos», «Modalidad», «Condiciones», «Resumen»): `Checkbox` per person (in a `Surface` in Mobile), `Button` «Otra persona (adulta)» with `CompanionForm`, `Alert` «Falta …» with `BasicFields`, `EmergencyFields` and `KitFields`, `Switch` «Guardar estos cambios en los perfiles», `FormField` + `Select` of modality and category, `Checkbox` of the guardian authorization and `LegalConsentField`, the summary with the total; after the order, `Alert` (confirmed or pending payment, «Firma los documentos») and the organizer's Yape. Mobile: «Completar en «Mi perfil»» and «Completar en su ficha» (`Button` `ghost`) open the profile screens |
| `EventOrdersSummary` (above `RegistrationWizard`, Mobile only until the payment step of block D3) | `Panel` «Tus inscripciones en este evento»: per active order a `Surface` with one row per registration (modality, category and status), the order status and total, `Alert` `danger` «El organizador rechazó el pago» with the reason, the organizer's Yape and `Button` «Subir la captura del pago» while it can still be paid |
| `RegistrationForm`, `PaymentInstructionsCard` | Inscripción a un evento (solo Web since Mobile block D2, which replaced them with `RegistrationWizard`): `FormField`, `Select`, `Input`, `ScheduleField`, `Alert`; la tarjeta de pago es `pub-card` (Web) o `Surface` (Mobile) con el Yape, el titular y las instrucciones del organizador |
| `RegistrationView`, `EventRegistrationPanel` (solo Web) | `/eventos/[id]/inscripcion` y el panel de `/eventos/[id]`: `Breadcrumbs`, precio y cupos por modalidad, `Button` «Inscribirme» |
| `LegalConsentField` (Web y Mobile) | Casilla de los términos y la privacidad: `Checkbox` (en Web su texto lleva dos `Link` que se abren en otra pestaña; en Mobile, `Link` debajo hacia el sitio) y `ErrorText`. La usan `AuthForm` (registro), `SocialSignUpForm`, `ActivateAccountForm`, `RegistrationForm` y `AcceptTermsForm` |
| `LegalDocumentView` (`/terminos`, `/privacidad`, solo Web) | `PublicShell`, `Breadcrumbs`, `Alert` de aviso «Borrador sujeto a revisión legal», índice con enlaces y secciones; los datos de la empresa en una lista `dl` con «POR COMPLETAR» marcado (`legal.css`, solo tokens) |
| `ComplaintsBookView`, `ComplaintForm`, `ComplaintReceiptView` (`/libro-de-reclamaciones`, solo Web) | `PublicShell`; formulario en `Panel` (tipo con `Radio`, datos con `Input`, `Select`, `Checkbox`, detalle y pedido con `Textarea`), `Alert` y `Button`; la constancia es un `Panel` con el código y `Time` |
| `AcceptTermsForm` (`/aceptar-terminos`, solo Web) | Dentro de `AuthPageLayout`: `Text`, `LegalConsentField`, `Alert`, `Button` de marca |
| `ComplaintsTable` (`/dashboard/reclamos`, solo Web) | `Panel` con `DataTable` (código, tipo con `Badge`, quién reclama, servicio, constancia con `Badge`) y «Ver» que abre la hoja completa en un `Dialog`. Solo lectura |
| `RegistrationsTable` (`/dashboard/eventos/[id]/inscritos`, solo Web) | Patrón de lista: `Panel` con las cuatro cifras en `metrics`, `FilterBar` (estado y modalidad, «Exportar CSV»), `DataTable` con `Badge` de estado (y «Falta firmar» si el evento pide firmar documentos), «Confirmar pago» y «Cancelar» (confirmación en `Dialog`), `Pagination` |
| `EventMetricsView` (`/dashboard/eventos/[id]`, solo Web) | Resumen de un evento: `Button` «Ver inscritos» y «Descargar inscritos (CSV)»; `Grid` `thirds` con seis `StatCard`; `Grid` `main-aside` con `TrendChart` (inscripciones por día) y `BreakdownList` (modalidades más elegidas); `Panel` con un `ProgressBar` de cupo por modalidad (`warning` desde 80 %, `danger` lleno) y `Text` |
| `OrganizerMetricsPanel` (`/dashboard`, organizador, solo Web) / `OrganizerMetricsCards` (Mobile, en `DashboardHome`) | `Grid` `quarters` con cuatro `StatCard` (ingreso del mes, total, por confirmar, inscritos); en Web, además, `Panel` de próximos eventos con `ProgressBar`, `Panel` de pagos por confirmar con `ListItem` y `Button` «Confirmar», y `Panel` «Reportes» con `MetricsDownloads`; en pagos por confirmar, `Badge` con las capturas que coinciden, las que hay que revisar y las repetidas |
| `PlatformMetricsPanel` (`/dashboard`, super admin, solo Web) | `Grid` `quarters` con cuatro `StatCard` y `Panel` con `DataTable` (ranking de eventos por inscritos) y `MetricsDownloads` en `action`. Sin datos personales |
| `MetricsDownloads` (solo Web) | `Inline` de `Button` `outline` con `leadingIcon="download"` y `href` a los reportes CSV |
| `AlbumsListView` (`/dashboard/fotos`, solo Web) | `Panel` con «Nuevo álbum» (fotógrafo) en `action` y el total en `metrics`; `DataTable` (evento, fecha, fotógrafo para organizador y super admin, fotos listas, estado con `Badge`, ventas, «Abrir» u «Ocultar»/«Mostrar» para quien modera); `EmptyState` por rol |
| `AlbumCreateForm`, `AlbumSettingsForm`, `AlbumFields` (`/dashboard/fotos/nuevo` y el detalle, solo Web) | `Panel` con `SearchSelect` de eventos publicados; `Input` para título y precios en soles, `Switch` «Permitir búsqueda por selfie» (apagado) and, when the event has minors, `Switch` «Búsqueda por selfie solo para adultos» with its hint; `Alert` y `FormFooter` |
| `AlbumDetailView` (`/dashboard/fotos/[id]`, solo Web) | `Panel` con `Badge` de estado, `metrics` (listas, procesando, con error) y «Publicar»/«Despublicar» u «Ocultar»; `Grid` `main-aside` con `AlbumUploader` y `AlbumSettingsForm`; `AlbumPhotoGrid` (con `Badge` «Retirada»). `Alert` si está oculto o el evento ya no se ve. Estado de la búsqueda por selfie con `Badge`, `Caption` y `Alert` si el evento tiene menores (the form offers «Búsqueda por selfie solo para adultos»); with adult-only search on, a `Badge` «Solo adultos» and an `Alert` `info` explaining it |
| `AlbumUploader` (solo Web) | `Dropzone` y `UploadList` con la cola de `usePhotoUploads`: tres subidas a la vez, «Reintentar» y «Limpiar lista» |
| `AlbumPhotoGrid` (solo Web) | Cuadrícula propia (`photos.css`, solo tokens) de miniaturas con `Badge` de estado, `Spinner` mientras procesa, `IconButton` «Borrar» (fotógrafo) con confirmación en `Dialog`; `EmptyState` sin fotos |
| `PhotographerProfileForm` (`/dashboard/perfil-fotografo`, solo Web) | Como `OrganizerProfileForm`: `Panel` de identidad, contacto y datos de cobro privados con `Input` y `Textarea`, `FileUpload` para la foto o logo, `FormFooter` |
| `YapeQrField` (en `OrganizerProfileForm` y `PhotographerProfileForm`, solo Web) | `Panel` «QR de Yape» con `FileUpload` «Imagen de tu QR» (subir, cambiar o quitar; se guarda al elegirlo), la ayuda «En tu Yape: Menú → Mi QR → Descargar.» y `Text` de estado. Cuando el super administrador edita el perfil de un organizador, el `Panel` solo dice con `Text` si cargó su QR |
| `PhotographerPublicProfile` (`/fotografos/[id]`, solo Web) | Como `OrganizerPublicProfile`: banda con `Avatar`, contacto con `Button` y `Link`; álbumes publicados en `Card` con `Image` de portada; `EmptyState` sin álbumes. Sin datos de cobro |
| `EventPhotosView` (`/eventos/[id]/fotos`, solo Web) | `Breadcrumbs`; formulario `GET` con `Input` «Tu número de dorsal» y `Button`; álbumes en `Card` con `Image` de portada y cuántas fotos tienen el dorsal (o «Pronto podrás comprar estas fotos» si el fotógrafo no tiene Yape); `Alert` sin resultados; `EmptyState` sin álbumes |
| `AlbumGallery` y `PhotoCheckoutForm` (`/eventos/[id]/fotos/[albumId]`, solo Web) | Cuadrícula propia (`photos.css`, solo tokens) con `Checkbox` y `VisuallyHidden`, carga por páginas al bajar; `Alert` con el paquete del dorsal; barra fija de selección con `Button`; vista grande en `Dialog`. Si el fotógrafo no tiene Yape, `Alert` «Pronto podrás comprar estas fotos» y sin selección ni compra. El pedido, en `Dialog` con `Input` (nombre, correo), `Checkbox` de los términos y `Alert` |
| `PhotoOrderView` y `DownloadProblemView` (`/pedidos/[id]` y `/pedidos/descarga`, solo Web) | `Breadcrumbs`, `Badge` de estado, `Alert` (pendiente, captura en revisión, rechazado con su motivo, cancelado, listo o vencido); por Yape directo, `YapePaymentStep` con el QR y el número del fotógrafo y `PaymentProofUpload` para la captura; lista de fotos con `Button` «Descargar» (una foto retirada, como `EmptyState`) y el total |
| `BibTagger` (`/dashboard/fotos/[id]/dorsales`, solo Web) | `Panel` con la vista previa, `Badge` de dorsales sugeridos o confirmados, `Input` con `Kbd` «Enter», `Button` «Guardar y seguir», «Sin dorsales» y «Saltar»; `EmptyState` al terminar |
| `SelfieSearchView` (`/eventos/[id]/fotos/[albumId]/selfie`, solo Web) | `Breadcrumbs`; `Panel` con el aviso corto en lista (with one more item in adult-only albums), `Link` al aviso completo, `Checkbox` del consentimiento sin marcar y, solo después, `FileUpload` de la selfie; `Alert` de error o de no disponible; el resultado reutiliza `AlbumGallery` en modo selfie (`Alert` con el paquete y «Buscar con otra selfie») |
| `PhotoRemovalForm` (vista grande de `AlbumGallery`, solo Web) | En `Dialog`: `Input` de correo, `FormField` con `Textarea` del motivo (contador), `Button` y `Alert` de enviado |
| `PhotoRemovalsTable` (`/dashboard/reclamos-fotos`, solo Web) | `Panel` con `metrics`; `DataTable` (miniatura, evento, motivo y correo con `Link`, estado con `Badge` y quién lo atendió) y `Button` «Ocultar foto» o «Descartar»; `Alert` informativo y de resultado |
| `PhotographerMetricsPanel` (Inicio del fotógrafo, solo Web) | `Grid` `quarters` con cuatro `StatCard` (fotos, vistas y búsquedas, pedidos, saldo); `Panel` «Tus álbumes» con `Button` «Ver ganancias» y `DataTable` (álbum con `Link`, estado con `Badge`, fotos, vistas, búsquedas, pedidos, venta bruta, neto); `EmptyState` sin álbumes |
| `EarningsView` (`/dashboard/ganancias` y `/dashboard/liquidaciones/[id]`, solo Web) | `Grid` `quarters` con `StatCard` (saldo, venta bruta, comisión, neto); `Alert` informativo de liquidaciones a mano; tres `Panel` con `DataTable` (por álbum, por mes y liquidaciones; «Registró» solo para el super admin) y `Button` «Descargar movimientos (CSV)» |
| `EventPhotoSalesPanel` (Resumen del evento, solo Web) | `Panel` «Fotos del evento» con `metrics`; `DataTable` (álbum con `Link` y fotógrafo, estado con `Badge`, fotos publicadas, pedidos, ventas) y `Button` «Ocultar»/«Mostrar»; `Alert` de resultado; `EmptyState` sin álbumes |
| `PhotoPlatformPanel` (Inicio del super administrador, solo Web) | `Panel` «Fotos» con `Button` a Liquidaciones y a Reclamos de fotos en `action`; `Grid` `quarters` con ocho `StatCard` |
| `ProviderCostsPanel` (Inicio del super administrador, solo Web) | `Panel` «Servicios que paga Minka» con `Grid` `quarters` de `StatCard`: códigos por WhatsApp del mes (con el tope diario) y su costo estimado, e imágenes de la selfie del mes (con el tope mensual, en `coral` al llegar, and the images still waiting) y su costo estimado en dólares, with a line saying adult-only albums count two images per photo and search; un `Alert` por cada dato que no carga. Solo cifras |
| `PayoutsView` y `PayoutForm` (`/dashboard/liquidaciones`, solo Web) | `Grid` `thirds` con tres `StatCard`; `Panel` con `DataTable` de saldos (`Link` al libro, `Badge` «Cuenta desactivada», `Button` «Registrar liquidación») y otro de las últimas liquidaciones; el formulario en `Dialog` con `Input` (monto, día con `type="date"`, referencia), `Alert` y `Button` |
| `PhotoOrdersTable` (`/dashboard/pedidos-fotos`, solo Web) | `Panel` con `metrics`; `DataTable` (código, álbum, comprador, total, comisión, estado con `Badge`, fecha) y, en pedidos con pago simulado, `Button` «Marcar pagado» o «Cancelar»; `Alert` que dice si hay pagos simulados o que se paga por Yape al fotógrafo |
| `PhotographerOrdersPanel` (`/dashboard/pedidos-fotos` del fotógrafo, solo Web) | `Panel` «Pagos por Yape» con la lista de pedidos (comprador, código, total, `Badge` de estado y una nota) y, en los que esperan, la lectura de la captura (`PaymentProofReview`) para confirmar o rechazar con motivo; `EmptyState` sin pedidos |
| `EventMetricsCards`, `EventMetricsSummary` (solo Mobile, en «Ver programa») | `Grid` `quarters` con seis `StatCard`; mientras carga, `Spinner`; si falla, `Alert` |

## Plantillas (Templates), 3

Genéricas, con zonas por props:

- `DashboardLayout`: `sidebar`, `topbar` y `tabbar`. La barra superior queda fija. El lateral se oculta y aparece `tabbar` en móvil. Incluye el salto al contenido.
- `AuthLayout`: `brand`, `title`, `description`, `media` y el formulario como hijo.
- `FormLayout`: `title`, `description`, `aside`.

Mobile implementa `DashboardLayout` (`topbar`, `header`, `sidebar`, `tabbar`, `wideFrom`) y `AuthLayout` (`brand`, `tagline`, `footnote`) con los mismos nombres.

## Utilidades

- `toCsv(columns, rows)` y `downloadCsv(nombre, csv)` (`ui/csv.ts`): CSV según RFC 4180 (comillas, comas, saltos de línea, espacios en los bordes), líneas CRLF y BOM UTF-8 para Excel. Exporta las filas filtradas con los encabezados visibles.
- `paginate(rows, page, pageSize)` y `pageCountOf(total, pageSize)` (`ui/logic.ts`): paginación en el cliente; una página fuera de rango tras filtrar se ajusta a la última.

## Patrones de distribución

Cómo se arman las pantallas del panel con estos componentes: [patrones.html](patrones.html#dist-shell) (shell, cabecera de página, grilla del dashboard, anatomía de tarjeta, páginas de lista, páginas de formulario y listas dentro de tarjetas).

Campo obligatorio: la etiqueta de `Input`, `SearchSelect` y `Label` muestra el asterisco con CSS (`content: "*" / ""`), así no cambia el nombre accesible del campo. En Mobile, `required` en `Input`, `SearchSelect` y `ScheduleField` agrega « *» con la etiqueta accesible «, obligatorio».

Mobile: `Grid layout` decide por el ancho de la ventana (`useWindowDimensions`), con los mismos cortes que las media queries de web; `pageRange`/`pageSlice` (`molecules/Pagination`) paginan en el cliente.
