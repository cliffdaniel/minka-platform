# Registro de fotos de Minka

Regla: en una web que dice «Perú», solo se publican fotos de deportistas peruanos y de eventos hechos en el Perú, con autor, permiso escrito y licencia registrados. Sin fila completa, la foto no se publica. No se descargan fotos de internet ni se generan con IA. Las fotos nuevas llegan con la solicitud a organizadores, fotógrafos y marcas.

Este archivo es la auditoría y la lista de fotos pedidas. **El registro que habilita publicar una foto en la web es [`minka-web/docs/producto/fotos.md`](../../minka-web/docs/producto/fotos.md)** (archivo, evento, autor, permiso sí/no y de quién, fecha y crédito): `npm run build` de la web corre `scripts/check-fotos.mjs` y falla si hay un archivo en `public/fotos/` sin su fila con permiso = sí, o si el código nombra `fotos-dev/`. Las fotos de prueba van en `minka-web/public/fotos-dev/`, que está fuera de Git y de la imagen de Docker. El componente `Foto` muestra el crédito visible; `/creditos` se arma desde `photo-registry.ts`.

## Fotos publicadas

| Archivo | Autor | Evento | Fecha | Ciudad y región | Licencia o permiso (documento) | Personas reconocibles | Menores | Fecha de vencimiento | Crédito que se muestra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| — | — | — | — | — | — | — | — | — | — |

Todavía no hay ninguna.

## Auditoría del 2026-12-02

| Imagen | Origen | Autor | Licencia | ¿Del Perú? | Estado |
| --- | --- | --- | --- | --- | --- |
| `public/dashboard/running-arequipa.webp` | Desconocido (sin registro) | Desconocido | Sin licencia registrada | No se sabe | **No se publica.** Solo la usan historias de Storybook del catálogo (`Image`, `Card`, `Hero`, `AuthLayout`, `Avatar`, `Thumbnail`, `FileUpload`) y la clase `.dashboard-photo` de `app/(dashboard)/account.css`, que no se usa en ninguna pantalla. Hay que reemplazarla en las historias por un marcador neutro o por una foto registrada |
| `public/sitio/running-maraton-piernas.webp` (retirada) | Openverse → rawpixel | sin autor | CC0 | **No**: deportistas y lugares fuera del Perú | Retirada de la portada, eventos y acceso el 2026-12-02 |
| `public/sitio/running-ruta.webp` (retirada) | Openverse → rawpixel | U.S. Marine Corps | CC0 | **No**: deportistas y lugares fuera del Perú | Retirada de la portada, eventos y acceso el 2026-12-02 |
| `public/sitio/running-trail-bosque.webp` (retirada) | Openverse → rawpixel | sin autor | CC0 | **No**: deportistas y lugares fuera del Perú | Retirada de la portada, eventos y acceso el 2026-12-02 |
| `public/sitio/running-atardecer.webp` (retirada) | Openverse → rawpixel | sin autor | CC0 | **No**: deportistas y lugares fuera del Perú | Retirada de la portada, eventos y acceso el 2026-12-02 |
| `public/sitio/ciclismo-peloton.webp` (retirada) | Openverse → stocksnap | Quino Al | CC0 | **No**: deportistas y lugares fuera del Perú | Retirada de la portada, eventos y acceso el 2026-12-02 |
| `public/sitio/ciclismo-curva.webp` (retirada) | Openverse → rawpixel | sin autor | CC0 | **No**: deportistas y lugares fuera del Perú | Retirada de la portada, eventos y acceso el 2026-12-02 |
| `public/sitio/ciclismo-montana-ruta.webp` (retirada) | Openverse → rawpixel | National Park Service | CC0 | **No**: deportistas y lugares fuera del Perú | Retirada de la portada, eventos y acceso el 2026-12-02 |
| `public/sitio/ciclismo-mtb.webp` (retirada) | Openverse → rawpixel | U.S. Forest Service (source) | CC0 | **No**: deportistas y lugares fuera del Perú | Retirada de la portada, eventos y acceso el 2026-12-02 |
| `public/sitio/ciclismo-contrarreloj.webp` (retirada) | Openverse → rawpixel | usembassynewzealand | CC0 | **No**: deportistas y lugares fuera del Perú | Retirada de la portada, eventos y acceso el 2026-12-02 |
| `public/sitio/natacion-libre.webp` (retirada) | Openverse → rawpixel | U.S. Department of Defense | CC0 | **No**: deportistas y lugares fuera del Perú | Retirada de la portada, eventos y acceso el 2026-12-02 |
| `public/sitio/natacion-piscina.webp` (retirada) | Openverse → rawpixel | U.S. Department of Defense | CC0 | **No**: deportistas y lugares fuera del Perú | Retirada de la portada, eventos y acceso el 2026-12-02 |
| `public/sitio/natacion-aguas-abiertas.webp` (retirada) | Openverse → rawpixel | sin autor | CC0 | **No**: deportistas y lugares fuera del Perú | Retirada de la portada, eventos y acceso el 2026-12-02 |
| `public/sitio/triatlon-salida.webp` (retirada) | Openverse → rawpixel | sin autor | CC0 | **No**: deportistas y lugares fuera del Perú | Retirada de la portada, eventos y acceso el 2026-12-02 |
| `public/sitio/triatlon-llegada.webp` (retirada) | Openverse → rawpixel | usembassynewzealand | CC0 | **No**: deportistas y lugares fuera del Perú | Retirada de la portada, eventos y acceso el 2026-12-02 |
| `public/sitio/triatlon-salida-agua.webp` (retirada) | Openverse → rawpixel | usembassynewzealand | CC0 | **No**: deportistas y lugares fuera del Perú | Retirada de la portada, eventos y acceso el 2026-12-02 |
| `public/sitio/paisaje-andes.webp` (retirada) | Openverse → rawpixel | sin autor | CC0 | **No**: deportistas y lugares fuera del Perú | Retirada de la portada, eventos y acceso el 2026-12-02 |
| `public/sitio/paisaje-moray.webp` (retirada) | Openverse → wordpress | andyav | CC0 | **No**: deportistas y lugares fuera del Perú | Retirada de la portada, eventos y acceso el 2026-12-02 |
| `public/sitio/running-parque.webp` (retirada) | Openverse → stocksnap | Chanan Greenblatt | CC0 | **No**: deportistas y lugares fuera del Perú | Retirada de la portada, eventos y acceso el 2026-12-02 |
| `public/sitio/running-tarde.webp` (retirada) | Openverse → rawpixel | sin autor | CC0 | **No**: deportistas y lugares fuera del Perú | Retirada de la portada, eventos y acceso el 2026-12-02 |
| `public/sitio/running-trail-subida.webp` (retirada) | Openverse → rawpixel | sin autor | CC0 | **No**: deportistas y lugares fuera del Perú | Retirada de la portada, eventos y acceso el 2026-12-02 |
| `public/sitio/natacion-amanecer.webp` (retirada) | Openverse → rawpixel | sin autor | CC0 | **No**: deportistas y lugares fuera del Perú | Retirada de la portada, eventos y acceso el 2026-12-02 |
| `public/sitio/natacion-carrera.webp` (retirada) | Openverse → rawpixel | sin autor | CC0 | **No**: deportistas y lugares fuera del Perú | Retirada de la portada, eventos y acceso el 2026-12-02 |
| `public/sitio/natacion-crol.webp` (retirada) | Openverse → rawpixel | sin autor | CC0 | **No**: deportistas y lugares fuera del Perú | Retirada de la portada, eventos y acceso el 2026-12-02 |
| `public/sitio/natacion-salto.webp` (retirada) | Openverse → rawpixel | sin autor | CC0 | **No**: deportistas y lugares fuera del Perú | Retirada de la portada, eventos y acceso el 2026-12-02 |
| `public/sitio/ciclismo-sendero.webp` (retirada) | Openverse → rawpixel | sin autor | CC0 | **No**: deportistas y lugares fuera del Perú | Retirada de la portada, eventos y acceso el 2026-12-02 |
| `public/sitio/ciclismo-valle.webp` (retirada) | Openverse → rawpixel | sin autor | CC0 | **No**: deportistas y lugares fuera del Perú | Retirada de la portada, eventos y acceso el 2026-12-02 |
| `public/sitio/triatlon-salida-mar.webp` (retirada) | Openverse → rawpixel | usembassynewzealand | CC0 | **No**: deportistas y lugares fuera del Perú | Retirada de la portada, eventos y acceso el 2026-12-02 |
| Logos de organizadores (`/api/organizers/:id/logo`) | Los sube cada organizador | El organizador | El organizador los publica en su perfil | Sí: son de organizadores peruanos | Se muestran en su perfil y en sus eventos |
| `public/*.svg` (`file`, `globe`, `next`, `vercel`, `window`) | Plantilla de Next.js | Vercel | MIT | No aplica: no son fotos | Sin uso en pantallas |

Mientras no haya fotos registradas, el sitio usa arte de color por disciplina con su ícono (`PublicSite/artwork.ts`).

## Fotos que hacen falta

De eventos realizados en el Perú, de distintas regiones (costa, sierra y selva), con mujeres, hombres, jóvenes y personas mayores:

| Disciplina | Para qué | Cuántas |
| --- | --- | --- |
| Running (calle) | Banner, tarjetas, mosaico | 3 a 4 |
| Trail | Mosaico, tarjetas | 2 |
| Ciclismo (ruta y montaña) | Banner, mosaico | 3 |
| Natación (piscina y aguas abiertas) | Mosaico, tarjetas | 2 a 3 |
| Triatlón y duatlón | Banner, mosaico | 2 |
| Atletismo (pista) | Mosaico | 1 a 2 |
| Fitness competitivo | Mosaico | 1 |
| Deporte adaptado o inclusivo | Banner, «Por qué Minka» | 2 |
| Ambiente de llegada o público | Cierre, organizadores | 2 |

Deportistas extranjeros pueden aparecer solo si compitieron en un evento hecho en el Perú y con autorización.

## Reglas

- Sin fila completa, la foto no se publica.
- Todo se revisa cuando vence el plazo o si alguien pide retirar una foto.
- Foto con menores: solo con autorización escrita de su padre, madre o tutor.
