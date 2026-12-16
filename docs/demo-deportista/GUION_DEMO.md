# Guion de la demo del deportista (sábado 19 de diciembre de 2026)

Duración objetivo: 10 minutos. Se muestra en un celular (y se repite rápido en la PC). El agente actualiza las cuentas y contraseñas reales al terminar el seed (fase 8 de [INSTRUCCIONES.md](INSTRUCCIONES.md)).

## Antes de empezar

- En el computador: `npm run demo` desde la raíz de `minka-platform`.
- En el celular, en la misma red Wi-Fi: abrir `http://<IP-del-computador>:3000`. _(El agente completa aquí cómo obtener la IP en Windows, macOS y Linux.)_
- Cuentas de demo: _(el agente las completa)_
  - Deportista: Lucía Quispe
  - Apoderado: Carlos Mendoza, con Mateo (9) y Valeria (15)
  - Deportista con perfil a medias: Rosa Huamán
  - Organizador demo
  - Super administrador

## Recorrido

1. **Descubrir.** Portada → «Eventos» → filtrar «cerca de mí» y «para mis hijos». Guardar un evento con el corazón.
2. **Registrarse.** Crear una cuenta nueva y pasar el asistente de 3 pasos (tú, tus deportes, contacto de emergencia).
3. **Agregar a los hijos.** «Personas a mi cargo» → agregar a un menor con la declaración del apoderado.
4. **Inscribir a la familia.** Entrar como Carlos → evento con carrera infantil → «Inscribirme» → marcar «Yo», Mateo y Valeria → cada uno ve solo las modalidades de su edad → datos prellenados → autorización del apoderado → total.
5. **Pagar con Yape.** Ver el Yape del organizador, copiar el número, subir la captura.
6. **El organizador confirma.** Entrar como organizador → Inscritos → ver la captura → confirmar.
7. **Mis inscripciones.** Volver como Carlos → ver las tres confirmadas, el QR para el kit y «Agregar al calendario».
8. **Entrega de kit.** Como organizador, abrir el QR o escribir el código y marcar «kit entregado».
9. **Después del evento.** Evento pasado → resultados oficiales (menores con iniciales) → evento sin cronometraje → registrar un tiempo con enlace de Strava, marcado como no oficial.
10. **Pasaporte.** Lucía → pasaporte con historial, marcas, logros y fotos; mostrar que es público por elección. Carlos → pasaporte de Mateo, visible solo para él.
11. **Privacidad.** Mostrar que los datos de salud solo aparecen en la vista de emergencia del organizador y que el staff no los ve.

## Si algo falla en vivo

- Reiniciar con `npm run demo` (vuelve a sembrar los datos de demo).
- Tener las capturas de `docs/demo-deportista/capturas/` como respaldo.
