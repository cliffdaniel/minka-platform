import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{m as t,x as n}from"./blocks-Cx5e9uPt.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{i,r as a}from"./react-Dccvczgi.js";import{n as o,t as s}from"./DocTable-Zeoh_T-5.js";function c(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(t,{title:`Foundations/Writing`}),`
`,(0,u.jsx)(n.h1,{id:`writing`,children:`Writing`}),`
`,(0,u.jsx)(n.p,{children:`Runkay talks to people who do sport and to the people who organize it, all over Peru. It sounds like a good event staff member: clear, warm and quick, never bureaucratic and never cute at the expense of clarity.`}),`
`,(0,u.jsx)(n.h2,{id:`languages`,children:`Languages`}),`
`,(0,u.jsxs)(n.ul,{children:[`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsxs)(n.strong,{children:[`Everything users read is in Spanish of Peru (`,(0,u.jsx)(n.code,{children:`es-PE`}),`):`]}),` screens, emails, WhatsApp messages, errors, notifications and legal texts.`]}),`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.strong,{children:`Everything else is in English:`}),` code, identifiers, comments, file names, commits, pull requests, Storybook titles, component names and these docs. In a story, the component's name and props are English and the text it shows is Spanish.`]}),`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsxs)(n.strong,{children:[`The product's name comes from `,(0,u.jsx)(n.code,{children:`BRAND_NAME`})]}),` in `,(0,u.jsx)(n.code,{children:`@runkay/rules`}),`, never typed by hand. In the logo, the wordmark is lowercase («runkay»); in a sentence it is «Runkay».`]}),`
`]}),`
`,(0,u.jsx)(n.h2,{id:`voice-and-tone`,children:`Voice and tone`}),`
`,(0,u.jsxs)(n.ul,{children:[`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.strong,{children:`Use «tú».`}),` «Inscríbete», «Completa tu perfil», «Revisa tu correo», never «usted» or «Ingrese».`]}),`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.strong,{children:`Concrete verbs.`}),` A button says what happens when you press it: «Publicar evento», «Pagar con Yape», «Descargar fotos». Avoid «Aceptar», «Enviar» or «Continuar» when a precise verb exists.`]}),`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.strong,{children:`Labels name the data`}),`: «Fecha de inicio», «Número de documento». Help text says how to fill the field, not what the field is.`]}),`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.strong,{children:`Short first.`}),` Put what matters first and cut what does not change what the user does.`]}),`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.strong,{children:`Calm in errors.`}),` Say what happened and what to do next, without blame or technical words: no «error 500», «token» or «payload».`]}),`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.strong,{children:`For every sport and every athlete.`}),` Global texts (sign-up, sign-in, home, menus and notices) never assume one sport, one kind of athlete or one city: «deportista», not «corredor»; «tu próximo evento», not «tu próxima carrera». An event's own page may use its sport's words.`]}),`
`]}),`
`,(0,u.jsx)(n.h2,{id:`messages`,children:`Messages`}),`
`,(0,u.jsx)(s,{caption:`Reusable messages`,columns:[`Situation`,`Example`,`Where it goes`],rows:[[`Main action`,`«Publicar evento»`,`The button at the end of the form.`],[`Fixable error`,`«El fin del evento debe ser posterior a su inicio.»`,`Under the field, and in the summary when the form is sent.`],[`Required field`,`«Completa este campo.»`,`Under the field.`],[`Format`,`«Usa al menos 12 caracteres.»`,`Under the field, as help before any error.`],[`Empty`,`«Aún no hay eventos.»`,`In the panel, with an action when the role can do something about it.`],[`Network error`,`«No pudimos cargar los eventos. Reintentar.»`,`In the panel that failed, keeping the data it had.`],[`Confirmation`,`«Perfil guardado.»`,`A quiet notice next to what changed.`]]}),`
`,(0,u.jsx)(n.h2,{id:`numbers-dates-and-money`,children:`Numbers, dates and money`}),`
`,(0,u.jsxs)(n.ul,{children:[`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.strong,{children:`Dates and times are Peru's`}),` (UTC−5): «sáb 14 mar», «14 de marzo de 2027». Weeks start on Monday.`]}),`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.strong,{children:`Times use 12 hours`}),` with «a. m.» and «p. m.»: «6:00 a. m.».`]}),`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.strong,{children:`Start and end are separate fields`}),`: «Fecha de inicio» and «Hora de inicio», «Fecha de fin» and «Hora de fin».`]}),`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.strong,{children:`Money is in soles`}),`: «S/ 30», with a space after the symbol, read as «30 soles».`]}),`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.strong,{children:`Numbers that line up`}),` (dates, prices, times, bib numbers and KPIs) use tabular figures.`]}),`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.strong,{children:`Phone numbers`}),` are Peruvian mobiles: «+51 987 654 321».`]}),`
`]}),`
`,(0,u.jsx)(n.h2,{id:`links-and-names`,children:`Links and names`}),`
`,(0,u.jsxs)(n.ul,{children:[`
`,(0,u.jsx)(n.li,{children:`A link says where it goes: «Ver ruta en Garmin Connect», not «clic aquí».`}),`
`,(0,u.jsx)(n.li,{children:`An external link says so, and opens in a new tab only when leaving would lose the user's work.`}),`
`,(0,u.jsx)(n.li,{children:`People's and events' names are shown as their owners wrote them; long names are truncated only with the full name available.`}),`
`]}),`
`,(0,u.jsx)(n.h2,{id:`words-we-use`,children:`Words we use`}),`
`,(0,u.jsx)(s,{caption:`Preferred words`,columns:[`Use`,`Instead of`,`Why`],rows:[[`deportista`,`corredor, runner, atleta`,`Runkay is for every sport and every athlete.`],[`evento`,`carrera, competencia`,`Events can be of any discipline.`],[`inscripción, inscribirse`,`registro, registrarse`,`What athletes do for an event.`],[`crear cuenta`,`registrarse`,`What everyone does once, for the app.`],[`iniciar sesión, cerrar sesión`,`login, logout, salir`,`Spanish, and clear about what ends.`],[`organizador`,`promotor, admin`,`The role that publishes events.`],[`kit`,`paquete, bolsa`,`What athletes pick up before the event.`],[`Foto referencial`,`imagen de ejemplo`,`A pack photo standing in for an event without its own.`]]})]})}function l(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=r(),a(),n(),o()})))()}d();export{l as default};