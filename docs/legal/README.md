# Textos legales de Runkay: qué falta

Estado al 2026-12-25. Los textos de `/terminos`, `/privacidad` y el Libro de Reclamaciones (`/libro-de-reclamaciones`) son **borradores escritos a partir del código**, no por un abogado. Ninguna línea de este archivo afirma que Runkay ya cumple una norma: es la lista de lo que hay que revisar y tramitar.

- Contenido de las páginas: `runkay-web/src/presentation/components/product/legal/` (`TermsSections`, `PrivacySections`, `PhotoPurchaseSections`, `FaceSearchSections`).
- Versión aceptada por cada cuenta: `LEGAL_VERSION` en `packages/rules/src/legal.ts`. **Cada cambio de texto que se publique debe subir esa versión (con la fecha)**: así las cuentas aceptan la nueva antes de seguir.
- Datos de la empresa: variables `RUNKAY_COMPANY_LEGAL_NAME`, `RUNKAY_COMPANY_RUC`, `RUNKAY_COMPANY_ADDRESS` y `RUNKAY_PRIVACY_EMAIL` (backend y web). Sin ellas, las páginas dicen «POR COMPLETAR».

## Texts adapted from Pukyu Labs (2026-12-25, version `2026-12-25`)

- The owner asked to adapt the texts already published by Pukyu Labs, whose product Runkay is. The terms and the privacy policy were rewritten and shortened; they now cover clubs, academies, photographers, signed documents, kit staff, the providers outside Peru and the deadlines to answer requests about personal data.
- Runkay is run by the owner as a natural person under the trade name Pukyu Labs, with the same RUC, address and e-mail. They go only in the `RUNKAY_COMPANY_*` and `RUNKAY_PRIVACY_EMAIL` variables, never in the code; the label is «Nombre o razón social».
- `PHOTO_PURCHASE_TERMS_VERSION` and `FACE_SEARCH_CONSENT_VERSION` also went to `2026-12-25`. If the texts go out on another day, change the three versions to that day.
- The complaints book asks a minor's guardian for their address, phone and e-mail, and lets the person choose the reply by e-mail or by letter.
- **Still «POR COMPLETAR» on the pages:** the registered personal-data banks and their codes, the country of Cloudflare R2 and of Amazon Rekognition, the logs the providers keep, and how long registrations, signed documents and payment screenshots are kept.
- [ ] For the lawyer: Runkay's role towards the organizer, consent for minors and for health data, the registration of the international transfer, the limits of liability (section 8 of the terms), refunds of photos, and whether a data protection officer is needed.

## Rename to Runkay (2026-12-20, version `2026-12-20`)

- The product is now called **Runkay**. The product's previous name was replaced in these drafts, in the in-app texts that come from `@runkay/rules` (`BRAND_NAME`) and in the legal pages of the web. Nothing else in the terms or the privacy policy changed.
- `LEGAL_VERSION` went from `2026-12-16` to `2026-12-20`: every account (demo accounts included) accepts the terms and the privacy policy again before going on.
- The company's legal name, RUC, address and privacy e-mail still come from the `RUNKAY_COMPANY_*` and `RUNKAY_PRIVACY_EMAIL` variables and say «POR COMPLETAR» until the owner sets them.
- The guardian declaration and the health data consent name the product, so `GUARDIAN_CONSENT_VERSION` and `HEALTH_CONSENT_VERSION` also went to `2026-12-20` (the API refuses an older version: an old app build must be updated before adding a minor or saving health data). `PARTICIPATION_AUTHORIZATION_VERSION` did not change (its text does not name the product).
- [ ] For the lawyer: confirm that the rename only needs the new versions (no extra notice), and whether `FACE_SEARCH_CONSENT_VERSION` and `PHOTO_PURCHASE_TERMS_VERSION` should change if their web texts name the product.

## 1. Para que lo revise un abogado

### Términos de compra de fotos (Bloque E2)

- [ ] Borrador en [terminos-compra-fotos.md](photo-purchase-terms.md) y en `/terminos-de-compra-de-fotos` (versión `PHOTO_PURCHASE_TERMS_VERSION`). Revisar el alcance de «uso personal», devoluciones de contenido digital, si Runkay vende o intermedia y quién emite el comprobante. Medios de pago y devoluciones tienen texto desde el 2026-12-25, por revisar.

### Búsqueda por selfie y pedidos de retiro (Bloque E3)

- [ ] Borrador en [busqueda-por-selfie.md](selfie-search.md) y en `/busqueda-por-selfie` (versión `FACE_SEARCH_CONSENT_VERSION`). Datos biométricos, transferencia internacional al proveedor de reconocimiento (Amazon Rekognition; país «POR COMPLETAR»), plazo de 90 días, menores y personas fotografiadas que no aceptaron nada. Detalle de qué se guarda y dónde en [docs/operations/deployment.md](../operations/deployment.md#selfie-search-and-facial-data).
- [ ] La política de privacidad dice hoy que no se usa reconocimiento facial: es cierto mientras `RUNKAY_FACE_SEARCH` esté apagada en producción. Antes de encenderla, cambiar el texto y subir `LEGAL_VERSION`.

### Documentos firmados (cobros-firmas, bloque D, 2026-12-17)

- [ ] Borrador en [documentos-firmados.md](signed-documents.md), **pendiente de revisión legal**: finalidad, quién firma (adulto o apoderado de un menor), evidencia de la hoja de firmas, versiones, quién ve cada PDF, verificación pública con iniciales y la propuesta de conservación (hoy no se borra nada). Los textos de la plataforma dicen siempre «firma electrónica», nunca «firma digital».
- [ ] Revisar si la evidencia (código de un solo uso por correo o WhatsApp, IP, dispositivo, huellas SHA-256) basta frente a la Ley 27269 y su reglamento y al Código Civil (artículos 141 y 141-A).
- [ ] Decidir el plazo de conservación (propuesta: 2 años después del evento, o 10) y si al vencer se dejan solo la huella y el código.
- [ ] `LEGAL_VERSION` **no se subió** con este bloque: los términos y la privacidad vigentes no cambiaron de texto (subirla obligaría a todas las cuentas, también las de la demo del 19, a aceptar otra vez). Cuando el abogado apruebe el texto, se agrega a `/privacidad` y se sube la versión con la fecha.

### Demo del deportista: perfil, menores a cargo, salud y pagos por Yape (2026-12-16, versión `2026-12-16`)

- [ ] **Menores sin cuenta propia (menos de 18 años):** el apoderado los agrega con una declaración versionada (`GUARDIAN_CONSENT_VERSION`, texto en `guardianDeclarationText` de `packages/rules/src/athletes.ts`). Revisar si una declaración con casilla basta como acreditación de patria potestad o tutela, sobre todo para menores de 14 años, y qué hacer si dos apoderados no están de acuerdo.
- [ ] **Varios apoderados:** el principal invita a otro por correo y puede quitarlo. Revisar si el segundo apoderado debe dar su propia declaración (hoy sí la da al aceptar) y si el principal puede quitar a otro padre o madre sin más.
- [ ] **Autorización de participación por evento** (`PARTICIPATION_AUTHORIZATION_VERSION`, `participationAuthorizationText`): texto genérico de Runkay o el del organizador (`guardianAuthorizationText` del evento). Revisar el contenido mínimo (riesgos, aptitud física, uso de imagen) y quién responde por él.
- [ ] **Datos de salud (dato sensible, Ley 29733):** opcionales, con consentimiento aparte y versionado (`HEALTH_CONSENT_VERSION`, `healthConsentText`), retirables desde el perfil (al retirarlo se borran). Solo los ve el organizador del evento (o un super administrador) en la vista de emergencia, con registro de cada consulta; no van en el CSV ni los ve el personal de kits. Revisar la base legal, si el consentimiento escrito con casilla es suficiente para datos sensibles, el plazo de conservación del registro de consultas y si el organizador debe firmar un encargo de tratamiento.
- [ ] **Contacto de emergencia de una persona menor y sus datos de salud** los entrega el apoderado: revisar cómo se informa al contacto.
- [ ] **Captura del pago por Yape:** imagen privada (JPEG, PNG o WebP, hasta 5 MB) que ven el deportista y el organizador. Revisar cuánto tiempo se conserva y si contiene datos de terceros (nombre del titular del Yape del pagador).
- [ ] **Al cumplir 18 años** el perfil sigue a cargo del apoderado con un aviso (el traspaso a una cuenta propia aún no existe). Definir el traspaso y qué pasa con el historial.
- [ ] **Pasaporte deportivo y pasaporte público del adulto** (`/deportistas/{slug}`): privado por defecto; solo un adulto lo activa y lo apaga desde su perfil. Muestra nombre, deportes, club, historial con tiempos y puestos generales, mejores tiempos, marcas declaradas y logros; nunca documento, edad, contacto, salud, ubicación, dorsal, fotos, enlaces de actividades ni personas a cargo, y lleva `noindex`. Revisar si basta el interruptor como consentimiento para publicar (o hace falta una casilla con versión), si el nombre completo debe poder ocultarse y qué pasa con lo ya indexado o copiado cuando la persona lo apaga. Los menores nunca tienen pasaporte público.
- [ ] **Inscribir a otra persona adulta sin cuenta** (fase 3b): quien inscribe da nombre, documento, fecha de nacimiento, celular y correo de un tercero y declara que tiene su autorización; Runkay le escribe solo para enviarle el enlace de un solo uso (30 días) con el que reclama su inscripción. Revisar si esa declaración basta como base para tratar los datos del tercero hasta que reclame, qué se le debe informar en el correo y cuánto se conservan sus datos si nunca reclama. Lo mismo para la invitación a tener su cuenta que el apoderado envía a quien cumplió 18.
- [ ] **Publicación de resultados** (`/eventos/{id}/resultados`, pública): nombre completo solo de un adulto vinculado a su inscripción; menores y filas sin vincular con iniciales (las filas sin vincular son personas que pueden no estar en Runkay y no aceptaron nuestros términos: el organizador sube su CSV). Tiempos autodeclarados marcados «No oficial», que el organizador puede ocultar. Revisar la base legal para publicar resultados con nombre, si el organizador debe informarlo en su reglamento, si una persona puede pedir que su nombre salga con iniciales y quién responde por los datos del CSV que sube el organizador.
- [ ] **Fotos compradas en el pasaporte:** se muestran en el pasaporte de la persona cuyo dorsal aparece, solo a la cuenta que las compró (también las de un menor, a su apoderado comprador). Revisar si hace falta avisar a la persona fotografiada.

### Términos y condiciones

- [ ] Que el rol de Runkay quede bien descrito: intermediario entre deportistas y organizadores, que no organiza eventos ni cobra. Revisar si esa descripción basta para limitar la responsabilidad de Runkay frente a un evento que falla, cambia o se cancela.
- [ ] Límites de responsabilidad y disponibilidad del servicio en beta (sección 8, con texto por revisar).
- [ ] Inscripciones hechas por otra persona y **personas menores de edad**: desde la versión `2026-12-16` los menores se inscriben desde «Personas a mi cargo» (ver la sección de la demo del deportista). El formulario antiguo, en el que una cuenta adulta escribía los datos de cualquier participante, dejó de usarse en la web.
- [ ] Obligaciones del organizador sobre los datos de sus inscritos (los ve y los descarga en CSV). Evaluar si hace falta un contrato o una cláusula de encargo de tratamiento entre Runkay y cada organizador.
- [ ] Devoluciones: el texto dice que se piden al organizador porque Runkay no recibe el dinero. Confirmar que eso es suficiente frente al Código de Protección y Defensa del Consumidor.
- [ ] Ley aplicable y jurisdicción (sección 10: leyes del Perú, sin jurisdicción).
- [ ] Cómo se avisan los cambios de los términos (hoy: nueva versión con fecha y aceptación obligatoria antes de usar el panel web o al inscribirse).

### Política de privacidad

- [ ] Base legal de cada uso (consentimiento, ejecución del servicio, obligación legal) y si el texto la debe nombrar.
- [ ] **Plazos de conservación** de cuentas, inscripciones de eventos pasados, reclamos e historial del perfil del organizador (hoy no hay borrado automático; el texto lo dice).
- [ ] Procedimiento y plazos para los derechos de acceso, rectificación, cancelación y oposición (hoy por correo, atendidos a mano; la plataforma no tiene botón para borrar la cuenta).
- [ ] Encargados de tratamiento: hosting y base de datos, proveedor de correo y las redes sociales de acceso (Google, Facebook, Apple, Strava, Garmin). Cuando se elijan los proveedores, indicar país y si hay **transferencia internacional** de datos.
- [ ] Datos de participantes que el organizador descarga: quién responde por ellos después de la descarga.
- [ ] Contacto de emergencia: Runkay guarda datos de una tercera persona que no aceptó nada. Revisar cómo se informa y bajo qué base.
- [ ] Consentimiento con una casilla: confirmar que la forma actual (casilla sin marcar, versión guardada con fecha y contexto) es la que pide la norma vigente, y si hace falta separar algún consentimiento (por ejemplo, para comunicaciones que no sean del servicio, que hoy no existen).
- [ ] Fotos: son fotos de eventos con permiso del autor; las de los fotógrafos registrados se venden con sus propios términos. La búsqueda por selfie (Bloque E3) usa reconocimiento facial: ver la sección de arriba antes de encenderla.

### Libro de Reclamaciones

- [ ] Que los campos de la hoja virtual y los datos del proveedor sean los que pide la norma vigente del Libro de Reclamaciones.
- [ ] Plazo de respuesta que debe cumplir Runkay y cómo se registra la respuesta (hoy la respuesta se envía por correo fuera de la plataforma; el panel solo lista las hojas).
- [ ] Cuánto tiempo se conservan las hojas y si hay que reportarlas a alguna autoridad.
- [ ] Si el aviso del Libro de Reclamaciones debe estar visible en un lugar específico del sitio o de la app móvil (hoy: pie del sitio y desde los términos; la app móvil no lo enlaza).
- [ ] Reclamos que son de un evento y no de Runkay: cómo derivarlos al organizador.

## 2. Lo que Runkay debe tramitar o decidir por su cuenta

Ninguno está hecho. Cada uno es un pendiente del dueño.

- [ ] Titular definido el 2026-12-24 (el dueño, con su RUC). Falta llenar en Vercel y en la API las cuatro variables de entorno (razón social, RUC, domicilio, correo de privacidad).
- [ ] Inscribir el **banco de datos personales** de usuarios (y, si corresponde, el de reclamos) ante la Autoridad Nacional de Protección de Datos Personales, y poner el número en la política de privacidad.
- [ ] Crear y atender el buzón del correo de privacidad, con alguien responsable de responder los pedidos de datos y los reclamos dentro de plazo.
- [ ] Elegir hosting y proveedor de correo, y revisar sus contratos de tratamiento de datos (ver [docs/operations/deployment.md](../operations/deployment.md), «Correo» y «Pendientes»).
- [ ] Decidir la política de conservación y, si hace falta, construir el borrado o la anonimización (es una función nueva: necesita aprobación).
- [ ] Decidir si la app móvil necesita su propio enlace a los textos legales y al Libro de Reclamaciones en los ajustes (las tiendas de apps suelen pedir el enlace a la política de privacidad).
- [ ] Revisar las condiciones de uso de cada red social de acceso (Google, Facebook, Apple, Strava, Garmin), que piden publicar una política de privacidad.
- [ ] Revisar ceder el cupo: la inscripción pasa a otra persona con sus datos y su aceptación de los textos, el pago sigue con quien pagó y el dinero entre ellas se arregla fuera de Runkay (¿hace falta decirlo en los términos?, ¿el organizador puede negarse?).

## 3. Qué hace hoy el producto (para quien revise)

| Tema                                            | Comportamiento actual                                                       |
| ----------------------------------------------- | --------------------------------------------------------------------------- |
| Contraseñas                                     | Guardadas con bcrypt (no reversibles).                                      |
| Enlaces de activación y de cambio de contraseña | Guardados solo como huella (sha256); vencen a los 7 días y a la hora.       |
| Sesiones                                        | Cookie HttpOnly `runkay_session`, 7 días.                                   |
| Cifrado de la base en reposo                    | No lo hace la aplicación. Depende del hosting que se elija.                 |
| Conexión cifrada (HTTPS)                        | Depende del despliegue; la app móvil exige HTTPS fuera de desarrollo.       |
| Quién ve una inscripción                        | La persona inscrita, el organizador de ese evento y el super administrador. |
| Analítica y publicidad                          | No hay. Solo cookies necesarias.                                            |
| Borrado de cuenta                               | No existe en la plataforma; se atiende a mano.                              |
| Registro de la aceptación                       | Tabla `legal_acceptances`: cuenta, versión, contexto, inscripción y fecha.  |
