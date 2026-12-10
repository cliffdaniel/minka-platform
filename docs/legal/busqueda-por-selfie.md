# Aviso de la búsqueda de fotos por selfie (borrador)

> **Borrador sujeto a revisión legal.** Ningún abogado revisó este texto. Lo marcado «POR COMPLETAR» falta o lo decide el dueño. Trata datos biométricos y una posible transferencia internacional: no se enciende en producción sin esta revisión.

- Versión: `FACE_SEARCH_CONSENT_VERSION` en `packages/rules/src/face-search.ts` (hoy `2026-12-08`). Cambia con la fecha cada vez que cambia el texto; quien busque después debe aceptarlo de nuevo.
- Página pública: `/busqueda-por-selfie` (`minka-web/src/presentation/components/Legal/legal-content.tsx`, `faceSearchSections`).
- Aceptación: en la página de la selfie de cada álbum, un resumen corto y una casilla **sin marcar**; hasta marcarla no se puede elegir ni tomar la selfie. Cada búsqueda guarda la versión aceptada (`face_searches.consentVersion`). Sin aceptarla no hay búsqueda por selfie; la búsqueda por dorsal sigue igual.

## Texto

1. **Qué es.** Encontrar tus fotos en el álbum de un evento con una selfie, comparada solo con las fotos de ese álbum. Es opcional; siempre se puede buscar por dorsal.
2. **Qué datos se usan y cuáles se guardan.** La selfie no se guarda: se usa para buscar y se descarta (ni en Minka, ni en los registros, ni en el servicio de reconocimiento). De las fotos del álbum, el servicio calcula una representación numérica de cada rostro (no la imagen) en una colección solo de ese álbum; Minka guarda qué rostro está en qué foto. De cada búsqueda: versión del aviso, fecha, cuántas fotos encontró y una huella de la conexión (no la IP) para el límite.
3. **Dónde se procesan.** En el servicio de reconocimiento de un proveedor externo: **POR COMPLETAR (proveedor y país)**. Si está fuera del Perú, los datos salen del país.
4. **Cuánto tiempo.** Se borran solos N días después del evento (hoy 90; la fecha exacta se muestra antes de buscar), o antes si el fotógrafo apaga la búsqueda o borra el álbum. Cada borrado queda registrado.
5. **Límites.** Solo dentro de un álbum; hasta 5 búsquedas por hora desde una misma conexión en un álbum; solo fotos muy parecidas; sin «personas parecidas» ni listas de rostros; los eventos con categorías de menores de 18 años no tienen búsqueda por selfie.
6. **Busca solo tus fotos.** Prohibido buscar a otras personas o subir fotos de terceros para encontrar, seguir o identificar a alguien.
7. **Pedir que quiten una foto.** En cada foto publicada, «Pedir que quiten esta foto» con correo y motivo. Un administrador lo revisa, puede ocultar la foto y responde; se avisa al fotógrafo sin el correo de quien pide.
8. **Tus derechos.** Acceso, rectificación, cancelación u oposición por el correo de privacidad, con los datos de la empresa.

## Para revisar con un abogado

- Si el consentimiento con casilla, en la misma página y versionado, es el que pide la norma vigente para **datos biométricos**, y si hace falta separarlo del de los términos de compra.
- La **transferencia internacional** al proveedor de reconocimiento: qué hay que informar, inscribir o firmar.
- El plazo de conservación (90 días después del evento) y si la huella de la IP de cada búsqueda es un dato personal que también necesita plazo.
- Menores de edad: hoy la selfie queda apagada y bloqueada en todo evento con una categoría que parece de menores o con la casilla «Incluye participantes menores de 18 años». Confirmar si eso basta o si también hay que tratar distinto a los menores que aparecen en fotos de eventos de adultos.
- Fotos de personas que no buscan: sus rostros se indexan sin que hayan aceptado nada (son las personas fotografiadas en el evento). Base legal y cómo se informa (hoy: el pedido de retiro y el borrado automático).
- El pedido de retiro: plazos de respuesta y si el retiro debe ser automático en algunos casos.
- La política de privacidad: hoy dice «No usamos reconocimiento facial ni datos biométricos». Al encender la selfie en producción hay que cambiarla y subir `LEGAL_VERSION`.
