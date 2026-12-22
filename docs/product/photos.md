# Runkay photo register

Rule: on a website that says «Perú», only photos of Peruvian athletes and of events held in Peru are published, with the author, written permission and license recorded. Without a complete row, the photo is not published. Photos are not downloaded from the internet or generated with AI. New photos arrive with the request to organizers, photographers and brands.

This file is the audit and the list of requested photos. **The register that allows a photo to be published on the web is [`runkay-web/docs/producto/fotos.md`](../../runkay-web/docs/producto/fotos.md)** (file, event, author, permission yes/no and from whom, date and credit): the web's `npm run build` runs `scripts/check-fotos.mjs` and fails if there is a file in `public/fotos/` without its row with permission = yes, or if the code names `fotos-dev/`. Test photos go in `runkay-web/public/fotos-dev/`, which is outside Git and the Docker image. The `Foto` component shows the visible credit; `/creditos` is built from `photo-registry.ts`.

## Published photos

| File | Author | Event | Date | City and region | License or permission (document) | Recognizable people | Minors | Expiry date | Credit shown |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| — | — | — | — | — | — | — | — | — | — |

There are none yet.

## Audit of 2026-12-02

| Image | Source | Author | License | From Peru? | Status |
| --- | --- | --- | --- | --- | --- |
| `public/dashboard/running-arequipa.webp` (and its copies in `docs/design-system/` and `runkay-mobile/src/presentation/assets/`) | Unknown (no record) | Unknown | No license recorded | Unknown | **Deleted on 2026-12-02** with the owner's OK. The catalog stories now use the own illustration `public/ilustraciones/paisaje-andes.svg` (PNG in mobile), with no photos or people. |
| `public/sitio/running-maraton-piernas.webp` (withdrawn) | Openverse → rawpixel | no author | CC0 | **No**: athletes and places outside Peru | Withdrawn from the home page, events and access on 2026-12-02 |
| `public/sitio/running-ruta.webp` (withdrawn) | Openverse → rawpixel | U.S. Marine Corps | CC0 | **No**: athletes and places outside Peru | Withdrawn from the home page, events and access on 2026-12-02 |
| `public/sitio/running-trail-bosque.webp` (withdrawn) | Openverse → rawpixel | no author | CC0 | **No**: athletes and places outside Peru | Withdrawn from the home page, events and access on 2026-12-02 |
| `public/sitio/running-atardecer.webp` (withdrawn) | Openverse → rawpixel | no author | CC0 | **No**: athletes and places outside Peru | Withdrawn from the home page, events and access on 2026-12-02 |
| `public/sitio/ciclismo-peloton.webp` (withdrawn) | Openverse → stocksnap | Quino Al | CC0 | **No**: athletes and places outside Peru | Withdrawn from the home page, events and access on 2026-12-02 |
| `public/sitio/ciclismo-curva.webp` (withdrawn) | Openverse → rawpixel | no author | CC0 | **No**: athletes and places outside Peru | Withdrawn from the home page, events and access on 2026-12-02 |
| `public/sitio/ciclismo-montana-ruta.webp` (withdrawn) | Openverse → rawpixel | National Park Service | CC0 | **No**: athletes and places outside Peru | Withdrawn from the home page, events and access on 2026-12-02 |
| `public/sitio/ciclismo-mtb.webp` (withdrawn) | Openverse → rawpixel | U.S. Forest Service (source) | CC0 | **No**: athletes and places outside Peru | Withdrawn from the home page, events and access on 2026-12-02 |
| `public/sitio/ciclismo-contrarreloj.webp` (withdrawn) | Openverse → rawpixel | usembassynewzealand | CC0 | **No**: athletes and places outside Peru | Withdrawn from the home page, events and access on 2026-12-02 |
| `public/sitio/natacion-libre.webp` (withdrawn) | Openverse → rawpixel | U.S. Department of Defense | CC0 | **No**: athletes and places outside Peru | Withdrawn from the home page, events and access on 2026-12-02 |
| `public/sitio/natacion-piscina.webp` (withdrawn) | Openverse → rawpixel | U.S. Department of Defense | CC0 | **No**: athletes and places outside Peru | Withdrawn from the home page, events and access on 2026-12-02 |
| `public/sitio/natacion-aguas-abiertas.webp` (withdrawn) | Openverse → rawpixel | no author | CC0 | **No**: athletes and places outside Peru | Withdrawn from the home page, events and access on 2026-12-02 |
| `public/sitio/triatlon-salida.webp` (withdrawn) | Openverse → rawpixel | no author | CC0 | **No**: athletes and places outside Peru | Withdrawn from the home page, events and access on 2026-12-02 |
| `public/sitio/triatlon-llegada.webp` (withdrawn) | Openverse → rawpixel | usembassynewzealand | CC0 | **No**: athletes and places outside Peru | Withdrawn from the home page, events and access on 2026-12-02 |
| `public/sitio/triatlon-salida-agua.webp` (withdrawn) | Openverse → rawpixel | usembassynewzealand | CC0 | **No**: athletes and places outside Peru | Withdrawn from the home page, events and access on 2026-12-02 |
| `public/sitio/paisaje-andes.webp` (withdrawn) | Openverse → rawpixel | no author | CC0 | **No**: athletes and places outside Peru | Withdrawn from the home page, events and access on 2026-12-02 |
| `public/sitio/paisaje-moray.webp` (withdrawn) | Openverse → wordpress | andyav | CC0 | **No**: athletes and places outside Peru | Withdrawn from the home page, events and access on 2026-12-02 |
| `public/sitio/running-parque.webp` (withdrawn) | Openverse → stocksnap | Chanan Greenblatt | CC0 | **No**: athletes and places outside Peru | Withdrawn from the home page, events and access on 2026-12-02 |
| `public/sitio/running-tarde.webp` (withdrawn) | Openverse → rawpixel | no author | CC0 | **No**: athletes and places outside Peru | Withdrawn from the home page, events and access on 2026-12-02 |
| `public/sitio/running-trail-subida.webp` (withdrawn) | Openverse → rawpixel | no author | CC0 | **No**: athletes and places outside Peru | Withdrawn from the home page, events and access on 2026-12-02 |
| `public/sitio/natacion-amanecer.webp` (withdrawn) | Openverse → rawpixel | no author | CC0 | **No**: athletes and places outside Peru | Withdrawn from the home page, events and access on 2026-12-02 |
| `public/sitio/natacion-carrera.webp` (withdrawn) | Openverse → rawpixel | no author | CC0 | **No**: athletes and places outside Peru | Withdrawn from the home page, events and access on 2026-12-02 |
| `public/sitio/natacion-crol.webp` (withdrawn) | Openverse → rawpixel | no author | CC0 | **No**: athletes and places outside Peru | Withdrawn from the home page, events and access on 2026-12-02 |
| `public/sitio/natacion-salto.webp` (withdrawn) | Openverse → rawpixel | no author | CC0 | **No**: athletes and places outside Peru | Withdrawn from the home page, events and access on 2026-12-02 |
| `public/sitio/ciclismo-sendero.webp` (withdrawn) | Openverse → rawpixel | no author | CC0 | **No**: athletes and places outside Peru | Withdrawn from the home page, events and access on 2026-12-02 |
| `public/sitio/ciclismo-valle.webp` (withdrawn) | Openverse → rawpixel | no author | CC0 | **No**: athletes and places outside Peru | Withdrawn from the home page, events and access on 2026-12-02 |
| `public/sitio/triatlon-salida-mar.webp` (withdrawn) | Openverse → rawpixel | usembassynewzealand | CC0 | **No**: athletes and places outside Peru | Withdrawn from the home page, events and access on 2026-12-02 |
| Organizer logos (`/api/organizers/:id/logo`) | Each organizer uploads theirs | The organizer | The organizer publishes them on their profile | Yes: they belong to Peruvian organizers | Shown on their profile and on their events |
| `public/*.svg` (`file`, `globe`, `next`, `vercel`, `window`) | Next.js template | Vercel | MIT | Not applicable: they are not photos | Not used on any screen |

While there are no registered photos, the site uses color artwork per discipline with its icon (`PublicSite/artwork.ts`).

## Photos needed

From events held in Peru, from different regions (coast, highlands and jungle), with women, men, young people and older people:

| Discipline | What for | How many |
| --- | --- | --- |
| Running (road) | Banner, cards, mosaic | 3 to 4 |
| Trail | Mosaic, cards | 2 |
| Cycling (road and mountain) | Banner, mosaic | 3 |
| Swimming (pool and open water) | Mosaic, cards | 2 to 3 |
| Triathlon and duathlon | Banner, mosaic | 2 |
| Track and field | Mosaic | 1 to 2 |
| Competitive fitness | Mosaic | 1 |
| Adaptive or inclusive sport | Banner, «Por qué Runkay» | 2 |
| Finish-line atmosphere or crowd | Closing section, organizers | 2 |

Foreign athletes may appear only if they competed in an event held in Peru and with authorization.

## Rules

- Without a complete row, the photo is not published.
- Everything is reviewed when the deadline expires or if someone asks to remove a photo.
- Photo with minors: only with written authorization from their father, mother or guardian.
