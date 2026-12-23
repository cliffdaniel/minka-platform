# Photographer demo

A photographer finds their past events already on Runkay, uploads photos in bulk, sees which athletes appear by their bib and tells each one by WhatsApp. It runs **only on this computer**: nothing is published and no message leaves it.

## Start it

1. Put the private data in `imports/photographer-demo/` (ignored by Git): `events.json`, `photographer.json`, `images/` and `to-upload/`. Never commit it: it has names, covers and photos.
2. Run `npm run demo -- --photographer` (add `--reset` to start over). It prints the accounts, the password and the link of each album; the links are the same on every computer and after `--reset` (a demo created before 2026-12-23 needs one `--reset`). It uses its own PostgreSQL (container `runkay-demo-postgres`, volume `runkay-demo_postgres_data`, port 5433) and ports 4100 and 3100, so it runs next to development without touching its database.
3. Real photos, only with the photographer's permission: put them in `photos/<event-key>/` named with the bib (`dorsal-504_01.jpg`) and run it again. They replace the generated ones of that event.

`npm run demo:photographer -w runkay-backend` alone shows what it would create; `--apply` creates it. It refuses to run on the beta, in production, on a remote database or storage, or with a real sender of mail, WhatsApp, payments or face search. An event without a confirmed date is left out and reported.

## Three-minute path

| Minute | Account                        | What to show                                                                                                                               |
| ------ | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 0:00   | none                           | The photographer's public page with their albums, and a finished event with its cover                                                      |
| 0:30   | `dorsal-504@demo.example.test` | «Mis fotos»: their photos of two events are already there                                                                                  |
| 1:00   | `fotografo@demo.example.test`  | «Maratón Ecológica 10K»: drop the eight photos of `to-upload/`, press «Confirmar sugerencias con confianza alta» and «Publicar álbum»      |
| 2:00   | the same                       | «Deportistas encontrados»: three athletes, a bib nobody registered, the message and «Enviar avisos» (written to the API's log, never sent) |
| 2:30   | `dorsal-640@demo.example.test` | «Mis fotos»: the photos just uploaded                                                                                                      |

The athletes are fictional. The generated photos say «Foto de demostración» and mark where the photographer's own watermark goes.

## What is real and what is not

- **Real product:** «Mis fotos ya tienen marca», the bib matches, the notice per athlete and its limits (adults with their own registration who accepted the notices, at most two messages per event).
- **Development only:** bibs are read from the file name. Reading them from the image needs the Rekognition reader, never tested against AWS.
- **Not included:** a logo as watermark, face matching in the bulk upload and the delivery of edited photos.
