# Runkay

Todo el deporte del Perú, en un solo lugar. Centralizado, parejo y abierto a todos.

Este sistema describe la apariencia de Runkay en web, móvil y panel. Nace del home aprobado (v4). Si algo no está aquí, no se inventa: se propone y se aprueba.

## Principios
- **Claro y cálido.** Fondo crema, tarjetas blancas, nada de modo oscuro.
- **Una sola voz de color por disciplina.** Cada disciplina tiene su paisaje y su color de acento; el verde Runkay es solo la firma.
- **Paisaje, no muñecos.** Las portadas de eventos son paisajes peruanos (Andes, mar, dunas) en SVG. Se reemplazan por fotos reales solo si están registradas con permiso.
- **Inclusivo.** Para cualquier deporte y cualquier nivel. "Deportista", nunca "runner" como identidad.
- **Suave, no pesado.** Bordes finos `border`, sombras suaves, radios generosos. Prohibidos los bordes negros gruesos, los stickers y las sombras sólidas.

## Fundamentos de contenido
- Tono cercano y directo: "Crea tu cuenta", "Busca un evento, ciudad o deporte".
- Fechas cortas: "14 dic · 6:00 a. m.". Hora de Perú.
- Cifras solo si son reales. Sin precios ni afirmaciones que el producto no cumpla.
- Titular del home: "Todo el deporte del Perú, en un solo lugar."

## Fundamentos visuales
- **Color:** `canvas` de fondo, `surface` para tarjetas, `ink` para texto, `brand` para botones principales y enlaces, `lime` solo como subrayado y en el logo.
- **Tipografía:** Geist 700 en titulares con tracking negativo; Geist 400/600 en texto.
- **Forma:** `radius-md` en tarjetas, `radius-pill` en botones, chips y buscador, `radius-lg` en bandas.
- **Profundidad:** `shadow-card` en tarjetas, `shadow-float` solo en el buscador y la tarjeta flotante del héroe.
- **Espacio:** múltiplos de la escala `space-*`; 72 px entre secciones, 24 px entre tarjetas.

## Colores por disciplina
| Disciplina | Acento | Paisaje |
| --- | --- | --- |
| Running | lima suave | Andes verdes |
| Ciclismo | `coral` | Andes rojizos |
| Natación | `sky` | Mar |
| Triatlón | `violet` | Mar violeta |
| Atletismo | `mint` | Dunas verdes |
| Duatlón / Trail | `sun` | Dunas |

## Iconografía e imágenes
- Íconos: trazo de 2 px, esquinas redondeadas, color `ink`. Nada de emojis.
- Sin muñecos ni figuras humanas dibujadas.
- Fotos: solo con permiso registrado en `docs/product/photos.md`. En desarrollo viven en `public/photos-dev/` (fuera de git); en producción, en `public/photos/` y verificadas por el build.

## Componentes
Button, Chip, SearchBar, EventCover y EventCard. Cada uno tiene su vista y su guía. Los componentes del código (átomos, moléculas, organismos y plantillas) deben usar estos tokens y estos nombres en web y móvil.

## Cómo se usa
Los tokens salen de `tokens.json`. En el repositorio se sincronizan con `scripts/sync-tokens.mjs`; no se escriben valores sueltos en componentes.
