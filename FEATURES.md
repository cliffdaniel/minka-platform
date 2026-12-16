# Funcionalidades de Minka

Actualiza este registro cuando agregues o cambies una funcionalidad. Describe quién la usa, en qué superficies está disponible y qué endpoints la respaldan. El contrato de la API vive en Swagger UI (`/api/docs`) y OpenAPI JSON (`/api/docs-json`).

## Sitio público para deportistas (Web)

Sin cuenta, un deportista busca eventos, entra a cada uno y revisa sus distancias, categorías, precios y cupos. Para inscribirse necesita una cuenta: crearla con correo o con una red social (ver «Acceso con redes sociales»). La inscripción en línea existe desde la beta (ver «Inscripción a eventos»), sin pago en línea.

**Home v4** (`/`, aprobado por el dueño el 2026-12-02; especificación en `minka-web/docs/design/home-v4.html` con sus capturas).
- **Estilo:** Minka Design System v1 (`docs/design-system/fuente/`): fondo `canvas` crema, tarjetas `surface`, tinta `ink`, verde `brand` solo en el logo, los botones principales y los enlaces, bordes finos `border`, sombras suaves, radios `sm`, `md`, `lg` y `pill`, y Geist 700 en los titulares. Sin modo oscuro. Los valores están en `docs/design-system/tokens.json` desde el 2026-12-02 (aprobados por el dueño). El home se arma con los componentes del sistema (`PublicHeader`, `SearchBar`, `Chip`, `Button`, `EventCover`, `EventCard`, `PublicFooter`) y una prueba rechaza colores, radios o sombras sueltos en sus estilos.
- **Portadas:** paisajes del Perú en SVG con el componente `EventCover` del sistema: Andes (Running, Ciclismo), mar (Natación, Triatlón) y dunas (Atletismo, Duatlón, Trail), con «Andes rojizos» para Ciclismo, «mar violeta» para Triatlón y «dunas verdes» para Atletismo. Sin personas ni fotos de stock.
- **Fotos:** el componente `Foto` muestra una foto con su crédito visible, o el paisaje si no hay foto. El héroe usa la foto del héroe y cada evento solo fotos de su propio organizador (por nombre); sin fotos, el paisaje. En producción `Foto` solo acepta archivos de `public/fotos/` registrados con permiso en la primera tabla de `minka-web/docs/producto/fotos.md`. Las fotos de prueba van en `public/fotos-dev/` con su lista `fotos.json`: esa carpeta está fuera de Git y de la imagen de Docker, y el home la lee solo fuera de producción. `npm run build` corre `scripts/check-fotos.mjs` y falla si hay una foto sin registro o si el código nombra `fotos-dev/`. Hoy hay 9 fotos de prueba de Andes Race, Lima 42K, Peru Trail Series y Media Maratón de Lima (permiso de los organizadores, registradas en la tabla de desarrollo); ninguna está publicada.
- **Datos:** todas las cifras salen de los eventos reales; lo que no existe en los datos no se muestra (no hay filtro «Solo gratis» porque los eventos no tienen precio).

- **`/`, el home:**
  - barra flotante con Eventos, Disciplinas, Organizadores, Entrar y Crear cuenta (con sesión, «Ir a mi panel»);
  - héroe con el paisaje de los Andes al atardecer y una ruta punteada, la cifra de eventos y ciudades, el titular «Todo el deporte del Perú, en un solo lugar.», el buscador con autocompletado (GET a `/eventos?q=`) y la tarjeta del próximo evento («Próximo · En N días», ciudad, fecha y distancias);
  - chips de disciplina y filtros de ciudad y fecha (próximos 7 días, 30 días o 3 meses). Viven en la dirección (`/?disciplina=…&ciudad=…&fecha=…`), funcionan sin JavaScript y filtran «Lo más destacado» y «Descubre más eventos»;
  - «Lo más destacado»: el evento más próximo en grande y dos más; con 14 eventos o más, las flechas pasan a una segunda página;
  - «Descubre más eventos»: hasta ocho tarjetas con portada, fecha, disciplina, distancias y organizador (cuatro en el teléfono), y el enlace a `/eventos`;
  - «Elige tu disciplina», de la que tiene más eventos a la que tiene menos, con su cifra;
  - las ciudades con eventos, que filtran el home;
  - los bloques «Para organizadores» (botón para escribir al equipo si hay `MINKA_CONTACT_EMAIL`) y «Para deportistas» (crear cuenta), y el pie con los créditos de las fotos.
  - En el teléfono (390 px), los chips y los destacados se desplazan en horizontal.

  Si la API no responde, el home se muestra sin eventos ni cifras.
- **Otras páginas públicas:** `/eventos`, `/eventos/[id]`, `/organizadores/[id]` y `/creditos` usan el Design System v1 (fase 2): `PublicShell` con `PublicHeader` y `PublicFooter`, tarjetas `EventCard`, fotos del organizador o paisaje con `Foto`. Mantienen la transición suave entre páginas (View Transitions). El acceso (`/login`, `/login?registro=1` y `/login/completar`) usa el Design System v1 desde la fase 3: el mismo `PublicHeader` del sitio, formulario en tarjeta blanca con el botón de marca y un panel con la foto autorizada del héroe (o el paisaje, sin foto) y tres beneficios.
- **Fotos del home:** fuera de producción, las tarjetas de «Elige tu disciplina» usan la foto de uno de los eventos de esa disciplina y los bloques «Para organizadores» y «Para deportistas» la que indique `fotos-dev/fotos.json` (`blocks`). Sin foto, el paisaje de siempre. Ambos llevan un velo crema para que el texto se lea.
- **Header fijo:** el `PublicHeader` queda pegado arriba al bajar en todas las páginas públicas y en el acceso (pedido del dueño, 2026-12-02); al despegarse toma fondo crema y sombra suave. Las anclas (`#disciplinas`, `#organizadores`) dejan espacio para él.
- **Selectores propios:** el átomo `Select` abre una lista del Design System, no la del sistema (pedido del dueño, 2026-12-02). Se maneja con ratón o teclado (↑ ↓ Inicio Fin, Enter o Espacio, Escape, una letra para saltar) y lleva por debajo un `<select>` oculto, así que los formularios GET (filtros de ciudad y fecha) y el `onChange` siguen igual.
- **`/eventos`:**
  - Muestra los eventos que vienen (`GET /api/events/upcoming`) en una cuadrícula de `EventCard`, ordenados por fecha, 12 por página (`?pagina=`, con enlaces que funcionan sin JavaScript).
  - Buscador compacto (`SearchBar`) con `?q=`, que mira el título, la ciudad, el lugar, el organizador y la disciplina sin distinguir tildes ni mayúsculas (regla compartida `matchesQuery`).
  - Autocompletado (aquí y en el home, pedido del dueño 2026-12-02): mientras se escribe sugiere ciudades, deportes, organizadores y eventos publicados, con lo escrito resaltado. Una ciudad aplica el filtro de ciudad (`?ciudad=`); un deporte, un organizador o un evento lleva a su página. Patrón combobox de ARIA, con ↑ ↓, Enter y Escape.
  - Chips de disciplina con su cifra (solo las que tienen eventos) y filtros de ciudad y fecha (próximos 7 días, 30 días o 3 meses), los mismos del home (`EventFilters`, `event-filters.ts`). Cambiar un filtro vuelve a la primera página y conserva el texto buscado.
  - Sigue aceptando `?region=` (las 25 regiones del Perú, por la ciudad del evento), aunque hoy ninguna pantalla lo enlaza.
  - Si la API falla, avisa con un mensaje en vez de dar un error. Sin sesión, cierra con la invitación a crear cuenta (`CoverBlock`).
- **`/eventos/[id]`:** el evento publicado (`GET /api/events/:id`).
  - Cabecera con la disciplina, la ciudad y las distancias, el título, la descripción y una tarjeta con la fecha corta, «En N días» o «Este evento ya terminó».
  - Portada ancha: la foto registrada del organizador o el paisaje de la disciplina.
  - «Modalidades» (una tarjeta por distancia con su salida y cuántas categorías tiene), «Programa» (solo los horarios de salida y cierre cargados en cada modalidad, en orden), «Categorías» (por modalidad, separadas por nivel y por edad) y «Recorrido y lugar» (salida, llegada, fin y el recorrido de Garmin de cada modalidad que lo tenga).
  - El panel de inscripción muestra cada modalidad con su precio («Gratis», «S/ 80.00» o «Consultar con el organizador»), sus cupos («Quedan 12 cupos», «Último cupo», «Sin cupos») y «Inscribirme» en las abiertas (ver «Inscripción a eventos»). Con sesión dice en qué modalidades ya está inscrita la persona y, si hay un pago pendiente, «Ver cómo pagar». Si el evento terminó, lo dice. En el teléfono va antes del programa.
  - Cada tarjeta de modalidad suma su precio y su cupo.
  - Para compartir: título, descripción (fecha en hora de Perú, ciudad, disciplina y el precio más bajo), enlace canónico e imagen de Open Graph de 1200 × 630 (`opengraph-image.tsx`), como la página del organizador.
  - Muestra quién organiza y hasta tres eventos más de la misma disciplina.
  - Un ID inválido o un evento no publicado da 404.
- **`/organizadores/[id]`:** perfil del organizador en una banda suave (logo, nombre, ciudad, cuántos eventos próximos tiene, razón social y RUC, descripción, WhatsApp, correo, web y redes) y sus próximos eventos en `EventCard`.
- **`/creditos`:** las fotos publicadas, desde el registro (`photo-registry.ts`), con su crédito «Foto: autor · evento, año». Hoy dice que todavía no hay fotos.

La portada solo anuncia funciones que existen. No nombra una ciudad ni integraciones en su texto propio (los eventos y las ciudades con eventos sí). Tiene título, descripción, enlace canónico e imagen de Open Graph de 1200 × 630, todo con `MINKA_SITE_URL`.

El botón «Escríbenos para publicar tus eventos» aparece solo si se define `MINKA_CONTACT_EMAIL`. Sin esa variable, la portada dice «Pide tu cuenta de organizador al equipo de Minka». Las variables se leen al arrancar el contenedor, por eso la página se arma en cada pedido.

## Inscripción a eventos (Web, Mobile y Backend)

Sin pasarela ni cobro automático: con precio, se paga al organizador y él confirma.

**Precio, cupo y fecha límite por modalidad.** En «Nuevo evento» y «Editar evento» (Web y Mobile) cada modalidad suma, todo opcional: **precio en soles** (hasta dos decimales; `0` es gratis), **cupo máximo** y **fecha y hora límite de inscripción** (hora de Perú, antes del inicio de la modalidad). Sin precio, la modalidad no recibe inscripciones y se muestra «Consultar con el organizador»: así quedan los eventos que ya existían hasta que se editen. Viven dentro de `events.modalities` (jsonb), sin cambio de columnas. Reglas y mensajes en `@minka/rules` (`registrations.ts`).

- **Las modalidades conservan su ID al editar** (el formulario lo envía): sus inscripciones siguen apuntando a ellas. No se puede quitar una modalidad con inscritos ni bajar su cupo por debajo de ellos (400 con el motivo, que web y mobile muestran). La edición bloquea la fila del evento y cuenta los inscritos en la misma transacción, así que una inscripción simultánea no se cuela. Duplicar no copia IDs ni la fecha límite.

**Inscribirse** (`/eventos/{id}` → «Inscribirme» → `/eventos/{id}/inscripcion?modalidad=…`). Desde el 2026-12-16 la web usa la inscripción familiar con el perfil del deportista (ver «Perfil del deportista, personas a cargo e inscripción familiar»); lo que sigue describe el formulario corto, que sigue en Mobile y en la API:
1. Sin sesión, lleva a `/login?volver=…`; al entrar o crear la cuenta, con correo o con una red social (el destino viaja en la cookie HttpOnly del intento), vuelve al formulario. `volver` acepta solo rutas del sitio: sin caracteres de control ni espacios y sin salir del origen. Las cuentas que no son de deportista no ven «Inscribirme».
   Si el servidor rechaza los datos, el formulario conserva lo escrito y marca cada campo.
2. Formulario corto: modalidad (solo las abiertas, con su precio), nombre y apellidos (tomado de la cuenta), tipo y número de documento (DNI de 8 dígitos; carné de extranjería de 8 a 12; pasaporte de 6 a 12), celular (peruano o internacional con +), fecha de nacimiento y contacto de emergencia (nombre y celular), y la casilla obligatoria de los términos y la privacidad (ver «Textos legales»). No usa ni cambia el perfil del deportista.
3. Confirmación en la misma pantalla. **Gratis:** queda `confirmada`. **Con precio:** queda `pendiente` y muestra cuánto pagar y los datos de cobro del organizador (Yape, titular, instrucciones); sin datos de cobro, pide escribirle. La página de inscripción también muestra las inscripciones propias y cómo pagar las pendientes.

Reglas (las aplica la API): solo cuentas de deportista; evento publicado de un organizador activo; la modalidad debe tener precio; cierra en la fecha límite o, sin ella, al inicio de la modalidad; una persona no se inscribe dos veces en la misma modalidad (salvo que la anterior se haya cancelado); no se pasa del cupo, **tampoco con inscripciones simultáneas**: la fila del evento se bloquea al inscribir y un índice único parcial frena el doble envío (la prueba e2e manda 8 inscripciones a la vez a un cupo de 3 y entran exactamente 3). El monto se guarda al inscribirse: si el organizador cambia el precio después, la inscripción conserva el suyo. Si un evento se despublica o se cancela, sus inscripciones no se tocan.

**Panel del organizador** (`/dashboard/eventos/{id}/inscritos`, desde «Más acciones» → «Ver inscritos» en la lista de eventos, en cualquier etapa): arriba, **inscritos** (pendientes y confirmadas), **confirmados**, **pendientes** e **ingreso confirmado** (suma en soles de las confirmadas). Debajo, la lista con participante y documento, modalidad, celular, estado, monto y fecha; buscador por nombre o documento (sin tildes); filtros de estado y modalidad; **«Confirmar pago»** en las pendientes (un clic) y **«Cancelar»** en las activas (pide confirmación, libera el cupo y no se deshace); paginación y **«Exportar CSV»** con todos los datos (UTF-8 con BOM para que Excel lea las tildes). Como los participantes escriben sus datos, todo texto que Excel tomaría como fórmula (empieza con `=`, `+`, `-`, `@`, tabulador o retorno) se exporta con un apóstrofo delante; vale para todos los CSV de la web. Solo su organizador y el super administrador, que ve las de cualquier evento; otro organizador recibe 404 en la página y 403 en la API. Las cifras completas están en «Métricas y reportes».

**Mobile:** el deportista abre un evento en «Próximos eventos», ve precio y cupo de cada modalidad y toca «Inscribirme»: la pantalla de inscripción tiene los mismos pasos, reglas y mensajes que web (incluida la confirmación con cómo pagar). El panel de inscritos del organizador es solo de Web. No se revisó en emulador.

**Base:** tabla `registrations` (migración `CreateRegistrations1795574000000`, solo crea la tabla; comprobada contra una copia de la base local sin diferencias con la sincronización).

## Perfil del deportista, personas a cargo e inscripción familiar (Web y Backend, demo del deportista)

Alcance aprobado en [docs/demo-deportista/](docs/demo-deportista/INSTRUCCIONES.md). Reglas, textos y versiones en `@minka/rules` (`athletes.ts` y `registration-orders.ts`). Mobile no cambia (solo sigue compilando).

**Perfil de deportista** (`/dashboard/perfil`, tabla `athlete_profiles`; se crea solo al primer uso con el nombre de la cuenta): datos básicos y documento, fecha de nacimiento, sexo, celular, región y distrito; deportes con su nivel, club y marcas personales; tallas del kit; contacto de emergencia; pasaporte público (apagado por defecto). Cada sección se guarda por separado y un indicador muestra el porcentaje completo y lo que falta para inscribirse. La cuenta propia exige 18 años o más.

- **Bienvenida en 3 pasos** (`/dashboard/bienvenida`): al crear la cuenta (con correo o red social) la web lleva al asistente «Tú», «Tus deportes» y «Tu contacto de emergencia», con errores en vivo. «Completar después» la cierra sin pedir nada; «También inscribo a mis hijos» termina en «Agregar persona a mi cargo». Vuelve a donde iba (por ejemplo, la inscripción).
- **Salud, opcional y aparte:** grupo sanguíneo, alergias, condiciones, medicación y seguro, solo con la casilla de consentimiento (`HEALTH_CONSENT_VERSION`, guardado con versión y fecha). «Retirar autorización» borra los datos. Nunca salen en listas, CSV ni correos.

**Personas a mi cargo** (menores de 18 años, sin cuenta): «Agregar persona a mi cargo» (`/dashboard/perfil/menores/nuevo`) pide sus datos (fecha de nacimiento obligatoria), contacto de emergencia, talla, la relación y la declaración del apoderado (`GUARDIAN_CONSENT_VERSION`). Si el documento ya está a cargo de otra persona, la API responde 409 y pide que ese apoderado invite. Su ficha (`/dashboard/perfil/menores/{id}`) tiene datos, salud y apoderados: el principal invita a otro por correo (enlace de 7 días a `/apoderados/invitacion?token=…`, que muestra solo el nombre del menor y quién invita, y se acepta con la cuenta del correo invitado y la declaración) y puede quitar a los demás. Al cumplir 18 años, la ficha avisa al apoderado. Un menor nunca es público ni recibe correos.

**Inscripción familiar** (`/eventos/{id}/inscripcion`, reemplaza el formulario anterior): asistente en 5 pasos. 1) **Quiénes:** «Yo» y las personas a mi cargo, con su edad el día del evento (las ya inscritas no se ofrecen). 2) **Datos:** prellenados de cada perfil; lo que falta se pide ahí y «Guardar estos cambios en los perfiles» los guarda. 3) **Modalidad:** por participante, solo las que admiten su edad y sexo el día del evento, con el motivo de las demás; la categoría se elige si hay varias. 4) **Condiciones:** política de devoluciones del evento, autorización del apoderado por cada menor (texto del organizador o el de Minka, `PARTICIPATION_AUTHORIZATION_VERSION`) y los términos. 5) **Resumen** con el total. Todo entra en **una orden** (`registration_orders`): gratis queda confirmada; con precio queda «Pendiente de pago» y muestra el Yape del organizador.

- **Edades por modalidad:** el organizador fija «Edad mínima» y «Edad máxima» en cada modalidad (al crear o editar el evento). Una modalidad con edad mínima menor de 18 cuenta como «con menores» (apaga la búsqueda por selfie). Las categorías con edades en el nombre («6 a 9 años», «Máster 40+») también filtran.
- **Cupos:** la orden bloquea el evento y cuenta los cupos de todas las modalidades a la vez; un participante no se inscribe dos veces en la misma modalidad (409).
- **Pago por Yape con captura:** en «Mis inscripciones» el deportista sube la captura (JPEG, PNG o WebP de hasta 5 MB, almacenamiento privado; número de operación opcional) y la orden pasa a «Pago en revisión». El organizador, en «Inscritos» → «Órdenes y pagos por Yape» (capturas por revisar primero), ve la captura y **confirma** (todas las inscripciones de la orden quedan confirmadas, con su código de kit) o **rechaza con un motivo** (el deportista lo ve y sube otra). Cada paso envía un correo por `MailSender`. En la tabla de inscritos, las inscripciones de una orden ya no tienen «Confirmar pago» propio: se confirman con la orden (la API responde 409).

**Mis inscripciones** (`/dashboard/inscripciones`): órdenes próximas y pasadas con su estado, participantes, modalidad y monto, cómo pagar y la subida de la captura, el motivo de un rechazo, el **QR para recoger el kit** de cada inscripción confirmada (lleva un código opaco, sin datos personales) y **«Agregar al calendario»** (`.ics` sin datos personales).

**Cancelar la inscripción** (reglas en `@minka/rules`, `cancellations.ts`):

- **El organizador decide** en el formulario del evento (crear, editar o duplicar), sección «Cancelación y devoluciones»: si el deportista puede cancelar desde «Mis inscripciones», el plazo (fecha y hora en hora de Perú, opcional; sin plazo, hasta que empieza el evento; debe ser antes del inicio), la política de devoluciones (hasta 1500 caracteres) y su propia autorización del apoderado (hasta 3000; vacía usa la de Minka). Al editar sin esos campos (Mobile) se conservan, salvo un plazo que quede después de la fecha nueva, que se quita. Duplicar copia la política pero no el plazo.
- **El deportista cancela** desde «Mis inscripciones» («Cancelar inscripción», con confirmación que muestra la política de devoluciones o, sin ella, que coordine con el organizador). La tarjeta del evento dice hasta cuándo puede cancelar. Solo quien inscribió, mientras el evento lo permite y no venció el plazo (cuenta el inicio del evento), antes de recoger el kit y sin un pago en revisión. La inscripción queda «Cancelada», libera el cupo y su dorsal. Las devoluciones se hacen fuera de Minka.
- **Órdenes:** si la inscripción es de una orden pendiente o rechazada, el total baja a lo que queda activo y, sin nadie activo, la orden se cancela. Una orden en revisión o confirmada conserva su total. Vale también cuando cancela el organizador.

**Recordatorios y avisos** (trabajo programado `ReminderWorker` en la API, como la cola de fotos; tabla `notifications`):

- **Recordatorios de evento:** 7 días y 1 día antes del inicio, a la cuenta que pagó cada orden confirmada de un evento publicado. Sale un correo con la fecha, el lugar y una línea por participante confirmado (nombre, modalidad y categoría, dorsal y talla si los tiene) y el mismo aviso en la campana («Corre en Familia Lima es en 5 días», «… es mañana»). Cada recordatorio sale una sola vez por orden (índice único por cuenta y clave del aviso), aunque haya varias instancias; si la orden se confirma con menos de una semana, sale el de 7 días con los días que faltan. El trabajo corre al arrancar la API y cada `MINKA_REMINDER_WORKER_INTERVAL_MS` (10 minutos; 10 segundos en `npm run demo`; `0` lo apaga; apagado en las pruebas).
- **Campana del panel** (`NotificationBell`, en la barra superior de todos los roles): los 20 avisos más recientes con el número sin leer. Además de los recordatorios, avisa cuando el organizador confirma o rechaza un pago. Abrir un aviso lo marca como leído y lleva a «Mis inscripciones»; «Marcar todo como leído» limpia el contador. Sin avisos, explica qué aparecerá ahí.

**Entrega de kits y dorsales** (`/dashboard/eventos/{id}/kits`, enlace «Kits y dorsales» en Inscritos; solo el organizador del evento o un super administrador; reglas en `@minka/rules`, `kits.ts`):

- **Buscar el kit:** la cámara del celular abre el QR de «Mis inscripciones», que lleva a esta página con `?codigo=` (sin sesión, pasa por el login y vuelve). También se escribe o pega el código, que «Mis inscripciones» muestra bajo el QR por si la cámara falla. La tarjeta muestra solo nombre, modalidad, categoría, talla, dorsal y estado; si es menor, avisa que se entrega a su apoderado.
- **Marcar «kit entregado»:** solo inscripciones confirmadas y una vez (409 la segunda). Guarda quién lo entregó (la cuenta), a quién («Entregado a», vacío = la persona inscrita) y cuándo. «Mis inscripciones» muestra «Kit entregado» y deja de mostrar el QR.
- **Dorsales:** en bloque, «Numerar dorsales» da números seguidos desde «Desde el número» (1 por defecto) a las inscripciones activas sin dorsal de una modalidad, por orden de inscripción y saltando los números ya usados en el evento; o uno por uno con «Poner/Cambiar dorsal» (vacío lo quita). Un dorsal no se repite entre las inscripciones activas del evento (índice único `registrations_event_bib_unique`, 409); una inscripción cancelada lo libera. El dorsal se ve en «Mis inscripciones» y, en un evento ya pasado, **«Buscar mis fotos»** abre la galería del evento filtrada por ese dorsal.
- La lista muestra «Kits entregados X de Y» (confirmadas), cuántas tienen dorsal y se filtra por nombre o dorsal. Sin documento, celular, correo ni salud.

**Resultados** (fase 6; tabla `event_results`; reglas en `@minka/rules`, `results.ts`):

- **Oficiales:** el organizador del evento (o un super administrador) entra a «Resultados» desde Inscritos (`/dashboard/eventos/{id}/resultados`), elige la modalidad y sube un CSV (hasta 1 MB y 5 000 filas, separado por `,` o `;`) con las columnas `dorsal`, `documento`, `nombre`, `tiempo` (`h:mm:ss` hasta 99 horas, o `mm:ss`), `posicion`, `posicion_categoria` y `categoria`; cada fila necesita dorsal o documento y un tiempo válido. Las filas con problemas se informan con su número de línea y no se cargan. Cada fila se vincula a una inscripción confirmada de esa modalidad por dorsal o, si no, por documento; lo que no se vincula queda en «Por vincular» para elegir la inscripción a mano (la API también desvincula; el panel todavía no). El archivo puede venir en UTF-8 o en Windows-1252, como lo guarda Excel. Volver a subir el CSV de una modalidad reemplaza sus oficiales.
- **Autodeclarados (no oficiales):** cuando el evento ya empezó y la modalidad no tiene oficiales, quien hizo la inscripción (el deportista, o el apoderado por su menor) registra o cambia el tiempo desde «Mis inscripciones» con el enlace público de la actividad en Strava o Garmin Connect (solo `https`; el archivo GPX/FIT queda pendiente). Siempre lleva la marca «No oficial». El organizador puede ocultar uno evidentemente falso; quien lo registró lo ve como «oculto por el organizador».
- **Resultados tardíos:** si después llegan los oficiales, el autodeclarado no se borra: «Mis inscripciones» muestra el oficial («Tiempo oficial 1:45:10 · puesto 3 · 3.º en General») y debajo el tiempo registrado, y ya no deja registrar otro. Si la modalidad tiene oficiales pero la persona no quedó vinculada, en lugar de «Registrar mi tiempo» se le pide escribir al organizador.
- **Página pública** (`/eventos/{id}/resultados`, enlace «Ver resultados» en la página del evento y en «Mis inscripciones» de un evento pasado): por modalidad, la tabla oficial (puesto, nombre, dorsal, categoría y tiempo) y aparte la **clasificación comunitaria** de los autodeclarados visibles, con la advertencia de que el puesto es solo entre quienes aportaron su tiempo y no es una posición oficial. Solo los adultos vinculados a su inscripción aparecen con nombre completo; los menores y quien no está en Minka aparecen con iniciales («R. C. M.»), sin enlace a perfil y, si es menor, sin el enlace a su actividad. Nunca muestra documento ni edad.

**Pasaporte deportivo** (fase 7; reglas en `@minka/rules`, `passport.ts`):

- **Mi pasaporte** (`/dashboard/pasaporte`, «Pasaporte» en el menú del deportista): resumen (nombre, club, disciplinas), **logros** calculados (primer evento, tres disciplinas, cinco eventos con su avance, primera media maratón, primera maratón y mejor marca personal: un tiempo que baja el mejor anterior en la misma disciplina y distancia, de otro evento o de una marca declarada antes), **mejores tiempos** en Minka por distancia (prima el oficial; el autodeclarado dice «No oficial»; la distancia se lee del nombre de la modalidad: «21K», «1500 m», «Media maratón»), las marcas declaradas en el perfil, el **historial** de eventos pasados con dorsal, resultado y su fuente, los próximos eventos y las **fotos compradas**: las de pedidos pagados con el correo de la cuenta donde aparece el dorsal de la persona en ese evento (la miniatura lleva a la galería; la descarga sigue en el correo del pedido). Enlaza al pasaporte de cada persona a cargo.
- **Pasaporte de un menor** (`/dashboard/pasaporte/{id}`): lo mismo, solo para sus apoderados vigentes (otra cuenta recibe 404). Nunca es público y sus fotos las ve solo quien las compró.
- **Pasaporte público** (`/deportistas/{slug}`), solo de adultos y apagado por defecto (se enciende en «Mi perfil»): nombre, disciplinas, club, historial (sin dorsal y sin tiempos ocultos), mejores tiempos, marcas y logros. Nunca documento, edad, celular, salud, ubicación precisa, personas a cargo ni fotos. Fuera de los buscadores (`noindex`): se comparte con el enlace.

**Vista de emergencia** (`/dashboard/eventos/{id}/inscritos/{registrationId}/emergencia`): solo el organizador del evento o un super administrador; contacto de emergencia y, si hay consentimiento, la salud. Cada consulta queda registrada (`health_access_logs`).

**Descubrir y guardar:** en `/eventos`, un deportista con sesión ve «Para ti»: «Cerca de mí · {región de su perfil}» (sin GPS) y, si tiene menores a cargo, «Para mis hijos» (eventos con alguna modalidad que admite menores). Los eventos se ordenan por fecha. La estrella de cada tarjeta guarda el evento; «Guardados» (`/dashboard/guardados`) los lista.

**Base:** migración `CreateAthleteProfiles1795583000000` (tablas `athlete_profiles`, `athlete_guardians`, `guardian_invitations`, `health_access_logs`, `registration_orders` y `saved_events`; columnas nuevas en `registrations` (`participantProfileId`, `orderId`, `category`, `minor`, `sex`, `shirtSize`, autorización del apoderado, dorsal y kit) y en `events` (cancelación, devoluciones y texto de autorización del organizador)). Sin cambios destructivos: la columna `userId` de las inscripciones sigue siendo quién inscribió (`registeredByUserId` en la API) y la migración crea el perfil de cada inscrito existente.
Migración `AddRegistrationBibUnique1795584000000`: índice único parcial `(eventId, bib)` entre las inscripciones activas (una cancelada libera su dorsal); pasa los dorsales guardados antes a la forma normalizada (`08` → `8`) y, si quedaran repetidos en un evento, se detiene sin cambiar nada.
Migración `CreateEventResults1795586000000`: tabla `event_results` (resultado oficial o autodeclarado, con la inscripción vinculada si la hay, que queda en `NULL` si se borra) e índice único parcial `(registrationId, source)`: un oficial y un autodeclarado como máximo por inscripción.

**Demo:** `npm run demo` levanta todo con datos ficticios y `tests/demo-deportista.spec.ts` recorre el guion a 390×844 (ver [GUION_DEMO.md](docs/demo-deportista/GUION_DEMO.md)).

## Métricas y reportes (Web, Mobile y Backend)

Solo con lo que ya existe (eventos, modalidades e inscripciones): **sin seguimiento de visitas, sin analítica de terceros y sin cookies nuevas**. Las cifras las calcula la API con consultas agregadas en SQL (`GROUP BY` por estado, modalidad, día y mes; nunca carga la lista de inscritos para contar) en el caso de uso `OrganizerMetrics` (módulo `metrics`). Las reglas de estados y dinero vienen de `@minka/rules` (`metrics.ts`): «inscritos» son las pendientes y las confirmadas (una cancelada libera su cupo), los soles se suman en céntimos y los días y meses son de hora de Perú.

- **Resumen del evento** (`/dashboard/eventos/{id}`, desde «Más acciones» → «Ver resumen» en la lista y desde «Ver resumen» en Inscritos): tarjetas de **inscritos, confirmados, pendientes, cancelados, ingreso confirmado e ingreso pendiente** (en soles); **cupos por modalidad** con una barra (amarilla desde 80 %, roja llena) o «sin cupo máximo»; **inscripciones por día** desde que se creó el evento hasta hoy o hasta su inicio, contando también las que luego se cancelaron (la plataforma no guarda la fecha de publicación: se toma la de creación; como máximo un año); y **modalidades más elegidas** con su parte de los inscritos. Botones «Ver inscritos» y «Descargar inscritos (CSV)».
- **Inicio del organizador** (`/dashboard`): ingreso confirmado del mes (según la fecha en que se confirmó el pago; las gratuitas, la de inscripción) y del total, lo pendiente de confirmar, inscritos, sus próximos 5 eventos (borradores y publicados) con inscritos y cupo, y los eventos con pagos por confirmar con el botón «Confirmar» que abre sus inscritos.
- **Super administrador** (`/dashboard`): organizadores con cuenta activa (no desactivada; la tarjeta «Organizadores activos» que ya existía cuenta los que tienen eventos en el periodo), eventos publicados, inscripciones e ingresos confirmados de toda la plataforma, y los 10 eventos con más inscritos. Solo lectura y solo cifras: ningún nombre, documento ni celular.
- **Reportes CSV** (UTF-8 con BOM para Excel, tildes en el nombre del archivo y protección contra fórmulas como el de inscritos): **inscritos del evento** (todas las inscripciones, cualquier estado; `/dashboard/eventos/{id}/inscritos/csv`), **ingresos por evento** (las seis cifras de cada evento; `/dashboard/reportes/ingresos-por-evento`) e **ingresos por mes** (confirmadas e ingreso confirmado por mes de confirmación; `/dashboard/reportes/ingresos-por-mes`). Los arma el servidor de la web con la sesión: sin sesión lleva al login y si la API lo niega responde 404 sin decir por qué. Un organizador descarga solo lo suyo; el super administrador, todo.
- **Privacidad:** un organizador solo ve cifras e inscritos de sus propios eventos (403 en la API para los de otro). Las cifras del super administrador no traen datos personales. Lo cubren las pruebas de permisos (`test/metrics.e2e-spec.ts`: otro organizador, deportista, sin sesión y super admin, y que ningún nombre de inscrito aparezca en las cifras).
- **Gráfico:** `TrendChart`, nuevo en el catálogo web (columnas compactas para una serie larga, con «Ver como tabla» y un resumen accesible).
- **Mobile:** las seis tarjetas del evento aparecen en «Ver programa» de cada evento propio (organizador o super admin) y el inicio del organizador suma las cuatro tarjetas de ingresos e inscritos. Los gráficos, las listas y los reportes son solo de Web. **No se revisó en emulador.**
- **Base:** migración `AddMetricsIndexes1795577000000` (índices `registrations ("eventId", status)` y `events ("organizerId")`; solo agrega). Sin diferencias con las entidades.

## Textos legales y Libro de Reclamaciones (Web, Mobile y Backend)

Hacen falta antes de pedir datos personales. **Son borradores sin revisión legal**: cada página lo dice arriba («Borrador sujeto a revisión legal») y lo que falta o no está decidido aparece como «POR COMPLETAR». Lo que debe revisar un abogado y lo que Minka debe tramitar está en [docs/legal/](docs/legal/README.md).

- **Páginas públicas:** `/terminos` (términos y condiciones) y `/privacidad` (política de privacidad y tratamiento de datos), enlazadas desde el pie del sitio (columna «Legal»), el registro, la activación del organizador, el registro con red social y el formulario de inscripción. Describen lo que el código hace hoy: qué datos se piden (cuenta, inscripción con documento, celular, fecha de nacimiento y contacto de emergencia, datos del organizador, reclamos), para qué, quién los ve (el organizador del evento al que te inscribes y el super administrador), cuánto se guardan (hoy, mientras exista la cuenta: no hay borrado automático) y cómo pedir acceso, rectificación, cancelación y oposición (por correo, atendido a mano). Aclaran que Minka conecta a deportistas con organizadores, que el organizador responde por su evento y que Minka no cobra. Fotos de deportistas y reconocimiento facial: «pendiente de una futura función». Contenido en `minka-web/src/presentation/components/Legal/legal-content.tsx`.
- **Sin `/cookies`:** la web solo usa cookies necesarias (la de sesión `minka_session` y las de corta vida del acceso con redes sociales) y ningún almacenamiento local ni analítica. La política de privacidad las lista en su sección «Cookies».
- **Datos de la empresa:** razón social, RUC, domicilio y correo de privacidad salen de `MINKA_COMPANY_LEGAL_NAME`, `MINKA_COMPANY_RUC`, `MINKA_COMPANY_ADDRESS` y `MINKA_PRIVACY_EMAIL` (backend y web; nunca del código). La web los lee en cada pedido, así que se configuran sin volver a construir la imagen. Si faltan, las páginas y la constancia del reclamo dicen «POR COMPLETAR» y `next build` en producción lo avisa.
- **Consentimiento:** una casilla obligatoria y sin marcar en el registro con correo, el registro con red social que pide el correo, la activación del organizador y cada inscripción (Web y Mobile). Envía la versión vigente de los textos (`LEGAL_VERSION` de `@minka/rules`, hoy `2026-12-06`); la API la exige (400 si falta o es otra) y guarda cuándo y qué versión aceptó cada cuenta: tabla `legal_acceptances` (historial: versión, contexto `sign_up`, `social_sign_up`, `invitation`, `renewal` o `registration`, inscripción y fecha) y la última versión en `users.legalVersion`. En el registro y la inscripción se guarda en la misma transacción.
- **Aceptar antes del panel:** una cuenta que no aceptó la versión vigente (creada con Google o Apple sin formulario, anterior a esta función o con una versión vieja) pasa por `/aceptar-terminos` antes de entrar al panel de la web; si no acepta, puede cerrar sesión desde ahí. El super administrador no. Mobile no tiene ese paso: sus cuentas nuevas aceptan al registrarse y cada inscripción pide la casilla.
- **Libro de Reclamaciones** (`/libro-de-reclamaciones`): muestra los datos del proveedor y la hoja virtual (reclamo o queja; nombre, documento, domicilio, celular, correo; menor de edad con su padre, madre o apoderado; servicio o evento, monto opcional, detalle y pedido), con las reglas de `@minka/rules` (`checkComplaint`). Al enviarla se guarda con un correlativo (`LR-2026-000001`, año en hora de Perú), se envía la constancia al correo de quien reclama con una copia de todo y se muestra el código en pantalla. Si el correo falla, la hoja queda guardada y la pantalla lo dice. Límite: 10 hojas por hora por IP de cliente. El super administrador la ve en **Reclamos** (`/dashboard/reclamos`, solo lectura, con la hoja completa en un diálogo).
- **Base:** migración `CreateLegalTables1795575000000` (columnas `users.legalVersion` y `legalAcceptedAt`, tablas `legal_acceptances` y `complaints`; solo agrega). Comprobada sobre una copia de la base local sin diferencias nuevas con la sincronización.

## Despliegue seguro (plataforma, Backend y Web)

Todo lo necesario para desplegar, sin hosting elegido: [docs/despliegue.md](docs/despliegue.md) (variables, pasos, respaldos, correo y pendientes del dueño).

- **Esquema por migraciones:** `DB_SYNC` es `false` por defecto. La API corre las migraciones pendientes al arrancar, en una transacción y con un candado de PostgreSQL para varias instancias (`DB_MIGRATIONS_RUN=false` las deja para `node dist/scripts/migrate.js`). `npm run db:check` revisa sin cambiar nada. Las migraciones crean una base vacía completa (`CreateBaseSchema1795559000000`), adoptan una base creada antes con `DB_SYNC` y dejan cualquiera de las dos igual a las entidades (`AlignSchemaWithEntities1795576000000`); solo agregan, nunca borran.
- **Arranque en producción:** la API no arranca sin `DATABASE_URL` (y nunca con la contraseña de ejemplo), `MINKA_SITE_URL` con https, `MINKA_PROXY_KEY` de 32 caracteres o más, y correo SMTP completo. La web no arranca sin `MINKA_SITE_URL` con https, `MINKA_PROXY_KEY`, o con una imagen construida sin la dirección pública de la API. Dicen qué variable falla, nunca su valor. Si la web es localhost (`make up`), solo avisan («Ensayo local»).
- **API:** CORS solo para `MINKA_ALLOWED_ORIGINS` (o el origen de `MINKA_SITE_URL`) en producción; cabeceras de seguridad con helmet; Swagger apagado en producción salvo `MINKA_ENABLE_DOCS=true`; límite de intentos por IP de cliente en login, registro, redes sociales, contraseña, invitaciones y Libro de Reclamaciones.
- **Web:** cabeceras de seguridad (`nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS) y `GET /health` para el chequeo del contenedor.
- **Salud:** `GET /api/health` revisa PostgreSQL y que el almacenamiento de archivos acepte escrituras.
- **Imágenes Docker:** usuario sin privilegios, código de solo lectura, sin devDependencies y con `HEALTHCHECK`. La web recibe `NEXT_PUBLIC_API_URL` al construirse.
- **CI** (`.github/workflows/ci.yml`): en cada pull request, lint, tipos, pruebas y build de las tres apps, y los e2e del backend con un PostgreSQL propio. No despliega.
- **Respaldos:** `scripts/backup.sh` (base y logos, con sumas SHA-256) y `scripts/restore.sh` (siempre en una base nueva, sin tocar la que está en uso).

## Datos de demostración (desarrollo)

`npm run seed:demo` en `minka-backend` carga cuentas, perfiles y eventos de ejemplo de varias regiones y deportes. Se puede repetir, no borra nada y no corre con `NODE_ENV=production`. Las cuentas y cómo usarlo están en [docs/DEV_USERS.md](docs/DEV_USERS.md).

## Acceso por rol y panel de bienvenida

Disponible en Web, Mobile y Backend. El usuario ingresa con correo y contraseña; en Web, también con una red social (ver «Acceso con redes sociales»). El backend valida su sesión y carga el panel correspondiente a su rol.

| Rol | Acceso en Web y Mobile |
| --- | --- |
| Super administrador (`super_admin`) | Consulta todas las cuentas y eventos, da de alta organizadores y publica eventos. |
| Organizador (`organizer`) | Publica eventos deportivos, consulta los que creó y edita el perfil de su organización. |
| Deportista (`athlete`) | Puede registrarse por su cuenta y consultar los próximos eventos publicados. Es la cuenta de toda persona, de cualquier deporte. |

**Diseño del panel (Design System v1, fase 4):** barra lateral clara con el destino actual en verde suave, indicadores con un color suave por tipo, la dona «Por disciplina» con el color de cada disciplina, tablas con encabezado cálido y formularios por secciones en tarjetas con sombra suave. Los botones que guardan o publican van en verde de marca; «Nuevo evento» sigue en tinta como acción principal de la barra.

**Mobile con el Design System v1 (fase 5):** mismos tokens y nombres que web. El acceso muestra el formulario en tarjeta con el botón de marca y, debajo, el panel claro con el paisaje y los tres beneficios. El inicio tiene indicadores con color suave y la dona por disciplina con los tonos del sistema. «Próximos eventos» muestra al deportista tarjetas `EventCard` con el paisaje de cada disciplina; al tocar una, el detalle abre con la portada, el recuadro de fecha («Lun 14 dic · 6:00 a. m.», hora de Perú) y las modalidades con sus categorías. Organizador y administrador siguen con la tarjeta de gestión (`OrganizerEventCard`).

El alta pública crea únicamente cuentas de deportista (rol `athlete`, que la interfaz muestra como «Deportista»). Hasta el 2026-11-29 el rol se llamaba `runner`: la migración `RenameRunnerRoleToAthlete` lo renombra en la base, y al arrancar con `DB_SYNC=true` el backend hace el mismo cambio antes de sincronizar. Web y Mobile esperan `athlete` desde el 2026-11-30 y ya no aceptan `runner` en las respuestas. Los textos de registro y acceso no se limitan a un deporte ni a una ciudad. El super administrador inicial se habilita con `MINKA_ADMIN_PASSWORD`. Web guarda la sesión en una cookie `HttpOnly` y Mobile usa el almacén seguro del dispositivo. El cierre de sesión revoca el token en el backend.

Inicio y Eventos están disponibles en los tres roles y Usuarios queda reservado para super administradores. Web ofrece sidebar, rail o pestañas según el tamaño. Mobile usa en teléfonos una barra superior y pestañas con áreas seguras, y en tabletas (768 px o más) la barra lateral con las secciones «General», «Organización» y «Administración» y la cuenta al pie. El menú de cuenta contiene el cierre de sesión, «Cambiar contraseña» y, para organizadores, el perfil del organizador.

## Acceso con redes sociales (Web y Backend)

Aprobado por el dueño el 2026-12-02. En `/login`, los deportistas entran o crean su cuenta con «Continuar con Google», «Continuar con Facebook», «Continuar con Apple», «Continuar con Strava» o «Continuar con Garmin Connect» (Garmin se agregó el mismo día, a pedido del dueño). Los botones van debajo del formulario de correo, después de «o continúa con…». **Las cinco redes se ven siempre** (el dueño lo volvió a pedir el 2026-12-02, en vez de mostrar solo las que tienen credenciales como decía la fase 3), en el orden de `@minka/rules`. Si alguien entra directo a `/auth/{proveedor}` de una red sin credenciales, vuelve a `/login` con el aviso «El acceso con … no está disponible por ahora».

**Flujo (código de autorización conducido por el servidor de la web).** Los secretos quedan en la API y ningún token viaja en una URL:

1. El botón lleva a `/auth/{proveedor}` (un enlace común, sin prefetch). La web genera `state` y un verificador PKCE, los guarda en una cookie HttpOnly de 10 minutos (`minka_oauth_{proveedor}`, `path=/auth`) y pide a la API la dirección del proveedor.
2. El proveedor vuelve a `/auth/{proveedor}/callback` (GET; Apple, con un POST `form_post`). La web compara `state` en tiempo constante, borra la cookie y manda a la API el código con el verificador.
3. La API canjea el código en el proveedor, aplica las reglas de cuentas y responde la misma sesión que el login con contraseña. La web la guarda en la cookie `minka_session` y lleva a `/dashboard`.
4. Si algo falla, vuelve a `/login?error=…&proveedor=…` con un aviso en español: canceló, el intento venció o se abrió en otra ventana, proveedor no disponible o con fallas, cuenta desactivada, correo en uso o registro vencido.

**Reglas de cuentas** (`decideSocialSignIn` en `minka-backend/src/modules/auth/domain`):

- Una identidad ya vinculada entra a su cuenta, de cualquier rol. Una cuenta desactivada recibe 403, como con contraseña.
- Identidad nueva y correo libre: se crea una cuenta de deportista (`athlete`) sin contraseña, con el nombre que dio el proveedor, y se vincula.
- Identidad nueva y correo ya usado: se vincula **solo si las dos puntas están probadas**: el proveedor que llega comprobó el correo (`email_verified` de Google o Apple), y la cuenta es de deportista, no tiene contraseña y su correo ya lo comprobó un proveedor en otra identidad vinculada (por ejemplo, se creó con Google y ahora entra con Apple con el mismo correo). Cada vínculo guarda el correo que dio el proveedor y si lo comprobó (`social_identities.email` y `email_verified`). En cualquier otro caso responde 409: «Ya existe una cuenta con este correo. Entra como la creaste: con tu correo y contraseña, o con la red social que usaste.». Eso incluye las cuentas con contraseña (nunca se vinculan solas), las creadas con un correo escrito o con el de Facebook, Facebook y Strava al llegar, y las cuentas de organizador o de super administrador. Así nadie puede ocupar un correo ajeno y quedarse con la cuenta cuando la dueña real entre con Google. `admin@minka.pe` está reservado.
- **Sin correo** (Strava y Garmin Connect nunca lo dan y Facebook a veces no): la API guarda la identidad en un registro pendiente de 15 minutos (`social_sign_up_tickets`, solo el hash del token) y responde 202. La web guarda el token en una cookie HttpOnly (`minka_signup`) y muestra «Completa tu registro» (`/login/completar`): nombre (sugerido por el proveedor) y correo, con las mismas reglas del registro. El correo escrito nunca vincula una cuenta existente: si ya está en uso, pide entrar como la creó o usar otro correo. La identidad del proveedor nunca viaja por el navegador.
- **El correo escrito no se comprueba.** Minka no envía correos, así que no puede confirmar que el correo escrito en «Completa tu registro» sea de quien lo escribe. Es lo mismo que pasa hoy con el registro con contraseña, cuyo correo tampoco se comprueba. Por eso esas cuentas, como las creadas con el correo de Facebook, quedan con el correo sin probar y nunca son destino de un vínculo automático. Confirmar el correo por mensaje es una decisión pendiente del dueño.
- **Cuentas sin contraseña:** no pueden iniciar sesión con contraseña ni cambiarla. `GET /api/auth/me` trae `hasPassword`; con `false`, «Mi cuenta» explica que entra con su red social en lugar de mostrar el formulario, y `PUT /api/auth/password` responde 400 con ese mismo motivo. Definir una contraseña para estas cuentas queda pendiente de decisión del dueño.

**Por proveedor:**

| Proveedor | Datos que se piden | PKCE | Correo | Notas |
| --- | --- | --- | --- | --- |
| Google | `openid email profile` | Sí | Con `email_verified` | ID token del endpoint de tokens; se comprueban emisor, audiencia y vencimiento. |
| Facebook | `public_profile,email` (Graph API `v23.0`) | Sí | Puede faltar; nunca se toma como comprobado | El perfil se pide con `appsecret_proof`. |
| Apple | `name email`, `response_mode=form_post` | No | Con `email_verified` (también el correo privado de Apple) | El `client_secret` es un JWT ES256 de 5 minutos firmado con la llave `.p8`. El nombre llega solo la primera vez, en el campo `user`; el correo y el identificador salen del ID token que la API pide a Apple. |
| Strava | `read` | No | Nunca | Pide el correo en «Completa tu registro». No se guardan sus tokens. |
| Garmin Connect | Los permisos de la app, que elige la persona al autorizar (Garmin no acepta `scope`) | Sí | Nunca, ni el nombre | Solo entrega `userId` (`GET https://apis.garmin.com/wellness-api/rest/user/id`, estable entre autorizaciones). Pide nombre y correo en «Completa tu registro», así que la cuenta nunca es destino de un vínculo. Direcciones de la especificación oficial «OAuth2.0 PKCE Specification» del Connect Developer Program: autorización `https://connect.garmin.com/oauth2Confirm` y token `https://connectapi.garmin.com/di-oauth2-service/oauth/token`. No se guardan sus tokens. |

**Base de datos:** tablas nuevas `social_identities` (proveedor + identificador, únicos, la cuenta, y el correo que dio el proveedor con `email_verified`) y `social_sign_up_tickets`. Con `DB_SYNC=true` las crea la sincronización; con migraciones, `CreateSocialIdentities1795571000000`, que solo crea tablas.

**Configuración** (todas opcionales; en `docker-compose.yml` y `.env.example`, vacías por defecto). Un proveedor se habilita solo si están todas sus variables; con algunas, queda deshabilitado y la API deja un aviso en el log.

| Variable (backend) | Uso |
| --- | --- |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google |
| `FACEBOOK_APP_ID`, `FACEBOOK_APP_SECRET` | Facebook |
| `APPLE_CLIENT_ID` (Services ID), `APPLE_TEAM_ID`, `APPLE_KEY_ID`, `APPLE_PRIVATE_KEY` (contenido de la llave `.p8`; acepta `\n` en una sola línea) | Apple |
| `STRAVA_CLIENT_ID`, `STRAVA_CLIENT_SECRET` | Strava |
| `GARMIN_CLIENT_ID`, `GARMIN_CLIENT_SECRET` (consumer key y consumer secret) | Garmin Connect |
| `MINKA_SITE_URL` | Origen del sitio. La API solo acepta como retorno `{origen}/auth/{proveedor}/callback`, exacto. La web arma la dirección de retorno con su propia `MINKA_SITE_URL`: deben coincidir. |
| `MINKA_OAUTH_REDIRECT_ORIGINS` | Orígenes extra permitidos, separados por comas (por ejemplo, un túnel HTTPS para probar Apple). Fuera de producción también se aceptan `http://localhost:3000` y `http://127.0.0.1:3000`. |

**Pasos en cada consola** (con la web en `http://localhost:3000`; en producción, el mismo camino con el dominio público en HTTPS). Entra siempre por la misma dirección que `MINKA_SITE_URL` (`localhost`, no `127.0.0.1`), porque las cookies del intento son de ese dominio.

- **Google** (Google Cloud Console → APIs y servicios): configura la pantalla de consentimiento (tipo externo) y crea un «ID de cliente de OAuth» de tipo «Aplicación web». En «URI de redireccionamiento autorizados» agrega `http://localhost:3000/auth/google/callback`. Copia el ID y el secreto a `GOOGLE_CLIENT_ID` y `GOOGLE_CLIENT_SECRET`.
- **Facebook** (Meta for Developers): crea una app de tipo consumidor con el producto «Inicio de sesión con Facebook» y el permiso `email`. En «URI de redireccionamiento de OAuth válidos» agrega `http://localhost:3000/auth/facebook/callback`. Copia el identificador y la clave secreta de la app a `FACEBOOK_APP_ID` y `FACEBOOK_APP_SECRET`. Mientras la app esté en modo desarrollo, solo entran las cuentas con rol en la app.
- **Apple** (Apple Developer → Certificates, Identifiers & Profiles): habilita «Sign in with Apple» en el App ID, crea un **Services ID** con «Sign in with Apple» y registra el dominio y la dirección de retorno `https://<dominio>/auth/apple/callback`. Apple no acepta `localhost` ni HTTP: para probar en local usa un túnel HTTPS, pon su dirección en `MINKA_SITE_URL` de la web y en `MINKA_OAUTH_REDIRECT_ORIGINS` (o `MINKA_SITE_URL`) del backend. Crea una llave con «Sign in with Apple» y descarga el `.p8`. Variables: `APPLE_CLIENT_ID` = Services ID, `APPLE_TEAM_ID`, `APPLE_KEY_ID` y `APPLE_PRIVATE_KEY`.
- **Strava** (strava.com/settings/api): crea la aplicación con «Authorization Callback Domain» = `localhost` (en producción, el dominio sin protocolo). La dirección de retorno es `http://localhost:3000/auth/strava/callback`. Copia el Client ID y el Client Secret a `STRAVA_CLIENT_ID` y `STRAVA_CLIENT_SECRET`.
- **Garmin Connect** (Garmin Connect Developer Program): no es de autoservicio. Hay que **solicitar el ingreso al programa** en developer.garmin.com (formulario de negocio) y esperar la aprobación de Garmin. Con el acceso, en developerportal.garmin.com crea la app (consumer) con las APIs que corresponda (para entrar basta la identidad: Minka no lee actividades) y registra la dirección de retorno `http://localhost:3000/auth/garmin/callback` (en producción, `https://<dominio>/auth/garmin/callback`). Copia el consumer key y el consumer secret a `GARMIN_CLIENT_ID` y `GARMIN_CLIENT_SECRET`. La especificación de Garmin muestra direcciones de retorno HTTPS (`https://localhost.com/redirect`): si la consola no acepta `http://localhost`, usa un túnel HTTPS como con Apple. Si en algún momento Minka ofrece «Eliminar mi cuenta» o «Desconectar», Garmin exige llamar a `DELETE https://apis.garmin.com/wellness-api/rest/user/registration`; hoy no existe esa opción y no se guardan los tokens.

## Cambiar la contraseña (Web y Mobile)

Cualquier cuenta cambia su contraseña desde «Mi cuenta» (`/dashboard/cuenta` en Web), a la que se llega con «Cambiar contraseña» en el menú de la cuenta.

- Pide la contraseña actual y la nueva dos veces.
- La nueva sigue la regla del registro: al menos 12 caracteres y como máximo 72 bytes UTF-8, y debe ser distinta de la actual. La regla vive en `@minka/rules` (`password.ts`) y la usan la API y los dos formularios.
- Al cambiarla se cierran las demás sesiones de la cuenta; la sesión desde la que se cambió sigue abierta.
- Si hay un error, los campos se conservan; al cambiarla, se vacían.
- Una cuenta creada con una red social no tiene contraseña: «Mi cuenta» lo explica en lugar del formulario (ver «Acceso con redes sociales»).

## Invitación de organizadores y fotógrafos (Web, Mobile y Backend)

El super administrador da de alta a un organizador solo con su nombre y su correo, en Usuarios → «Nuevo organizador» («Crear e invitar»). Ya no elige una contraseña inicial. Desde el Bloque E1 los **fotógrafos** se invitan igual, con «Nuevo fotógrafo» (Web): no hay registro abierto de fotógrafos. El correo, la página de activación y el aviso dicen «cuenta de fotógrafo»; reenviar, vencer y desactivar funcionan igual que con los organizadores.

- La API crea la cuenta **sin contraseña** y envía al correo un enlace de activación de **un solo uso** que **vence en 7 días**: `{MINKA_SITE_URL}/activar-cuenta?token=…`. En la base solo queda el hash SHA-256 del enlace (tabla `account_tokens`), nunca el enlace.
- Con el enlace, el organizador ve su nombre y su correo y elige su contraseña (regla del registro, `@minka/rules`). Al guardarla, el enlace queda usado, se cierra cualquier sesión anterior de la cuenta y entra directo a su panel.
- Mientras no la active, la cuenta no puede iniciar sesión. En Usuarios su estado dice «Invitación pendiente» o, pasados los 7 días, «Invitación vencida», y el menú de la fila ofrece **«Reenviar invitación»**: manda un enlace nuevo de 7 días y anula el anterior. Todo organizador sin contraseña aparece así, aunque no le haya quedado ningún enlace guardado. A una cuenta desactivada no se le reenvía (409).
- Si el correo no se pudo entregar al proveedor, la cuenta igual queda creada y el aviso pide usar «Reenviar invitación».
- Mensajes del enlace (los mismos en API, web y mobile, `invitationMessages` en `@minka/rules`): no válido o reemplazado (404), vencido (410) y ya usado (409, «Tu cuenta ya está activada…»). Una cuenta desactivada no se puede activar (403).
- La página `/activar-cuenta` no se indexa y no envía el enlace como referencia a otros sitios.
- **Correo:** sale por el puerto `MailSender` del backend (ver «Olvidé mi contraseña» → «Correo»).
- Las cuentas de organizador creadas antes con contraseña no cambian.

## Olvidé mi contraseña (Web, Mobile y Backend, todos los roles)

- **Pedir el enlace:** «¿Olvidaste tu contraseña?» bajo la contraseña en `/login` (y en el login de Mobile) lleva a `/recuperar-contrasena` (en Mobile, una pantalla propia). Se escribe el correo y la respuesta es **siempre la misma**, exista o no la cuenta: «Si hay una cuenta con ese correo, te enviamos un enlace…». La API responde 202 sin esperar el envío, así que tampoco el tiempo de respuesta dice si la cuenta existe.
- **El enlace:** `{MINKA_SITE_URL}/restablecer-contrasena?token=…`, de un solo uso, vence en **1 hora** y anula el anterior. Se guarda solo su hash (tabla `account_tokens`, la misma de las invitaciones). La página muestra el correo de la cuenta y pide la contraseña nueva dos veces, con la regla del registro (`@minka/rules`).
- **Al cambiarla** se cierran **todas** las sesiones de la cuenta (también la del navegador) y se vuelve a `/login` con el aviso «Listo: cambiamos tu contraseña y cerramos todas tus sesiones…». No se entra sola: se inicia sesión con la contraseña nueva.
- **Cuentas sin contraseña:** no reciben enlace sino un correo que explica cómo entrar: con su red social o, si es un organizador que no activó su cuenta, con su invitación. Así este flujo no define contraseñas para cuentas creadas con redes sociales (decisión pendiente del dueño). Una cuenta desactivada no recibe nada.
- **Mensajes del enlace** (iguales en API, web y mobile, `passwordResetMessages`): no válido o reemplazado (404), vencido (410) y ya usado (409). Desactivada: 403.
- **Límites:** por IP del cliente, 10 pedidos por minuto en cada endpoint (429), y por correo, 3 envíos por hora; pasado ese límite la respuesta es la misma pero no sale ningún correo. El límite por correo vive en la memoria de la API: con más de una instancia hay que moverlo a un almacén compartido.
- **Mobile:** pide el enlace desde la app; el enlace del correo se abre en el navegador del teléfono (la página web). **Pendiente:** abrir la pantalla de contraseña nueva dentro de la app exige configurar enlaces profundos (Android App Links e iOS Universal Links con el dominio de producción), que no se pudo verificar.

### Límite de intentos por IP del cliente

Los endpoints de acceso (login, registro, cambio de contraseña, redes sociales, invitación y olvido de contraseña) limitan por la **IP de quien usa la web**, no por la del servidor de la web. Antes, como la web llama a la API desde su servidor, todas las personas compartían el mismo límite. Ahora la web manda la IP del cliente en `X-Minka-Client-Ip` junto con la clave compartida `MINKA_PROXY_KEY` (`X-Minka-Proxy-Key`); la API solo cree en esa IP si la clave coincide (comparación en tiempo constante) y, si no, usa la IP de la conexión. La web toma la última entrada de `X-Forwarded-For` (la que agrega el proxy más cercano) y no lee `X-Real-IP`: en producción, el proxy delante de la web debe **agregar** ese encabezado, no copiar el que mande el cliente. Mobile llama a la API directo, con su propia IP.

### Correo

Puerto `MailSender` en el backend con dos adaptadores, según `MINKA_MAIL_PROVIDER`:

| Valor | Uso |
| --- | --- |
| `log` (por defecto) | Escribe los correos en el log. En producción no escribe el cuerpo, porque trae enlaces de un solo uso, y **falla**: la invitación queda como «no enviada» (se puede reenviar) y el cambio de contraseña deja un aviso en el log. |
| `smtp` | Los envía por SMTP con `SMTP_HOST`, `SMTP_PORT` (587 con STARTTLS o 465 con TLS), `SMTP_SECURE` (opcional), `SMTP_USER`, `SMTP_PASSWORD` y el remitente `MINKA_MAIL_FROM`. Exige TLS. Sirve con cualquier proveedor que dé SMTP (Resend, Amazon SES, Postmark, Brevo…): cambiar de proveedor es cambiar las variables. Si falta alguna, avisa en el log y queda en `log`. |

El proveedor real todavía no está elegido ni configurado. En producción la API **no arranca sin `MINKA_SITE_URL`**, para que los enlaces de los correos nunca apunten a localhost.

## Desactivar y reactivar organizadores y fotógrafos (super administrador)

En Usuarios, cada cuenta muestra su estado («Activa» o «Desactivada»). En cada organizador, el menú «Más acciones» de Web (o el pie de la tarjeta en Mobile) ofrece «Desactivar cuenta» o «Reactivar cuenta».

- **Desactivar** pide confirmación. La cuenta deja de entrar («Tu cuenta está desactivada…») y se cierran sus sesiones. Sus eventos, su página pública y su logo dejan de mostrarse al público y a los deportistas. No se borra nada.
- El super administrador sigue viendo sus eventos en «Todos los eventos».
- **Reactivar** devuelve todo como estaba. La cuenta vuelve a entrar con su contraseña; las sesiones anteriores no vuelven a servir.
- Solo se desactivan cuentas de organizador.

### Inicio (Web y Mobile)

El inicio del dashboard muestra, para el periodo elegido arriba a la derecha («Próximos 30 días», «Este año» o «Todo»; en Web va en `?periodo=` y en Mobile es estado de la pantalla):
- **Indicadores por rol,** con la variación contra el periodo anterior (flecha, % y color; «Próximos 30 días» se compara con los 30 días anteriores, «Este año» con el año pasado y «Todo» no tiene variación):
  - super administrador: eventos del periodo, organizadores activos, ciudades con eventos y perfiles de organizador incompletos;
  - organizador: eventos del periodo, próximos, ciudades con eventos y próximo evento («En 12 días» con el título y la fecha);
  - deportista: eventos del periodo, organizadores con eventos, ciudades con eventos y próximo evento.
  Las cifras salen de `GET /api/dashboard/stats`; si no responde, el panel cuenta con sus propios eventos y no muestra variación.
- **Eventos por mes** (barras, próximos seis meses) y **por disciplina** (dona). Los dos gráficos tienen «Ver como tabla».
- **Próximos eventos** (con el ícono de su disciplina), **por ciudad** y una tarjeta según el rol:
  - organizador: qué tan completo está el perfil;
  - super administrador: cuentas por rol;
  - deportista: organizadores con más eventos en el periodo.
- **Eventos del periodo** (hasta seis, con «Ver todos los eventos») y **actividad reciente** en tiempo relativo («hace 3 días»; la fecha completa al pasar el cursor y para lectores de pantalla):
  - organizador: eventos publicados y cambios del perfil;
  - super administrador: eventos y cuentas nuevas;
  - deportista: eventos publicados.

Los eventos y las cuentas del panel del super administrador traen `createdAt`. Las cifras salen de `@minka/rules` (`dashboard.ts`), compartido por Web y Mobile. En Mobile la tabla de eventos del periodo es una lista de tarjetas y todo va en una columna en teléfonos.

## Publicación de eventos deportivos

«Nuevo evento» abre el formulario en una pantalla propia en Web y Mobile. En Web el formulario va en secciones (Datos generales, Horarios y Modalidades) con el pie «Descartar» y «Publicar evento»; al publicar vuelve a la lista de eventos con el aviso «Evento publicado.». Mobile usa las mismas secciones y el mismo pie, con los campos en una columna en teléfonos y en dos en tabletas. El perfil del organizador sigue el mismo patrón, con el logo en una tarjeta lateral y «Descartar» para volver a lo último guardado. Se registran el nombre, la disciplina, la ciudad, el lugar de inicio y la fecha y hora de inicio. La llegada y la fecha y hora de fin son opcionales. Un evento puede durar horas o abarcar varios días. El autor se toma de la sesión.

Cada modalidad puede indicar su nombre, categorías, salida, llegada, fechas y horas propias y un enlace a un trayecto público de Garmin Connect. Sin horario de inicio o lugar propio se usan los datos generales correspondientes. Si se indica fin para el evento, la programación de sus modalidades debe quedar dentro de ese intervalo. Web y Mobile muestran los detalles y enlaces en el listado del rol. El horario se captura con el calendario y el selector de hora de Minka y se muestra en hora de Perú. Se puede escribir la fecha u hora directamente. La disciplina usa un selector autocompletable con búsqueda local.

Las disciplinas incluyen running, atletismo, trail, triatlón, duatlón, ciclismo, natación, fitness competitivo y otra disciplina. La migración conserva el evento y convierte la modalidad anterior en un elemento de la lista. En la API, `modality` sigue disponible para clientes anteriores y corresponde a la primera modalidad.

## Editar y cancelar eventos

El organizador puede editar y cancelar sus eventos, y el super administrador los de cualquier organizador. En la lista de eventos de Web, cada fila tiene «Ver programa» y, si corresponde, un menú «Más acciones» con «Editar» y «Cancelar evento». En Mobile esas acciones van al pie de cada tarjeta.

- **Editar** abre el formulario de «Nuevo evento» lleno, con las fechas en hora de Perú y el botón «Guardar cambios». Web lo abre en `/dashboard/eventos/{id}/editar`. Al guardar vuelve a la lista con el aviso «Cambios guardados.».
  - Se puede editar hasta que el evento empieza, con las mismas validaciones que al crearlo: inicio futuro, fin posterior y modalidades dentro del horario.
  - El organizador y el estado no cambian. La descripción, que los formularios no tienen, se conserva.
- **Cancelar evento** pide confirmación y marca el evento como «Cancelado». No se puede deshacer.
  - Se puede cancelar mientras el evento no haya terminado.
  - Un evento cancelado no se borra y ya no se puede editar.
  - Sigue en la lista del organizador y del super administrador con la etiqueta «Cancelado».
  - Deja de aparecer para los deportistas, en la página pública del organizador y en `GET /api/events`.
  - No cuenta en los indicadores, gráficos ni repartos del panel de inicio. Sí aparece en la tabla de eventos del periodo con su estado.

La regla de quién puede y cuándo vive en `@minka/rules` (`events.ts`): la API la aplica y Web y Mobile la usan para mostrar u ocultar las acciones.

## Mis eventos: borrador, publicar, despublicar y duplicar

En la lista de eventos del panel (Web y Mobile), cada evento muestra su **etapa**: «Borrador», «Publicado», «Finalizado» (publicado y ya terminó) o «Cancelado». El filtro «Estado» filtra por esa etapa (`eventStage` en `@minka/rules`). Las acciones, para su organizador o el super administrador:

- **Editar:** un borrador, en cualquier momento (al guardarlo se piden fechas futuras y sigue en borrador); uno publicado, hasta que empieza.
- **Publicar:** un borrador cuya fecha de inicio todavía no pasó. Si pasó, primero se edita.
- **Despublicar:** pide confirmación y vuelve a borrador un evento publicado que todavía no empezó (empezado ya no: volvería a ser editable y sus inscritos perderían la página). Deja de verse en `/eventos`, en su página y en la del organizador; no se borra nada y se puede volver a publicar.
- **Duplicar:** abre «Nuevo evento» (`/dashboard/eventos/nuevo?copiar={id}` en Web) lleno con los datos, modalidades, categorías, lugares y recorridos del evento, **sin ninguna fecha**. No guarda nada hasta que se publica la copia. Sirve también con eventos finalizados o cancelados.
- **Cancelar evento:** igual que antes; un borrador se puede cancelar aunque su fecha haya pasado.

Un organizador solo ve y cambia sus eventos: los de otro no aparecen en su panel, no los puede abrir para editar ni duplicar, y la API responde 403 a editar, publicar, despublicar o cancelar un evento ajeno. El super administrador puede con todos. Un borrador nunca se ve en las páginas ni en los endpoints públicos (404). Lo cubre la prueba e2e `test/beta-organizer.e2e-spec.ts` del backend.

## Perfil del organizador

Disponible desde el menú de cuenta en Web y Mobile. El organizador puede guardar su nombre público, razón social, ciudad, correo de contacto, sitio web, descripción y un logo PNG o JPG de hasta 512 KB. El nombre público es obligatorio y los demás campos son opcionales. El logo se puede reemplazar o quitar y se guarda como archivo en el almacenamiento del backend, no en la base de datos. Los logos antiguos en base64 se vacían con el comando `npm run logos:clear-legacy`, que solo borra los que ya están idénticos en el almacenamiento (ver el README del backend). El perfil se guarda por separado de la cuenta de acceso. Lo consultan y modifican:
- su titular, con `/me/profile`;
- el super administrador, para cualquier organizador.

En Usuarios, cada organizador muestra bajo su nombre el de su organización (el nombre público del perfil). El super administrador lo hace desde Usuarios → «Editar perfil» en la fila del organizador, en Web (`/dashboard/usuarios/{id}/perfil-organizador`) y en Mobile. Usa el mismo formulario y los cambios se ven en los eventos y en la página pública.

### RUC, WhatsApp, redes sociales y aviso de perfil incompleto

El perfil suma varios datos opcionales. El backend los normaliza y valida, y Web y Mobile marcan el campo antes de enviar. Las tres usan el mismo paquete (`@minka/rules`), así que las reglas y los mensajes de error son idénticos en la API y en los formularios. Los mensajes son «El RUC no es válido: revisa los 11 dígitos.», «Ingresa un celular peruano de 9 dígitos, por ejemplo 987 654 321.» y «Ingresa tu usuario o un enlace de <red>.». Antes, la API y mobile usaban textos distintos.
- **RUC:** 11 dígitos, prefijo de SUNAT 10, 15, 16, 17 o 20, y dígito verificador.
- **WhatsApp:** celular peruano, guardado como `+519XXXXXXXX`.
- **Instagram, Facebook, TikTok y Strava:** se escriben como usuario, `@usuario` o enlace de esa red, y se guardan como enlace. Facebook acepta `profile.php?id=` y Strava acepta clubes o atletas. Un enlace a otro sitio o solo el dominio se rechazan.

Un cliente que no envía estos campos no los borra.

En la página pública se ven:
- el RUC junto a la razón social;
- el botón de WhatsApp (`wa.me`);
- los enlaces a las redes.

El perfil devuelve `missing`, con lo recomendado que falta: descripción, ciudad, logo y un contacto (correo o WhatsApp). Con eso el inicio del organizador muestra «Completa el perfil de tu organización» y un botón al perfil; el aviso desaparece cuando está completo.

### Datos de cobro

En el perfil (Web y Mobile, propio o editado por el super administrador) hay una sección «Datos de cobro», toda opcional: **número de Yape** (celular peruano, misma regla y mensaje que WhatsApp; se guarda como `+519XXXXXXXX`), **titular de la cuenta** (hasta 120 caracteres) e **instrucciones de pago** (hasta 500). Son privados: solo los ven el organizador y el super administrador; la página pública del organizador no los muestra. Quedan en el historial de cambios como cualquier otro campo. Un cliente que no envía estos campos no los borra. **Minka todavía no cobra:** no hay pasarela ni cobro automático. Reglas en `@minka/rules` (`payment.ts`).

### Historial de cambios del perfil

Cada guardado que cambia algo queda registrado con:
- quién lo hizo, con su nombre y rol del momento;
- cuándo;
- qué campos cambiaron, con el valor anterior y el nuevo. Del logo solo se registra si se agregó, cambió o quitó.

El registro se escribe en la misma transacción que el perfil. Guardar sin cambios no deja registro.

Quién ve el historial, bajo el formulario del perfil en Web y Mobile:
- el organizador ve el de su perfil, con el nombre y rol de quien editó pero sin el ID interno de otras cuentas;
- el super administrador ve el de cualquier organizador.

Se muestran 20 cambios por vez. «Ver cambios anteriores» carga los siguientes, y si falla se conservan los ya cargados con la opción de reintentar.

## Organizador en los eventos y página pública

Cada evento muestra quién lo organiza (logo o iniciales y nombre público) en Web y Mobile. Al tocarlo se abre la página pública del organizador:
- Web: `/organizadores/{id}`, que se ve también sin sesión.
- Mobile: pantalla `Organizer` del dashboard.

La página muestra:
- nombre, ciudad, razón social y descripción;
- el correo de contacto y el sitio web, si los cargó;
- sus eventos publicados que vienen.

Al compartir la página (WhatsApp, redes, Slack) se ve una vista previa con título, descripción e imagen de 1200 × 630: logo o iniciales, nombre, ciudad y cantidad de próximos eventos. Los enlaces son absolutos con `MINKA_SITE_URL`. Los datos del perfil del organizador son públicos; el correo de acceso nunca se muestra. Si un organizador no guardó perfil, se usan el nombre y la ciudad de su cuenta. El logo se sirve como imagen con URL versionada, para que se guarde en caché y se actualice al cambiarlo.

## Listas de eventos y de usuarios (Web y Mobile)

`/dashboard/eventos` y `/dashboard/usuarios` siguen el patrón de lista:
- Una barra de herramientas: buscador a la izquierda; filtros y acciones a la derecha.
- Una tabla con acciones por fila.
- Debajo, filas por página (10, 25 o 50) y paginación.

En móvil la barra se apila y cada fila se muestra como tarjeta, con sus acciones al pie.

| Lista | Búsqueda (sin tildes ni mayúsculas) | Filtros | Columnas | Acciones |
| --- | --- | --- | --- | --- |
| Eventos | Título, ciudad u organizador | Disciplina, Estado (etapa) | Evento, Disciplina, Fecha (hora de Perú), Ciudad, Organizador (enlace a su página pública), Estado (Borrador, Publicado, Finalizado o Cancelado) | «Ver programa» abre un panel lateral con el horario, las modalidades y las rutas. «Más acciones»: Editar, Publicar, Duplicar, Despublicar y Cancelar evento, según la etapa. «Nuevo evento» (organizador y super admin) lleva a su página. |
| Usuarios (super admin) | Nombre, correo u organización | Rol | Nombre (con la organización debajo), Correo, Rol, Estado («Activa», «Desactivada», «Invitación pendiente» o «Invitación vencida») | «Editar perfil» (organizador) o «Ver página» (fotógrafo), «Reenviar invitación» (si no la activó) y «Desactivar cuenta» o «Reactivar cuenta» en cada organizador y fotógrafo. «Nuevo organizador» y «Nuevo fotógrafo» abren un diálogo con el alta (nombre y correo); al crearla se cierra, avisa a qué correo se envió el enlace y la lista se actualiza. |

En Web las dos listas tienen «Exportar CSV», que descarga las filas filtradas (UTF-8, compatible con Excel). Mobile no exporta: en el teléfono no hay dónde abrir el archivo de forma útil y el panel web ya lo ofrece. En Mobile «Ver programa» abre un diálogo en lugar del panel lateral. Si los filtros no dejan resultados, se muestra un estado vacío con «Limpiar filtros». El formulario «Crear evento» ya no está junto al listado: vive en `/dashboard/eventos/nuevo`.

## Validación de formularios

Los formularios de Web (acceso, registro, evento, organizador y perfil) muestran los errores de campo con el estilo de Minka y en español, junto al campo y con `aria-invalid`. Al enviar con errores el foco pasa al primer campo inválido. El error desaparece al editar el campo. Mobile ya mostraba sus errores en línea.

## Catálogos de interfaz

Storybook Web y Mobile son un sistema de diseño completo con los mismos nombres, definidos en el [inventario](docs/design-system/inventario.md): 8 fundamentos (colores, tipografía, espaciado, radios, elevación, layout, movimiento e iconografía), 56 átomos, 24 moléculas (con los gráficos `BarChart` y `DonutChart`; Mobile los dibuja con `react-native-svg`), 16 organismos genéricos y 3 plantillas, con variantes y estados. No hay nivel de páginas. Los componentes con vocabulario de Minka se documentan aparte, en `Product`. Las historias usan datos de demostración para enviar formularios y revisar validación, carga, errores, reintento y confirmaciones de forma aislada. Web incluye documentación de componentes, tamaños de vista, pruebas de interacción y el panel de accesibilidad. Los colores, el espaciado, los radios y los tiempos salen de los tokens de `docs/design-system/tokens.json`. Consulta la [guía de Storybook](docs/design-system/equipo.html#storybook).

## Fotógrafos y álbumes de fotos (Web y Backend, Bloque E1)

Rol nuevo `photographer`, creado solo por invitación del super administrador (ver [Invitación](#invitación-de-organizadores-y-fotógrafos-web-mobile-y-backend)). Mobile queda fuera de este bloque: un fotógrafo que entra a la app ve el panel como un deportista y la API le niega lo que no es suyo.

- **Perfil del fotógrafo** (`/dashboard/perfil-fotografo`): nombre público (también va en la marca de agua), foto o logo PNG/JPG de hasta 512 KB, ciudad, biografía corta (300 caracteres), Instagram, sitio web, correo de contacto y WhatsApp, con las reglas de `@minka/rules`. **Datos de cobro privados:** Yape, titular y una cuenta bancaria opcional (80 caracteres); solo los ven el fotógrafo y el super administrador, nunca la página pública.
- **Página pública** `/fotografos/{id}`: perfil, contacto y álbumes publicados con portada, cantidad de fotos y precios. Sin datos de cobro. 404 si la cuenta no es de fotógrafo o está desactivada.
- **Panel** `/dashboard/fotos`: el fotógrafo ve sus álbumes (evento, fecha, fotos listas, estado y ventas: pedidos pagados y monto, desde E2); el organizador ve los álbumes de **sus** eventos y el super administrador todos. Organizador y super administrador pueden **ocultar** un álbum y volver a mostrarlo, **nunca borrarlo**; el fotógrafo lo sigue viendo con un aviso.
- **Nuevo álbum** (`/dashboard/fotos/nuevo`, solo fotógrafo): busca un evento publicado (futuro o pasado; varios fotógrafos por evento), título opcional, precio por foto y precio opcional por «todas sus fotos», en soles con hasta dos decimales (mayor que 0 y hasta el tope de precios de la plataforma). «Permitir búsqueda por selfie» viene **apagado** y por ahora solo se guarda (se usa en E3). El álbum nace en **borrador**.
- **Subida masiva** en el detalle del álbum: arrastrar y soltar o elegir, JPEG, PNG o WebP de hasta 25 MB cada una y hasta 2000 por tanda; **tres a la vez**, progreso por foto, «Reintentar» las que fallaron y un mensaje claro para otro formato, una foto vacía o muy pesada (esas no se reintentan). La API revisa el contenido (no la extensión). Avisa antes de cerrar la pestaña con fotos pendientes.
- **Procesamiento en segundo plano** con una cola en PostgreSQL (`FOR UPDATE SKIP LOCKED`, sin Redis; hasta 3 intentos y 10 minutos de plazo por intento): gira la foto según su EXIF, **quita la ubicación GPS**, conserva la hora de captura (`takenAt`, en hora de Perú si la cámara no dice la zona), y genera una miniatura de 400 px y una vista previa de 1280 px (JPEG calidad 70) con una **marca de agua diagonal repetida** «minka.pe · {fotógrafo}». La **original es privada**. Cada foto muestra su estado en el panel: «Procesando», «Lista» o «Con error» con el motivo; la cuadrícula se actualiza sola mientras procesa.
- **Gestión del álbum:** cuadrícula de fotos, borrar una foto (con confirmación; borra sus archivos), cambiar título, precios y búsqueda por selfie, **publicar** (exige al menos una foto lista y el evento publicado) y **despublicar** (vuelve a borrador).
- **Almacenamiento:** disco en desarrollo o un bucket compatible con S3 (`MINKA_STORAGE_PROVIDER`), con las rutas `albums/{albumId}/{original|preview|thumb}/{photoId}.jpg`. Ninguna prueba ni el desarrollo local necesitan credenciales de AWS. Volumen y costo: [docs/despliegue.md](docs/despliegue.md#almacenamiento-de-fotos).
- **Decisiones pendientes del dueño** (configurables, sin inventar valores): comisión de Minka (por defecto 10 %, se aplica desde E2), cuánto tiempo se guardan las originales, la región del bucket y si se procesa y guarda el rostro (E3).

## Galería pública, dorsales y pedidos de fotos (Web y Backend, Bloque E2)

Sin cobro real: el pedido existe, pero ningún medio de pago está conectado. Mobile y el perfil del deportista quedan fuera.

- **Fotos del evento** `/eventos/{id}/fotos`, sin cuenta: los álbumes publicados del evento (portada, fotógrafo, cantidad y precios) y un buscador «Tu número de dorsal». Con un dorsal, cada álbum dice cuántas fotos tiene de ese dorsal y la galería se abre filtrada. El detalle del evento muestra la tarjeta «Ver fotos» solo si hay álbumes publicados.
- **Galería de un álbum** `/eventos/{id}/fotos/{albumId}` (`?dorsal=` filtra): miniaturas con marca de agua que cargan de 60 en 60 al bajar (o con «Cargar más fotos»), vista grande con «Anterior» y «Siguiente», y selección con casillas. Una barra fija resume la selección y el total en soles. Con un dorsal buscado y precio de paquete, ofrece «Todas tus fotos en un paquete» y dice si sale más barato que sueltas.
- **Dorsales** (`/dashboard/fotos/{id}/dorsales`, solo el fotógrafo dueño): recorre las fotos listas que faltan revisar, una a una, con la vista previa grande. Se escriben los dorsales separados por espacio o coma y <kbd>Enter</kbd> guarda y pasa a la siguiente; «Sin dorsales» y «Saltar». Un dorsal se normaliza (mayúsculas, sin `#`, espacios ni ceros a la izquierda; hasta 8 caracteres y con al menos un número; hasta 20 por foto). La **lectura automática** (puerto `BibReader`) corre después de procesar cada foto y deja los dorsales como **«sugeridos»**: solo cuentan en la búsqueda pública cuando el fotógrafo los guarda («confirmados»). Adaptadores: `none` (por defecto), `filename` (falso y determinista de desarrollo: lee `dorsal-123` del nombre del archivo) y `rekognition` (Amazon Rekognition `DetectText`, palabras de 1 a 6 dígitos con confianza ≥ 90 %). Si la lectura falla, la foto queda lista igual.
- **Pedido** sin cuenta: «Comprar» (fotos sueltas) o «Comprar el paquete» abre «Tu pedido» con nombre, correo y la casilla de los **términos de compra de fotos**, cuya versión (`2026-12-08`) se guarda con el pedido. Un pedido es de un solo álbum. Guarda las fotos, el precio de cada una al momento del pedido, el total, la **comisión** (`MINKA_PHOTO_COMMISSION_PERCENT`, 10 % por defecto, descontada de la parte del fotógrafo: el comprador paga el precio publicado), lo del fotógrafo y el estado: «Pendiente de pago», «Pagado» o «Cancelado». Hasta 200 fotos y 10 pedidos por minuto por IP. El comprador recibe un correo con el código `F-XXXXXXXX` y un enlace privado a su pedido (`/pedidos/{id}`; la web guarda el acceso en una cookie `httpOnly` de ese pedido).
- **Cobro (puerto `PaymentPort`):** en producción no hay adaptador de cobro y los pedidos quedan pendientes. Solo en desarrollo (`MINKA_PAYMENT_PROVIDER=simulated`), el super administrador marca un pedido como pagado o cancelado en **«Pedidos de fotos»** (`/dashboard/pedidos-fotos`), que lista todos los pedidos con su estado, comprador, total, comisión y fecha. Con `NODE_ENV=production` ese adaptador no existe aunque la variable lo pida.
- **Entrega** al quedar pagado: correo «Tus fotos están listas» y botones «Descargar» en `/pedidos/{id}`. Cada enlace va firmado (HMAC con `MINKA_DOWNLOAD_SECRET`), **vence a los 7 días** y sirve **hasta 10 descargas por foto**. Se registra cada intento, también los rechazados (inválido, vencido, límite o sin pagar). Se entrega la **original sin marca de agua y sin GPS** (la ubicación se quita al procesar). Un enlace vencido, alterado o agotado lleva a `/pedidos/descarga` con el motivo. **Ninguna original sale sin un pedido pagado.**
- **Fotos en un pedido:** no se pueden borrar (409), para no romper una entrega.
- **Términos de compra de fotos** `/terminos-de-compra-de-fotos`: borrador «sujeto a revisión legal» ([docs/legal/terminos-compra-fotos.md](docs/legal/terminos-compra-fotos.md)); medios de pago y devoluciones dicen «POR COMPLETAR».
- **Decisiones pendientes del dueño:** la comisión, el proveedor de cobro y sus medios de pago, la política de devoluciones, si se paga la lectura automática de dorsales y con qué proveedor, y la revisión legal de los términos.

## Búsqueda por selfie y pedidos de retiro de fotos (Web y Backend, Bloque E3)

Los datos faciales son datos sensibles: todo es opt-in, dentro de un solo álbum y con borrado automático. Ningún servicio real se usa sin configurarlo; en desarrollo y pruebas hay un falso determinista. Mobile y el perfil del deportista quedan fuera.

- **Puerto `FaceSearch`** (indexar una foto en la colección del álbum, buscar una selfie en un álbum y borrar la colección). Adaptadores: `none` (por defecto: ningún álbum ofrece la selfie), `filename` (falso de desarrollo: lee `rostro-ana` del nombre de la foto y de la selfie; la API no arranca con él en producción) y `rekognition` (una colección de Amazon Rekognition por álbum, `IndexFaces` y `SearchFacesByImage`; región y credenciales de las variables `REKOGNITION_*`). Qué se guarda y dónde: [docs/despliegue.md](docs/despliegue.md#búsqueda-por-selfie-y-datos-faciales).
- **Qué se guarda:** la colección guarda vectores, no imágenes. Nuestra base guarda solo qué rostro está en qué foto (`photo_faces`), nunca un vector. **La selfie no se guarda en ningún lado**: se procesa en memoria y no va a los registros ni al almacenamiento.
- **Fotógrafo:** el interruptor «Permitir búsqueda por selfie» del álbum. Encendida, un trabajo programado indexa las fotos listas (hasta tres intentos por foto) y el panel del álbum muestra el estado («Activa», «Apagada», «Bloqueada: evento con menores», «Vencida» o «No disponible»), cuántas fotos tienen los rostros revisados y la fecha de borrado. Al apagarla, los datos faciales del álbum se borran en el momento.
- **Menores de edad:** el formulario de evento suma en cada modalidad la casilla «Incluye participantes menores de 18 años». Si alguna modalidad la marca **o** una categoría o el nombre parecen de menores (juvenil, infantil, sub-16, U18, también Sub-20, U21 o U23 porque no fijan edad mínima, 12-17, «15 años», escolar, cadete…; ante la duda, bloquea), la selfie queda **apagada y bloqueada** en ese evento: no se puede encender (409 con el motivo) y, si tenía datos, se borran. **Decisión pendiente del dueño.**
- **Deportista** `/eventos/{id}/fotos/{albumId}/selfie`, sin cuenta: el botón «Buscar con selfie» de la galería lleva a un aviso corto (qué se hace, que la selfie no se guarda, cuándo se borran los datos de los rostros, cómo pedir que quiten una foto y que está prohibido buscar a otras personas) con la casilla **sin marcar**; solo al marcarla aparece «Tomar o elegir selfie». La web pasa la selfie en flujo a la API con la IP firmada. El resultado se muestra como la galería, con «Buscar con otra selfie» y, si hay precio de paquete, «Todas tus fotos en un paquete» (la búsqueda firma las fotos encontradas por 2 horas: `matchToken`). Sin aceptar el aviso no hay búsqueda; la búsqueda por dorsal sigue igual.
- **Límites:** solo dentro de un álbum; 5 búsquedas por hora por IP y álbum (`MINKA_FACE_SEARCH_HOURLY_LIMIT`) y 30 por hora por IP en total; hasta 50 fotos por búsqueda (`MINKA_FACE_SEARCH_MAX_RESULTS`); similitud mínima de 90 % (`MINKA_FACE_MATCH_THRESHOLD`). Sin «personas parecidas» ni listas de rostros. El límite se cuenta y se reserva en un solo paso antes de llamar al servicio: varias búsquedas a la vez no lo pasan; una imagen inválida no gasta búsquedas. Cada búsqueda guarda la versión del aviso aceptada, el resultado, cuántas fotos encontró y una huella HMAC de la IP (no la IP).
- **Borrado automático:** los datos faciales de un álbum se borran `MINKA_FACE_RETENTION_DAYS` días después del fin del evento (90 por defecto), al apagar la selfie, si el evento pasa a tener menores o al borrar el álbum. El trabajo programado registra cada borrado (`face_data_deletions` y el registro `Rostros`). Después, la búsqueda responde que ya no está disponible.
- **«Pedir que quiten esta foto»** en la vista grande de cada foto pública: correo y motivo (10 a 1000 caracteres; 5 pedidos cada 10 minutos por IP). Se guarda y se avisa por correo al super administrador, al fotógrafo (sin el correo de quien pide) y a quien lo pidió.
- **«Reclamos de fotos»** `/dashboard/reclamos-fotos` (super administrador): los pedidos con la foto, el evento, el motivo y el estado. «Ocultar foto» la retira **en el momento** de la galería, la venta, la búsqueda por selfie y las **descargas, también de pedidos ya pagados** (el pedido la muestra como «retirada»); queda quién y cuándo. «Descartar» la deja publicada. El panel del álbum marca la foto como «Retirada».
- **Aviso** `/busqueda-por-selfie` (versión `2026-12-08`): borrador «sujeto a revisión legal» ([docs/legal/busqueda-por-selfie.md](docs/legal/busqueda-por-selfie.md)); el proveedor y el país dicen «POR COMPLETAR».
- **Decisiones pendientes del dueño:** si se usa y con qué proveedor y región (los datos salen del país), la revisión legal, el plazo de 90 días, el umbral, el límite por hora, el máximo de resultados, la política de menores y cuánto se guardan los registros de búsquedas y borrados.

## Ventas, ganancias y paneles de fotos (Web y Backend, Bloque E4)

- **Libro de ganancias** (`photo_ledger_entries`): cada pedido pagado deja, en la misma sentencia que lo marca pagado, un movimiento de **venta** con la venta bruta, la comisión de Minka (con el porcentaje del pedido) y el neto del fotógrafo, copiados del pedido: no se recalculan si cambia la comisión. La migración copia una vez los pedidos que ya estaban pagados. Los movimientos no se editan ni se borran. El saldo es la suma de los netos.
- **Liquidaciones a mano** (super administrador, `/dashboard/liquidaciones`): cada fotógrafo con su venta bruta, neto, lo liquidado, su **saldo por liquidar** (los que tienen saldo primero) y su última liquidación; «Registrar liquidación» anota monto, día de la transferencia (no futuro, hora de Perú) y referencia, y el saldo baja. **Minka no paga sola**: la transferencia se hace por fuera. El monto no puede pasar del saldo; la API bloquea el saldo del fotógrafo para que dos liquidaciones a la vez no lo pasen. Una liquidación no se edita ni se borra. Desde el nombre del fotógrafo se abre su libro (`/dashboard/liquidaciones/{id}`), con quién registró cada liquidación.
- **Ganancias del fotógrafo** (`/dashboard/ganancias`): saldo por liquidar, venta bruta, comisión de Minka y neto; ventas por álbum, por mes (hora de Perú, con lo liquidado en el mes) y sus liquidaciones (sin el nombre de quién las registró). «Descargar movimientos (CSV)» baja todos los movimientos (fecha, tipo, código del pedido, evento, álbum, venta bruta, comisión, neto y referencia) sin datos de compradores.
- **Panel del fotógrafo** (Inicio): fotos publicadas y subidas, vistas de sus álbumes, búsquedas por dorsal y por selfie (**solo conteos**), pedidos pagados, venta bruta, neto y saldo, y una tabla por álbum.
- **Vistas y búsquedas por dorsal**: la API cuenta por álbum y por día (`album_daily_stats`) cada vez que se pide la primera página de fotos del álbum público (una vista) y, si fue con dorsal, una búsqueda por dorsal. No guarda IP, dorsal ni quién lo vio; las páginas siguientes no cuentan. Las búsquedas por selfie salen de `face_searches` (sin las frenadas por el límite).
- **Organizador, por evento** (Resumen del evento): «Fotos del evento» con cada álbum, su fotógrafo, estado, fotos publicadas, pedidos y ventas totales, **sin datos de compradores**, y el botón «Ocultar» o «Mostrar» el álbum.
- **Super administrador** (Inicio): fotógrafos activos, álbumes y fotos publicados, ventas de fotos, comisión de Minka, neto de los fotógrafos, lo liquidado, lo que falta liquidar y los reclamos de retiro pendientes, con enlaces a Liquidaciones y a Reclamos de fotos.
- **Reglas de dinero** en `@minka/rules` (`photo-earnings.ts`): saldo, montos en céntimos, lectura del monto («150,50»), revisión de la liquidación y el momento que se guarda (mediodía en Perú del día de la transferencia). Todas las cifras salen de consultas agregadas en SQL.
- **Decisiones pendientes del dueño:** la comisión (10 % por defecto, `MINKA_PHOTO_COMMISSION_PERCENT`), cada cuánto y cómo se liquida a los fotógrafos, si hay un monto mínimo para liquidar, cómo se corrige una liquidación mal anotada (hoy no se puede) y qué pasa con la venta de una foto que se retira después de pagada (hoy el movimiento queda y no hay reembolso).

## Endpoints

| Endpoint | Acceso y comportamiento |
| --- | --- |
| `POST /api/auth/register` | Público. Cuerpo `{ name, email, password, legalVersion }`. Crea una cuenta de deportista (rol `athlete`), guarda la aceptación de los textos legales e inicia su sesión. 400 sin `legalVersion` o con una versión que no es la vigente. |
| `POST /api/auth/login` | Público. Valida credenciales y devuelve una sesión con el rol. |
| `GET /api/health` | Público, sin datos personales. 200 si PostgreSQL contesta y el almacenamiento de archivos acepta escrituras; 503 con el componente caído. Lo usa el `HEALTHCHECK` de la imagen. |
| `GET /health` (web) | Público. 200 `{ status: 'ok' }` sin consultar la API; chequeo del contenedor de la web. |
| `GET /api/auth/me` | Sesión activa. Devuelve la cuenta autenticada, con `hasPassword` (`false` si se creó con una red social) y `legalVersion` (última versión aceptada de los textos legales, o `null`). |
| `POST /api/legal/acceptance` | Sesión activa. Cuerpo `{ legalVersion }`. Acepta la versión vigente de los términos y la privacidad (contexto `renewal`). 204; 400 si no es la vigente. |
| `POST /api/complaints` | Público, 10 por hora por IP de cliente. Una hoja del Libro de Reclamaciones (`kind` `claim` o `grievance`, `fullName`, `documentType`, `documentNumber`, `address`, `phone`, `email`, `minor?`, `guardianName?`, `service`, `amount?`, `detail`, `request`). 201 `{ id, code, createdAt, receiptSent }`; 400 con `errors` por campo; 429. |
| `GET /api/complaints?limit=&offset=` | Super administrador. Hojas del libro, las más recientes primero (50 por defecto, hasta 100): `{ items, total }`. |
| `GET /api/auth/oauth/providers` | Público. Proveedores habilitados: `[{ id, name }]`, con `id` en `google`, `facebook`, `apple`, `strava`. |
| `GET /api/auth/oauth/{provider}/authorization-url?redirectUri=&state=&codeChallenge=` | Público (lo usa el servidor de la web). Responde `{ url }` del proveedor. `codeChallenge` (PKCE S256) es obligatorio para Google y Facebook. 400 datos inválidos, retorno no permitido o falta PKCE; 404 proveedor desconocido o sin credenciales. |
| `POST /api/auth/oauth/{provider}` | Público (servidor de la web). Cuerpo `{ code, redirectUri, codeVerifier?, user? }` (`user`, solo Apple). 200 con la misma sesión que `/login`; 202 `{ signupToken, expiresAt, provider, name? }` si falta el correo; 400 datos, retorno o PKCE; 401 el proveedor rechazó el código; 403 cuenta desactivada; 404 proveedor; 409 correo en uso que no se puede vincular (la cuenta tiene contraseña, su correo no lo probó un proveedor, no es de deportista o el proveedor que llega no lo comprobó); 429 límite; 502 el proveedor no respondió. |
| `POST /api/auth/oauth/sign-up` | Público (servidor de la web). Cuerpo `{ signupToken, email, name, legalVersion }`. 201 con la sesión de la cuenta nueva y la aceptación guardada; 400 datos o sin la versión vigente de los textos legales; 403 cuenta vinculada desactivada; 409 correo registrado o reservado; 410 registro vencido o ya usado; 429 límite. |
| `POST /api/auth/password-reset` | Público. Cuerpo `{ email }`. Siempre 202 `{ message }` con el mismo texto, sin esperar el envío; si la cuenta existe, está activa y tiene contraseña, envía el enlace de 1 hora. 400 correo inválido; 429 más de 10 por minuto desde la misma IP de cliente. Por correo, más de 3 por hora no envían nada. |
| `POST /api/auth/password-reset/check` | Público, con límite. Cuerpo `{ token }`. 200 `{ email }`; 404 no válido o reemplazado; 409 ya usado; 410 vencido; 403 cuenta desactivada. No usa el enlace. |
| `POST /api/auth/password-reset/confirm` | Público, con límite. Cuerpo `{ token, password }`. 204: contraseña cambiada y todas las sesiones cerradas. 400 contraseña fuera de la regla; 404, 409, 410 y 403 como `check`. |
| `POST /api/auth/logout` | Token Bearer. Revoca la sesión. |
| `PUT /api/auth/password` | Sesión activa. Cambia la contraseña con `{ currentPassword, newPassword }` y cierra las demás sesiones de la cuenta. 204 si se cambió; 400 si la actual no es correcta, la nueva no cumple la regla, es igual a la actual o la cuenta no tiene contraseña (creada con una red social); 429 si se supera el límite de intentos. |
| `GET /api/dashboard/stats?period=30\|ano\|todo` | Sesión activa. Eventos, organizadores con eventos y ciudades con eventos del periodo y del anterior (`{ current, previous }`; `previous` es `null` en `todo`). Super administrador: todos los eventos y `incompleteProfiles`; organizador: sus eventos; deportista: eventos publicados. Un periodo desconocido se toma como `30`. |
| `GET /api/dashboard` | Sesión activa. Devuelve la cuenta y los datos asignados al rol. Conserva la clave `races` para clientes existentes e incluye eventos de todas las disciplinas. El organizador recibe solo los suyos, en cualquier estado. En `users` (super admin), los organizadores que no eligieron su contraseña traen `invitationExpiresAt`. |
| `GET /api/users` y `GET /api/users/{id}` | Super administrador. Devuelven cuentas. |
| `POST /api/users/organizers` | Super administrador. Cuerpo `{ name, email }` (ya no acepta `password`: 400). Crea la cuenta sin contraseña y envía la invitación. 201 con la cuenta e `invitation: { expiresAt, sent }`; 409 correo registrado o reservado. |
| `POST /api/users/photographers` | Super administrador. Cuerpo `{ name, email }`. Crea la cuenta de fotógrafo sin contraseña y envía la invitación. 201 con la cuenta e `invitation: { expiresAt, sent }`; 409 correo registrado o reservado. |
| `POST /api/users/{id}/invitation` | Super administrador. Reenvía la invitación: enlace nuevo de 7 días que anula los anteriores. 200 `{ expiresAt, sent }`; 404 no existe; 409 no es de organizador ni de fotógrafo, o ya está activada. |
| `POST /api/auth/invitations/check` | Público, con límite de intentos. Cuerpo `{ token }`. 200 `{ name, email, role, expiresAt }` (`role`: `organizer` o `photographer`) si el enlace sirve; 404 no válido o reemplazado; 409 ya usado; 410 vencido; 403 cuenta desactivada. No usa el enlace. |
| `POST /api/auth/invitations/accept` | Público, con límite de intentos. Cuerpo `{ token, password, legalVersion }`. 200 con la misma sesión que `/login` y la aceptación guardada; 400 contraseña fuera de la regla o sin la versión vigente de los textos legales; 404, 409, 410 y 403 como `check`. Marca el enlace como usado y cierra las sesiones anteriores de la cuenta. |
| `POST /api/users/{id}/deactivate` y `POST /api/users/{id}/activate` | Super administrador. Desactivan o reactivan la cuenta de un organizador o un fotógrafo; las dos cierran sus sesiones. Responden la cuenta, con `deactivatedAt` si quedó desactivada. 404 si no existe, 409 si no es de organizador. Una cuenta desactivada recibe 403 al iniciar sesión. |
| `GET /api/users/{id}/organizer-profile` | Super administrador. Perfil de un organizador, o los valores iniciales de su cuenta si nunca lo guardó. 404 si la cuenta no es de organizador. |
| `PUT /api/users/{id}/organizer-profile` | Super administrador. Guarda el perfil de un organizador; mismo cuerpo que `/me/profile`. 404 si la cuenta no es de organizador. |
| `GET /api/users/organizers/me/profile/history` | Organizador autenticado. Historial de cambios de su perfil, del más reciente al más antiguo, por páginas: `?cursor=&limit=` (20 por defecto, máximo 50). Responde `{ items, nextCursor }`; `nextCursor` es `null` en la última página. 400 si el cursor o el tamaño son inválidos. |
| `GET /api/users/{id}/organizer-profile/history` | Super administrador. Historial del perfil de un organizador, con la misma paginación. 404 si la cuenta no es de organizador. |
| `GET /api/photographers/me/profile`, `PUT /api/photographers/me/profile` | Fotógrafo. Su perfil con los datos de cobro. El `PUT` recibe `displayName` (obligatorio), los opcionales (`null` borra, ausente conserva) y `logoDataUrl` (PNG o JPEG en data URL, `null` lo quita). 400 datos o imagen inválidos. |
| `GET /api/photographers/{id}/profile` | Super administrador. El perfil de un fotógrafo con sus datos de cobro. 404 si no es fotógrafo. |
| `GET /api/photographers/{id}` | Público. Página del fotógrafo sin datos de cobro, con sus álbumes publicados que tienen fotos listas. 404 si no existe, no es fotógrafo o está desactivado. |
| `GET /api/photographers/{id}/logo` | Público. Foto o logo, con caché larga (la URL lleva `?v=`). 404 si no tiene o está desactivado. |
| `GET /api/albums` | Fotógrafo (los suyos), organizador (los de sus eventos) o super administrador (todos). Cada álbum con su evento, fotógrafo, fotos por estado, `state` (`draft`, `published`, `hidden`) y `can: { edit, moderate }`. |
| `POST /api/albums` | Fotógrafo. Cuerpo `{ eventId, title?, pricePerPhoto, packagePrice?, faceSearchEnabled? }`. 201 en borrador; 400 precios inválidos; 409 el evento no está publicado o la selfie está bloqueada (evento con menores, vencida o sin servicio; con `message`); 403 otro rol. |
| `GET /api/albums/{id}`, `PATCH /api/albums/{id}` | Ver: su fotógrafo, el organizador del evento o el super administrador (otro: 404). Cambiar título, precios o búsqueda por selfie: solo su fotógrafo (403 a quien modera). El álbum trae `faceSearch: { status, minors, indexedPhotos, deleteAt, retentionDays, deletedAt }` y `photos.hidden`. Encender la selfie bloqueada: 409; apagarla borra sus datos faciales. |
| `POST /api/albums/{id}/publish`, `POST /api/albums/{id}/unpublish` | Su fotógrafo. Publicar: 409 sin fotos listas o con el evento sin publicar. Despublicar lo devuelve a borrador. |
| `POST /api/albums/{id}/hide`, `POST /api/albums/{id}/show` | Organizador del evento o super administrador. Ocultan o vuelven a mostrar el álbum (guarda quién y cuándo); nunca lo borran. 403 al fotógrafo. |
| `GET /api/albums/{id}/photos?offset=&limit=&status=` | Quien ve el álbum. Fotos más recientes primero (60 por defecto, hasta 120): `{ items, total }` con estado y error. |
| `POST /api/albums/{id}/photos` | Su fotógrafo. Multipart con `photo` (JPEG, PNG o WebP por su contenido, hasta 25 MB). 201 «Procesando»; 400 vacía u otro formato; 413 muy pesada; 404 álbum ajeno. |
| `DELETE /api/albums/{id}/photos/{photoId}` | Su fotógrafo. 204; borra la fila y sus archivos. |
| `GET /api/albums/{id}/photos/{photoId}/thumb` | Quien ve el álbum, también en borrador. Miniatura con marca de agua, caché privada. |
| `GET /api/photos/{id}/thumb`, `GET /api/photos/{id}/preview` | Público, solo de álbumes publicados, sin ocultar, de un fotógrafo activo y en un evento visible (si no, 404). Miniatura y vista previa con marca de agua; la original nunca se sirve. |
| `GET /api/albums/{id}/photos/{photoId}/preview` | Quien ve el álbum. Vista previa con marca de agua para el panel (etiquetar dorsales), caché privada. |
| `PUT /api/albums/{id}/photos/{photoId}/bibs` | Su fotógrafo, en fotos listas. Cuerpo `{ bibs: string[] }` (hasta 20). Reemplaza los dorsales (también los sugeridos), los deja confirmados y marca la foto como revisada. 200 con la foto; 400 dorsal inválido; 403 quien modera; 404; 409 la foto no está lista. `GET /api/albums/{id}/photos` suma `review=pending` (fotos listas sin revisar) y cada foto trae `bibs: [{ bib, source }]` y `bibsCheckedAt`; cada álbum trae `sales: { orders, total }` (pedidos pagados). `DELETE` de una foto en un pedido responde 409. |
| `GET /api/events/{eventId}/photo-albums?bib=` | Público. Álbumes publicados del evento con fotos listas; con `bib`, cada uno con `matches` (fotos con ese dorsal confirmado). 400 dorsal inválido. |
| `GET /api/photo-albums/{id}` y `GET /api/photo-albums/{id}/photos?offset=&limit=&bib=` | Público. El álbum (evento, fotógrafo, precios) y sus fotos listas por páginas (60 por defecto), `{ items, total }`, filtradas por dorsal confirmado si se pide. 400 dorsal inválido; 404 no publicado, oculto o de una cuenta desactivada. |
| `POST /api/photo-orders` | Público, 10 por minuto por IP. Cuerpo `{ albumId, kind: photos\|package, photoIds?, bib?, faceMatch?, buyerName, buyerEmail, termsVersion }` (`faceMatch`: el `matchToken` de una búsqueda por selfie, en lugar de `bib`). 201 `{ order, accessToken }` (pendiente) y envía el correo con el enlace al pedido. 400 comprador inválido (`errors`), sin términos vigentes, fotos que no son del álbum (o retiradas) o `faceMatch` inválido; 404 álbum no público; 409 sin paquete o dorsal sin fotos; 410 la búsqueda por selfie venció; 429. |
| `GET /api/photo-orders/{id}` | Comprador, con la cabecera `X-Order-Token`. El pedido con sus fotos y, si está pagado y vigente, el `downloadPath` firmado de cada una. 404 si no existe o la clave no es la suya. |
| `GET /api/photo-orders?status=&offset=&limit=` | Super administrador. Todos los pedidos con comprador, total, comisión y estado, y `simulatedPayments`. |
| `POST /api/photo-orders/{id}/simulated-payment` | Super administrador, solo con `MINKA_PAYMENT_PROVIDER=simulated` fuera de producción. Cuerpo `{ outcome: paid\|cancelled }`. 200 con el pedido (al pagar, envía las descargas); 404 sin pagos simulados o no existe; 409 ya no está pendiente. |
| `GET /api/photo-orders/{id}/photos/{photoId}/download?expires=&signature=` | Público con enlace firmado. La original como adjunto JPEG. 403 enlace inválido o pedido sin pagar; 410 vencido o foto retirada (el mensaje lo distingue); 429 llegó a 10 descargas. Registra cada intento. Cada foto del pedido trae `removed`. |
| `POST /api/photo-albums/{id}/face-search` | Público. Multipart con `selfie` (JPEG, PNG o WebP de hasta 10 MB) y `consentVersion` (la vigente). 200 `{ items, total, matchToken, expiresAt }` con las fotos visibles parecidas (sin guardar la selfie). 400 sin aviso aceptado o la selfie no es una imagen; 404 álbum no público; 409 el álbum no tiene selfie, tiene menores o no hay servicio; 410 venció el plazo y los datos se borraron; 413; 422 sin rostro en la selfie; 429 límite por hora (5 por IP y álbum; 30 por IP en total). |
| `POST /api/photos/{id}/removal-requests` | Público, 5 cada 10 minutos por IP. Cuerpo `{ email, reason }`. 201 `{ message }` y avisa por correo al super administrador, al fotógrafo y a quien lo pide. 400 con `errors`; 404 la foto no es pública. |
| `GET /api/photo-removal-requests?status=&offset=&limit=` | Super administrador. Pedidos de retiro (pendientes primero) con la foto, el álbum, el evento y quién los atendió: `{ items, total, pending }`. |
| `POST /api/photo-removal-requests/{id}/hide`, `POST /api/photo-removal-requests/{id}/dismiss` | Super administrador. Ocultar la foto (deja de verse, venderse, buscarse y descargarse; sus rostros se borran en el momento del servicio de reconocimiento y de la base; guarda quién y cuándo y atiende los otros pedidos pendientes de esa foto) o descartar el pedido. 200 con el pedido; 404; 409 ya atendido. |
| `GET /api/metrics/photographer` | Fotógrafo. Panel: totales y cada álbum con fotos subidas y publicadas, vistas, búsquedas por dorsal y por selfie (conteos), pedidos pagados, venta bruta, comisión, neto y saldo. 403 otro rol. |
| `GET /api/photo-earnings?photographerId=` | Fotógrafo (el suyo) o super administrador (`photographerId` obligatorio). Saldo, totales, ventas por álbum y por mes (hora de Perú) y liquidaciones; al fotógrafo, sin quién las registró. 404 si el fotógrafo no existe, falta el id (super admin) o es de otro fotógrafo; 403 otro rol. |
| `GET /api/photo-earnings/entries?photographerId=` | Lo mismo para todos los movimientos (hasta 5000), para el CSV: ventas con código del pedido, liquidaciones con su referencia. Sin compradores. |
| `GET /api/events/{id}/photo-sales` | Organizador del evento o super administrador. Álbumes del evento con fotógrafo, estado, fotos publicadas, pedidos pagados y ventas totales; sin compradores. 403 otro organizador u otro rol; 404 el evento no existe. |
| `GET /api/metrics/photos` | Super administrador. Fotógrafos activos, álbumes, fotos, pedidos pagados, venta bruta, comisión de Minka, neto, liquidado y reclamos de retiro pendientes. |
| `GET /api/photo-payouts`, `POST /api/photo-payouts` | Super administrador. Ver: saldo de cada fotógrafo y las últimas 50 liquidaciones. Registrar: cuerpo `{ photographerId, amount, paidOn, reference }`; 201 con la liquidación; 400 monto, día o referencia inválidos o el monto pasa del saldo (`errors` por campo); 404 el fotógrafo no existe. |
| `GET /dashboard/reportes/ganancias-fotos?fotografo=` (web) | Route handler de la web: el CSV de movimientos del libro (el propio o, para el super administrador, el de `fotografo`). |
| `POST /eventos/{id}/fotos/{albumId}/selfie/buscar` (web) | Route handler de la web: pasa la selfie en flujo a la búsqueda de la API con la IP firmada del cliente, sin guardarla. |
| `GET /pedidos/{id}/acceso?clave=`, `GET /pedidos/{id}/fotos/{photoId}`, `GET /dashboard/fotos/{id}/vista-previa/{photoId}` (web) | Route handlers de la web: guardan el acceso al pedido en una cookie `httpOnly`, reenvían la descarga de la original en flujo (si falla, llevan a `/pedidos/descarga?motivo=`) y piden la vista previa del panel con la sesión. |
| `POST /dashboard/fotos/{id}/subir`, `GET /dashboard/fotos/{id}/miniaturas/{photoId}` (web) | Route handlers de la web: reenvían la foto en flujo y piden la miniatura del panel con el token de la sesión (cookie `httpOnly`). |
| `GET /api/organizers/{id}` | Público. Perfil público del organizador y sus eventos publicados que vienen. 404 si la cuenta no publica eventos o está desactivada. |
| `GET /api/organizers/{id}/logo` | Público. Logo PNG o JPG, con caché larga (la URL lleva `?v=`). 404 si no tiene logo o la cuenta está desactivada. |
| `GET /api/users/organizers/me/profile` | Organizador autenticado. Devuelve su perfil o los valores iniciales de su cuenta. |
| `PUT /api/users/organizers/me/profile` | Organizador autenticado. Guarda su perfil, con los datos de cobro opcionales `yape`, `yapeHolder` y `paymentNote` (omitirlos los conserva). El logo nuevo se envía en `logoDataUrl` (PNG o JPEG en data URL); omitirlo lo conserva y `null` lo quita. La respuesta, como la del `GET`, trae `logoUrl` (ruta versionada del logo) y ya no `logoDataUrl`. |
| `GET /api/events`, `GET /api/events/upcoming` y `GET /api/events/{id}` | Público. Consultan eventos publicados con horarios, lugares y modalidades (con `price`, `capacity` y `registrationDeadline` si los tienen), sin los de organizadores desactivados. `upcoming` incluye eventos futuros y en curso. `GET /api/events/{id}` suma `spotsLeft` en las modalidades con cupo. |
| `POST /api/events` | Organizador o super administrador. Crea y publica un evento con programación y modalidades opcionales. Si un cliente anterior omite la disciplina, se usa running. Cada modalidad acepta `includesMinors` (participantes menores de 18 años: bloquea la búsqueda por selfie); al editar, omitirlo conserva el valor guardado. |
| `PUT /api/events/{id}` | Su organizador o un super administrador. Reemplaza los datos del evento con el mismo cuerpo y las mismas validaciones que `POST /api/events`: un borrador en cualquier momento y uno publicado solo antes de que empiece. Sin `sport` o sin `description` conserva los actuales; una `description` vacía la borra. 400 datos inválidos, 403 evento de otro organizador, 404 no existe, 409 cancelado, ya empezó o ya terminó. |
| `POST /api/events/{id}/registrations` | Sesión de deportista. Cuerpo `{ modalityId, fullName, documentType (dni\|ce\|passport), documentNumber, phone, birthDate, emergencyContactName, emergencyContactPhone, legalVersion }`. 201 `{ registration, payment }`: gratis `confirmed`; con precio `pending` y `payment` con los datos de cobro del organizador (o `null`). Guarda la aceptación de los textos legales con la inscripción. 400 datos inválidos (`errors` por campo) o sin la versión vigente de los textos legales; 403 no es deportista; 404 evento no publicado o modalidad inexistente; 409 ya inscrito, sin precio, cerrada o sin cupos. |
| `GET /api/events/{id}/registrations/mine` | Sesión activa. Mis inscripciones en el evento y, si alguna está pendiente, los datos de cobro. |
| `GET /api/events/{id}/registrations` | Su organizador o un super administrador. `{ summary: { registered, confirmed, pending, confirmedIncome }, registrations }`. 403 de otro organizador; 404. |
| `POST /api/registrations/{id}/confirm` y `/cancel` | Su organizador o un super administrador. Confirmar: pendiente → confirmada (409 si es de una orden: se confirma la orden). Cancelar: pendiente o confirmada → cancelada (libera el cupo). 200 con la inscripción; 403; 404; 409 no está pendiente o ya estaba cancelada. |
| `GET /api/events/{id}/metrics` | Su organizador o un super administrador. Solo cifras: `{ event, totals, modalities, daily }`. `totals` y cada modalidad traen `registered`, `confirmed`, `pending`, `cancelled`, `confirmedIncome` y `pendingIncome` (soles); cada modalidad, `capacity`, `left`, `percent` (cupo usado, `null` sin cupo), `share` (parte de los inscritos) y `removed`; `daily`, `[{ day, count }]` en hora de Perú con los días sin inscripciones en 0. 403 otro organizador o deportista; 404. |
| `GET /api/metrics/organizer` | Organizador. Sus cifras: `{ month, totals, confirmedIncomeMonth, upcoming (hasta 5), pendingEvents (hasta 10) }`. 403 otro rol. |
| `GET /api/metrics/platform` | Super administrador. `{ activeOrganizers, publishedEvents, totals, ranking }` (los 10 eventos con más inscritos: título, fecha, ciudad, estado, inscritos, confirmados y cupo). Sin datos personales. 403 otro rol. |
| `GET /api/metrics/income?by=event\|month` | Organizador (solo sus eventos) o super administrador (todos). `by=event`: `{ by, events }` con las seis cifras de cada evento; `by=month`: `{ by, months: [{ month, confirmed, confirmedIncome }] }` por mes de confirmación. Por defecto `event`. 403 deportista. |
| `POST /api/events/{id}/publish` | Su organizador o un super administrador. Publica un borrador que todavía no empezó. 200 con el evento; 403 de otro organizador; 404; 409 ya publicado, cancelado, terminado o con la fecha de inicio pasada. |
| `POST /api/events/{id}/unpublish` | Su organizador o un super administrador. Vuelve a borrador un evento publicado que todavía no empezó. 200 con el evento; 403; 404; 409 ya en borrador, cancelado, empezado o terminado. |
| `POST /api/events/{id}/cancel` | Su organizador o un super administrador. Marca el evento como `cancelled` sin borrarlo, mientras no haya terminado. Responde el evento. 403 evento de otro organizador, 404 no existe, 409 ya cancelado o ya terminado. |
| `GET /api/athlete/profile` y `PATCH /api/athlete/profile` | Sesión de deportista. Mi perfil (se crea al primer uso) con `completion` y `missingForRegistration`; el `PATCH` guarda solo los campos enviados. 400 con `errors` por campo (incluida la edad: la cuenta propia es de 18 años o más). |
| `POST /api/athlete/profile/onboarding` | Sesión de deportista. Marca la bienvenida como vista. 204. |
| `PUT /api/athlete/profiles/{id}/health` y `DELETE` | Mi perfil o el de una persona a mi cargo. Cuerpo `{ consentVersion, bloodType?, allergies?, conditions?, medications?, insurance? }`; 400 sin la versión vigente del consentimiento. `DELETE` retira el consentimiento y borra los datos (204). |
| `GET /api/athlete/dependents` y `POST` | Personas a mi cargo. `POST` con los datos del menor, `relationship` y `declarationVersion`: 201; 400 si es mayor de edad, faltan datos o la declaración no es la vigente; 409 si el documento ya está a cargo de otra persona. |
| `GET`, `PATCH` y `DELETE /api/athlete/dependents/{id}` | Uno de sus apoderados. `DELETE` lo quita de mi cargo (si nadie más lo tiene ni tiene inscripciones, se borra). 403 de otra cuenta. |
| `POST /api/athlete/dependents/{id}/guardians/invitations` | Apoderado principal. Cuerpo `{ email }`. Envía la invitación de 7 días: 201 `{ sent }`. 403 si no es el principal. |
| `DELETE /api/athlete/dependents/{id}/guardians/{userId}` | Apoderado principal. Quita a otro apoderado (204); 403 si no es el principal. |
| `GET /api/athlete/guardian-invitations/{token}` | Público. `{ firstName, inviterName, email, expiresAt }` (sin apellidos); 404 o 410 vencida o usada. |
| `POST /api/athlete/guardian-invitations/{token}/accept` | Sesión de deportista con el correo invitado. Cuerpo `{ relationship, declarationVersion }`. 200 con la ficha; 403 otra cuenta; 410. |
| `POST /api/registrations/{id}/cancel` (quien inscribió) | Sesión de quien inscribió, si el evento permite cancelar (`allowsCancellation`), no venció `cancellationDeadline` (o el inicio) y no recogió el kit. 200 con la inscripción; 403 de otra cuenta; 409 si ya estaba cancelada, el evento no lo permite, venció el plazo, ya recogió el kit o su pago está en revisión. Baja el total de su orden sin pagar. El organizador y el super administrador cancelan siempre. |
| `GET /api/notifications/mine` | Cualquier sesión. La campana: `{ unread, items }` con los 20 avisos más recientes de la cuenta (`kind` `event_reminder`, `payment_confirmed` o `payment_rejected`, `title`, `body`, `link`, `createdAt`, `readAt`). 401 sin sesión. |
| `POST /api/notifications/mine/read` | Cualquier sesión. Con `{ id }` marca ese aviso de la cuenta como leído; sin `id`, todos. 200 con la campana actualizada; 400 si `id` no es un UUID; el `id` de otra cuenta no cambia nada. |
| `GET /api/events/{id}/results` | Público, evento publicado o terminado. `{ eventId, title, date, modalities: [{ modalityId, modalityName, official, community }] }`: oficiales ordenados por puesto y tiempo y, aparte, los autodeclarados visibles con su puesto entre ellos. Cada fila: `id`, `position`, `name` (completo solo de adultos vinculados; si no, iniciales), `bib` (el de la inscripción si la fila vinculada no lo trae), `category`, `categoryPosition`, `timeMs` y `evidenceUrl` (nunca de un menor). 404 si no existe o no es público. |
| `GET /api/events/{id}/results/manage` | Su organizador o un super administrador. Todos los resultados (oficiales vinculados, por vincular y autodeclarados, incluidos los ocultos) y las inscripciones confirmadas para vincular a mano. 403; 404. |
| `POST /api/events/{id}/results` | Su organizador o un super administrador. `multipart/form-data` con `file` (CSV en UTF-8 o Windows-1252, hasta 1 MB) y `modalityId`. Reemplaza los oficiales de la modalidad: 201 `{ imported, linked, unlinked, problems: [{ line, message }] }`. 400 sin archivo, sin encabezados, vacío, muy grande o modalidad ajena; 403; 404. |
| `PUT /api/events/{id}/results/{resultId}/registration` | Su organizador o un super administrador. Cuerpo `{ registrationId }` (una inscripción confirmada de la misma modalidad; `null` desvincula). 200; 404 resultado o inscripción no encontrados; 409 si esa inscripción ya tiene un oficial. |
| `PUT /api/events/{id}/results/{resultId}/hidden` | Su organizador o un super administrador. Cuerpo `{ hidden }`. Oculta o vuelve a mostrar un autodeclarado. 200; 409 si es oficial. |
| `PUT /api/registrations/{id}/result` | Quien hizo la inscripción. Cuerpo `{ time, evidenceUrl }` (enlace `https` de Strava o Garmin Connect). Crea o cambia su tiempo autodeclarado: 200. 400 tiempo o enlace inválidos; 403 de otra cuenta; 404 si no hay una inscripción confirmada con ese id; 409 si el evento no empezó o la modalidad ya tiene oficiales. |
| `GET /api/event-results/mine` | Sesión de deportista. `{ results, officialModalityIds }`: los resultados (oficiales y autodeclarados) de las inscripciones que hizo la cuenta y las modalidades de esas inscripciones que ya tienen oficiales, para «Mis inscripciones». |
| `GET /api/athlete/passport` | Sesión de deportista. Mi pasaporte: `{ profileId, fullName, own, minor, disciplines, club, publicPassport, publicSlug, events, upcoming, bestTimes, declaredBests, achievements, photos }`. Cada evento con `registrationId`, `eventId`, `eventTitle`, `date`, `city`, `sport`, `modalityName`, `category`, `bib` y `results` (`source`, `timeMs`, puestos, `hidden`). `photos`: `{ photoId, albumId, eventId, eventTitle }` (miniatura en `GET /api/photos/{photoId}/thumb`). |
| `GET /api/athlete/dependents/{id}/passport` | Uno de sus apoderados vigentes. El pasaporte del menor (o el propio si el id es el de la cuenta). 404 si no existe o no está a cargo de la cuenta. |
| `GET /api/athletes/{slug}/passport` | Público, solo si un adulto encendió su pasaporte. `{ slug, fullName, disciplines, club, events, bestTimes, declaredBests, achievements }`, sin tiempos ocultos. Cada evento lleva solo título, fecha, ciudad, deporte, modalidad y tiempos (fuente, tiempo y puesto general), nunca dorsal, categoría ni inscripción; las marcas declaradas van sin su enlace de evidencia. Solo eventos de organizadores activos; nunca el de un menor. 404 si no existe, no es público o el `slug` no es válido. |
| `POST /api/events/{id}/orders` | Sesión de deportista. Cuerpo `{ participants: [{ profileId, modalityId, category?, overrides?, saveToProfile? }], legalVersion, guardianAuthorizationVersion? }`. Una orden con el total: 201 `{ order, payment }` (gratis: confirmada). 400 con `problems` por participante (edad, sexo, datos, autorización, cupo); 409 si alguien ya está inscrito en esa modalidad. |
| `GET /api/registration-orders/mine` | Sesión activa. Mis órdenes con el evento, las inscripciones, los datos de cobro y `kitToken` de las confirmadas. |
| `GET /api/registration-orders/{id}` | Quien la hizo, el organizador del evento o un super administrador. |
| `POST /api/registration-orders/{id}/payment-proof` | Quien hizo la orden. `multipart/form-data` con `file` (JPEG, PNG o WebP, hasta 5 MB) y `operationNumber?`. Pendiente o rechazada → en revisión. 404 de otra cuenta; 409 en otro estado; 413; 415. |
| `GET /api/registration-orders/{id}/payment-proof` | Quien la hizo, el organizador o un super administrador. La imagen, `Cache-Control: private, no-store`. |
| `POST /api/registration-orders/{id}/confirm` y `/reject` | Organizador del evento o super administrador, con la orden en revisión. Confirmar confirma todas sus inscripciones; rechazar pide `{ reason }` (5 a 300 caracteres). Avisan por correo. 400, 403, 409. |
| `GET /api/events/{id}/orders` | Organizador del evento o super administrador. Órdenes con quién inscribió e inscripciones, sin salud. |
| `GET /api/registrations/{id}/calendar` | Quien inscribió o su participante. `text/calendar` sin datos personales; 404 de otra cuenta. |
| `GET /api/events/{id}/registrations/{registrationId}/emergency` | Organizador del evento o super administrador. Contacto de emergencia y salud (si hay consentimiento); registra la consulta. 403; 404. |
| `GET /api/events/{id}/kits` | Organizador del evento o super administrador. Inscripciones activas con lo mínimo para el kit (nombre, modalidad, categoría, talla, dorsal, estado, entrega) y `{ delivered, confirmed }`. 403; 404. |
| `GET /api/events/{id}/kits/{code}` | Ídem. Busca por el código del QR (o la URL que abre el QR). 400 código mal formado; 404 si no es de una inscripción activa del evento. |
| `POST /api/events/{id}/kits/{code}/delivery` | Ídem. Cuerpo `{ deliveredTo? }` (hasta 120 caracteres). 200 con la inscripción; 409 si no está confirmada o ya se entregó. |
| `PUT /api/events/{id}/registrations/{registrationId}/bib` | Ídem. Cuerpo `{ bib }` (`null` o vacío lo quita). 200 `{ bib }`; 400 dorsal no válido; 409 si otra inscripción del evento lo tiene. |
| `POST /api/events/{id}/bibs` | Ídem. Cuerpo `{ modalityId, start? }`. Numera las inscripciones activas sin dorsal de la modalidad. 200 `{ assigned }`; 400 modalidad o número inicial no válidos. |
| `GET /api/saved-events`, `GET /api/saved-events/ids`, `POST` y `DELETE /api/events/{id}/saved` | Sesión activa. Eventos guardados (publicados) o sus IDs; guardar y quitar son idempotentes (204). |
