# Guion de la demo del deportista (sábado 19 de diciembre de 2026)

Duración objetivo: 10 minutos. Se muestra en un celular (y se repite rápido en la PC). Las cuentas y el arranque están abajo; la contraseña no se escribe aquí: la imprime `npm run demo`.

## Antes de empezar

### Levantar la demo

Desde la raíz de `runkay-platform`, con Docker y el Node de `.nvmrc` (`npm ci` ya hecho):

```sh
npm run demo            # usa la base runkay_demo (la crea si falta) y siembra los datos
npm run demo -- --reset # recrea la base y los archivos de la demo: empezar de cero antes de presentar
```

El comando levanta PostgreSQL (`docker compose up -d postgres`), compila el backend, corre las migraciones y el seed, arranca el backend (puerto 4000) y la web (puerto 3000) escuchando en `0.0.0.0`, y al final imprime las direcciones, las cuentas y la contraseña. `Ctrl+C` detiene backend y web; PostgreSQL sigue corriendo y su volumen no se toca. Los logs (y los correos de la demo, que no se envían) quedan en `.demo/backend.log` y `.demo/web.log`.

Sin `--reset`, volver a correrlo actualiza perfiles y eventos pero conserva lo que se hizo en el ensayo (por ejemplo, la inscripción de la familia de Carlos). Antes de presentar, usa `--reset`.

La web corre con `next dev` porque la versión compilada marca la cookie de sesión como `Secure` y un celular que entra por `http://<IP>` no la guarda. La primera visita a cada página tarda unos segundos en compilar: el comando precalienta las del guion, pero conviene recorrerlas una vez antes de presentar.

### Abrirla desde el celular

1. El celular y el computador en la **misma red Wi-Fi** (sin «aislamiento de clientes», que suelen tener las redes de invitados).
2. El comando imprime la dirección para el celular, por ejemplo `http://192.168.1.20:3000`. Si hay que buscar la IP a mano:
   - **Linux:** `hostname -I` (la primera de la forma `192.168…` o `10…`).
   - **macOS:** `ipconfig getifaddr en0` (Wi-Fi).
   - **Windows:** `ipconfig` → «Adaptador de LAN inalámbrica Wi-Fi» → «Dirección IPv4».
   - Si la detectada no es la correcta (VPN, varias redes): `RUNKAY_DEMO_HOST=192.168.1.20 npm run demo`.
3. El firewall debe dejar entrar a los puertos 3000 (web) y 4000 (API): Windows y macOS preguntan la primera vez si permiten a Node aceptar conexiones (responder «Permitir» en redes privadas); en Linux con `ufw`: `sudo ufw allow 3000,4000/tcp`.
4. Si el celular no carga, probar primero `http://<IP>:4000/api/health` en su navegador: si no responde, es la red o el firewall.

Sin hosting ni túneles: para mostrarla fuera de la red local haría falta un túnel (ver la bitácora), que no está configurado.

### Cuentas de demo

Todas usan la **misma contraseña**, que el comando imprime al final (se genera una vez y queda en `.demo/secrets.json`, fuera de Git; o se fija con `RUNKAY_SEED_PASSWORD`). Los datos son ficticios.

| Cuenta | Correo | Qué tiene |
| --- | --- | --- |
| Deportista | `lucia.quispe@runkay.test` | Lucía Quispe, 29, Arequipa, running y natación. Perfil completo con salud (consentimiento vigente) y pasaporte público. Inscrita y confirmada en el Trail Misti Vertical (dorsal 08), con pago pendiente en el 5K de Corre en Familia, y en la Media Maratón del Sur (pasada, dorsal 215, kit entregado). Tiene dos eventos guardados. |
| Apoderado | `carlos.mendoza@runkay.test` | Carlos Mendoza, 42, Lima, ciclismo. A cargo de **Mateo (9)**, **Valeria (15, alergia a la penicilina con consentimiento)** y **Diego, que ya cumplió 18** (sin cuenta propia todavía). Historial: Media Maratón del Sur (10K, kit entregado) y Rodada Familiar Costa Verde con Valeria. **No** está inscrito en Corre en Familia: la familia se inscribe en vivo (paso 4). |
| Cede su cupo | `jorge.deportista@runkay.test` | Jorge Huamán, Cusco. Inscrito y confirmado en la Caminata Ecológica Sacsayhuamán (gratis), que permite ceder el cupo (paso 13). |
| Perfil a medias | `rosa.huaman@runkay.test` | Rosa Huamán, 52, Cusco, caminatas y trail. Sin documento, celular ni contacto de emergencia y sin pasar el asistente. |
| Organizador | `organizador.demo@runkay.test` | Martín Rojas, «Corre Perú Eventos», con Yape. Organiza los seis eventos de la demo. |
| Fotógrafo | `fotografo.demo@runkay.test` | «Estudio Sur Fotografía», con un álbum publicado de la Media Maratón del Sur (imágenes de demostración, sin personas) y una compra pagada de Lucía. |
| Super administrador | `admin@runkay.test` | Contraseña de `RUNKAY_ADMIN_PASSWORD` (de `.env.runkay-demo` si existe; si no, generada en `.demo/secrets.json`). El comando la imprime. |

Eventos del organizador demo (fechas relativas al día en que se siembra):

- **Corre en Familia Lima** (4 días después de la demo): 10K (desde 18 años), 5K (desde 14) y **Carrera infantil** (6 a 12 años, categorías «6 a 9 años» y «10 a 12 años»), con precio. Inscripciones de otros: confirmada con dorsal, captura en revisión, pago rechazado con motivo y pago pendiente.
- **Caminata Ecológica Sacsayhuamán** (gratis, Cusco): una confirmada (Jorge) y una cancelada. Permite ceder el cupo hasta el inicio.
- **Trail Misti Vertical** (Arequipa): cupo de 4 con **un solo cupo libre**.
- **Media Maratón del Sur** (pasada, con resultados oficiales de 21K y 10K y un álbum de fotos).
- **Travesía a Nado Mollendo** (pasada, natación 1500 m con resultados oficiales): la primera participación de Lucía.
- **Rodada Familiar Costa Verde** (pasada, sin cronometraje; Valeria ya registró su tiempo, Carlos lo registra en vivo).

## Recorrido

1. **Descubrir.** Portada → «Eventos» → filtrar «cerca de mí» y «para mis hijos». Guardar un evento con la estrella de su tarjeta y verlo en «Guardados».
2. **Registrarse.** Crear una cuenta nueva y pasar el asistente de 3 pasos (tú, tus deportes, contacto de emergencia).
3. **Agregar a los hijos.** «Personas a mi cargo» → agregar a un menor con la declaración del apoderado.
4. **Inscribir a la familia.** Entrar como Carlos → evento con carrera infantil → «Inscribirme» → marcar «Yo», Mateo y Valeria → cada uno ve solo las modalidades de su edad → datos prellenados → autorización del apoderado → total.
5. **Pagar con Yape.** En «Mis inscripciones», ver el monto exacto, el Yape del organizador (con «Copiar») y los tres pasos, y subir la captura (el número de operación es opcional: se lee de la captura): la orden queda «Pago en revisión».
6. **El organizador confirma.** Entrar como organizador → evento → Inscritos → «Órdenes y pagos por Yape»: se ve lo que se leyó de la captura («Coincide», «Revisar» con los motivos o «No se pudo leer») y, si se leyó, el código de seguridad. «Ver captura» → marcar «Ya lo comprobé en mi Yape» cuando la lectura no dio «Coincide» → «Confirmar pago» (o «Rechazar» con un motivo).
7. **Mis inscripciones.** Volver como Carlos → ver las tres confirmadas, el QR para el kit (y su código debajo) y «Agregar al calendario». «Cancelar inscripción» abre la confirmación con la política de devoluciones del evento; en el ensayo, «Volver» (cancelar libera el cupo y no se deshace). La campana de la barra superior muestra «Pago confirmado» y, a los pocos segundos, «Corre en Familia Lima es en N días» (el mismo recordatorio sale por correo a Carlos: se ve en `.demo/backend.log`); «Marcar todo como leído».
8. **Entrega de kit y dorsales.** Como organizador: evento → Inscritos → «Kits y dorsales». Escanear con la cámara el QR que Carlos ve en «Mis inscripciones» (o escribir el código que aparece debajo) → tarjeta con nombre, modalidad, talla y dorsal → «Entregado a» (vacío si lo recoge la misma persona) → «Marcar kit entregado». Luego «Numerar dorsales» de la carrera infantil desde 500; o «Descargar inscritos (CSV)», escribir el dorsal de Valeria (por ejemplo 314) en la columna «Dorsal» y subirlo en «Cargar dorsales desde un CSV». Carlos ve los dorsales de Mateo y Valeria en «Mis inscripciones». En Lucía, un evento pasado con dorsal muestra «Buscar mis fotos».
9. **Después del evento.** Como Lucía, en «Mis inscripciones», la Media Maratón del Sur muestra «Tiempo oficial 1:45:10 · puesto 3» con la marca «Oficial» → «Ver resultados»: la página pública por modalidad, con quienes no están en Runkay con iniciales. Como Carlos, la Rodada Familiar Costa Verde (sin cronometraje) → «Registrar mi tiempo» junto a su Ruta 40K → tiempo (por ejemplo `2:05:40`) y enlace de Strava → queda «No oficial». «Ver resultados» muestra la clasificación comunitaria aparte, con la advertencia de que no es una posición oficial, y a Valeria (15) con iniciales. El organizador carga y corrige los oficiales en Inscritos → «Resultados» (CSV por modalidad, «Por vincular» y ocultar un tiempo falso).
10. **Pasaporte.** Como Lucía, «Pasaporte»: logros («Primera media maratón» y «Mejor marca personal» logrados; «Tres disciplinas» con su avance), mejores tiempos con su fuente, historial (Travesía a Nado Mollendo y Media Maratón del Sur) y las dos fotos que compró, donde sale su dorsal (imágenes de demostración). El aviso verde muestra que es público por su elección: abrir el enlace `/deportistas/…` en otra pestaña, sin sesión, y ver que no hay dorsal, fotos ni datos de contacto. Como Carlos, «Pasaporte» → «Pasaporte de Valeria»: la rodada con su tiempo «No oficial» y el aviso de que solo lo ven sus apoderados.
11. **Privacidad.** Como organizador, en Inscritos, «Emergencia» junto a Valeria: los datos de salud solo aparecen ahí (cada consulta queda registrada); no están en la lista ni en el CSV.
12. **Otra persona adulta y los 18 años.** Como Carlos, en «Corre en Familia Lima» → «Inscribirme» → «Otra persona (adulta)»: nombre, documento, fecha de nacimiento, celular y correo de una amiga (si la fecha da menos de 18, ofrece agregarla como menor a cargo). Completar su sexo y contacto de emergencia en «Datos», elegir 10K y confirmar: el aviso dice que le enviamos un enlace. El correo con el enlace `/reclamar?token=…` está en `.demo/backend.log` (buscar «te inscribió en Runkay»). Abrirlo en otra ventana privada → «Crear mi cuenta» con ese correo → «Tener mi perfil en mi cuenta»: en sus «Mis inscripciones» ve la inscripción («Te inscribió Carlos Mendoza») sin el pago. Carlos ahora ve solo su nombre, la modalidad y el estado, con «Tiene su cuenta». En «Mi perfil», Diego aparece con «Ya cumplió 18» → «Ver ficha» → «Su propia cuenta» → su correo → «Enviar invitación».

13. **Ceder el cupo.** Como Jorge, «Inscripciones» → Caminata Ecológica Sacsayhuamán → «Ceder mi cupo»: el diálogo explica que la otra persona lo acepta desde su cuenta, con su perfil completo, y que el pago no cambia. Escribir `lucia.quispe@runkay.test` → «Enviar el enlace»: la tarjeta dice a quién se ofreció y hasta cuándo, con «Anular el ofrecimiento». El enlace `/ceder-cupo?token=…` está en `.demo/backend.log` (buscar «te cede su cupo»). Como Lucía, abrirlo → aceptar los términos → «Aceptar el cupo»: en sus «Mis inscripciones» aparece la caminata («Te cedieron este cupo») con su propio QR. Jorge ahora la ve como «Cupo cedido», sin el código del kit.

## Prueba automática del guion

`runkay-web/tests/demo-deportista.spec.ts` recorre los pasos 1 a 12 en un celular de 390×844 y guarda las capturas a 390 y 1440 px en `docs/demo-deportista/capturas/`. Con la demo recién levantada (`npm run demo -- --reset`, porque inscribe a la familia de Carlos), desde `runkay-web`:

```sh
RUNKAY_DEMO=1 RUNKAY_WEB_URL=http://127.0.0.1:3000 npx playwright test demo-deportista
```

Después, `npm run demo -- --reset` otra vez para dejar la base lista para presentar.

## Si algo falla en vivo

- Reiniciar con `npm run demo` (vuelve a sembrar los datos; `npm run demo -- --reset` deja la base como recién sembrada).
- Tener las capturas de `docs/demo-deportista/capturas/` como respaldo.
