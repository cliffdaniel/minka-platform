# Documentos firmados en Runkay (borrador)

> **Pendiente de revisión legal.** Borrador escrito a partir del código (bloque D de `.agents/tasks/archive/payments-signing/`), no por un abogado. Nada de este texto afirma que Runkay ya cumple una norma: describe lo que hace la plataforma y propone lo que falta decidir. Las referencias a normas son para que el abogado las confirme.

## 1. Qué es

El organizador de un evento puede pedir que los inscritos firmen documentos antes del evento: un deslinde de responsabilidad, la autorización de un apoderado, el reglamento, etc. El documento lo escribe y lo sube el organizador (PDF de hasta 10 MB); Runkay solo lo muestra, registra la firma y guarda la evidencia.

En todos los textos de Runkay se llama **firma electrónica**. No es una firma digital con certificado (Ley 27269, Ley de Firmas y Certificados Digitales, y su reglamento, D.S. 052-2008-PCM y modificatorias): Runkay no emite certificados ni usa el DNI electrónico.

## 2. Para qué se usan

- Que el organizador tenga constancia de que cada participante (o su apoderado) leyó y aceptó sus documentos antes del evento.
- Que quien firmó tenga su copia y pueda probar qué firmó y cuándo.
- Que un tercero pueda comprobar en `/verificar/<código>` que el documento existe y no cambió, sin ver los datos de nadie.

Runkay no usa los documentos firmados para nada más: no los analiza, no los comparte con otros organizadores ni los usa para publicidad.

## 3. Quién firma

- **Adulto inscrito:** firma él mismo, desde su propia cuenta. Si lo inscribió otra persona, esa persona no puede firmar por él.
- **Menor de edad:** firma uno de sus apoderados activos en Runkay, con la leyenda «Firmo como apoderado de <nombre del menor>». Basta la firma de un apoderado.
- El organizador elige, por documento, si lo firman los adultos, los apoderados de los menores o ambos.

## 4. Cómo se firma y qué evidencia se guarda

1. El documento se muestra completo dentro de la página. Quien firma marca «Leí el documento completo».
2. Firma dibujando con el dedo o el mouse, o escribiendo su nombre completo. Ve el nombre y el documento de identidad de su perfil, tal como irán en la hoja de firmas.
3. Confirma con un código de 6 dígitos (vence en 10 minutos, 5 intentos) enviado a su correo o, si la cuenta no tiene correo, a su WhatsApp. El código se guarda como hash.
4. Runkay agrega al PDF una **«Hoja de firmas»** con: título y versión del documento, evento y organizador, nombre y documento de quien firma (y el menor representado), la imagen o el nombre escrito, fecha y hora de Lima, IP y dispositivo resumido, el canal del código enmascarado, la huella SHA-256 del original, el código de verificación y la dirección `/verificar/<código>`.
5. Calcula la huella SHA-256 del PDF firmado y guarda un registro de evidencia que no se edita ni se borra desde la plataforma.

Revisar: si esta evidencia es suficiente para probar la manifestación de voluntad por medios electrónicos (Código Civil, artículos 141 y 141-A, modificados por la Ley 27291) frente al organizador, a quien firmó o a un juez, y si conviene sumar algo (por ejemplo, la foto del documento de identidad o la firma digital con certificado para ciertos documentos).

## 5. Versiones

Un documento con firmas no se edita. Si el organizador sube un cambio, se crea una versión nueva: las firmas anteriores siguen atadas a su versión y el organizador decide si la nueva pide firmar otra vez a quienes ya firmaron. Revisar si el organizador debe avisar a los inscritos cuando cambia un documento y cuál de las versiones lo obliga.

## 6. Quién puede ver un documento firmado

- Quien firmó, el apoderado del menor representado, el organizador del evento y el super administrador de Runkay.
- Siempre privado: se descarga con enlaces que vencen (15 minutos en la web; 7 días en el correo con la copia).
- La verificación pública solo dice si es válido, el título, el evento, la fecha, la huella y las **iniciales** de quien firmó. Nunca el nombre completo, el documento de identidad, la firma ni el PDF.

## 7. Conservación (propuesta)

Hoy Runkay **no borra** los documentos firmados ni la evidencia. Propuesta para que el abogado decida:

- Conservar el PDF firmado y la evidencia **hasta 2 años después de la fecha del evento**, plazo de la acción por responsabilidad extracontractual (Código Civil, artículo 2001, inciso 4); o hasta **10 años** si se quiere cubrir la acción personal (inciso 1).
- Al vencer el plazo, borrar el PDF firmado y la imagen de la firma, y conservar solo la huella y el código, para que `/verificar` siga respondiendo sin datos personales.
- Si el organizador cierra su cuenta, los documentos de sus eventos siguen el mismo plazo.

## 8. Lo que el organizador asume

- El contenido de sus documentos es suyo: Runkay no revisa si es válido ni si sus cláusulas son abusivas (Código de Protección y Defensa del Consumidor).
- Revisar si hace falta una cláusula en los términos del organizador que lo diga y que lo haga responsable del tratamiento de los datos de los documentos que descarga (incluido el ZIP con todos los firmados).

## 9. Datos personales

Los documentos firmados, la imagen de la firma, la IP y el dispositivo son datos personales (Ley 29733). No van a los registros de la aplicación ni completos ni en parte. Revisar si basta la política de privacidad vigente o si hace falta informarlo en el paso de firma con un consentimiento aparte, y si la transferencia del PDF al almacenamiento del proveedor de nube es una transferencia internacional.
