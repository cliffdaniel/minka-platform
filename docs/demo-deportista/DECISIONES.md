# Decisiones para la demo del deportista

Respuestas del dueño (Daniel) del 15 de diciembre de 2026. Valen para la demo del 19 de diciembre y no aprueban el MVP completo. Usan los identificadores de [02 - Actores y roles](../producto/02_Actores_y_roles_v0.1.pdf).

| Tema | Decisión | Relación |
| --- | --- | --- |
| Quién construye el perfil deportista | Lo construye este trabajo. El dueño avisa a Mario Zárate, que llevaba ese perfil. | ROL-01 |
| Dónde se muestra la demo | Web, desde celular y PC. La app React Native no cambia. | — |
| Menores | No tienen cuenta propia. El apoderado crea su perfil dentro de su cuenta; puede tener varios a cargo. | ACT-03, ROL-02, DEC-06 |
| Edad para cuenta propia | **18 años.** Todo menor de 18 va a cargo de un apoderado. | DEC-06 |
| Datos del perfil | Básicos y documento, deportivos, kit, emergencia y salud (salud opcional con consentimiento aparte). | ROL-01, DEC-07 |
| Qué hace el deportista con los eventos | Descubrir y guardar, inscribirse e inscribir a otros, mis inscripciones (pago, QR, cancelar), después del evento (resultados, pasaporte, fotos). | ACT-02 |
| Pago en la demo | Yape directo al organizador con captura; el organizador confirma. Sin pasarela. | — |
| Resultados sin cronometraje oficial | Autodeclarados con evidencia (Strava, Garmin, GPX), marcados como no oficiales. | ESC-06, ESC-07, V-04, V-05 |
| Inscribir a otro adulto | Recibe un enlace para reclamar la inscripción y tener su historial; quien pagó deja de ver sus datos privados. | ROL-02, ESC-08 |
| Perfil público | Privado por defecto; el adulto puede activar un pasaporte público. Menores nunca públicos. | DEC-07 |
| Resultados y fotos de menores | Solo los ve su apoderado; en listados públicos, con iniciales. | DEC-06, DEC-07 |
| Autonomía del agente | Commit, push, PR **y merge** a `main`/`master`, con etiqueta `pre-demo-deportista` antes del primer merge. | — |

## Pendientes que siguen abiertos (no bloquean la demo)

- Revisión legal de menores, salud y publicación de resultados (Ley 29733 y su reglamento).
- Quién cobra en producción (Minka o cada organizador con su pasarela) y la comisión.
- Clubes como entidad, para el club representado en la inscripción (DEC-03).
- Quién aprueba resultados oficiales y comunitarios (DEC-05).

## Supuestos del agente

El agente anota aquí cada decisión que tomó por su cuenta: fecha, decisión, motivo y cómo revertirla.

- **2026-12-15. Integrar `seed-demo-catalog`.** Estaba fuera de la pila (backend#1 y plataforma#1) y suma los eventos de 17 organizadores que la demo usa para «Descubrir». Se integró en la rama superior antes del merge. Revertir: revertir el merge `f6e2ace6` del backend.
- **2026-12-15. Integrar las pilas reapuntando los PR a `main`/`master`.** Mergear el PR superior con todos los de abajo apuntando a la rama principal deja cada PR como «Merged» con un solo merge commit por repo. Revertir: `git revert -m 1 <merge>` o volver a la etiqueta `pre-demo-deportista`.
- **2026-12-15. Los e2e de Playwright entran cada uno desde su propia IP de pruebas** (`X-Forwarded-For` de 198.18.0.0/15, que la web reenvía firmada con `MINKA_PROXY_KEY`). Motivo: el límite de 10 accesos por minuto por IP cortaba las pruebas. No cambia el límite real. Para correrlos, la web y la API deben compartir `MINKA_PROXY_KEY` y `MINKA_MAIL_LOG` debe apuntar al log de la API (allí está el enlace de los correos).
