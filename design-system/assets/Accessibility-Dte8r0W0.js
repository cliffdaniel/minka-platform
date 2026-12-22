import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{m as t,x as n}from"./blocks-Cx5e9uPt.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{i,r as a}from"./react-Dccvczgi.js";import{a as o,f as s,p as c}from"./token-data-fD6YYFiL.js";import{n as l,t as u}from"./RetiredTokens-BbGxR2R7.js";import{n as d,t as f}from"./TargetSizes-C5khLb80.js";import{n as p,t as m}from"./TokenTable-C9etaSUq.js";var h,g,_,v;function y(){return(y=e((()=>{h=r(),g={outline:`var(--runkay-focus-ring) solid var(--runkay-color-focus-ring)`,outlineOffset:`var(--runkay-focus-offset)`,boxShadow:`0 0 0 calc(var(--runkay-focus-offset) + var(--runkay-focus-ring) + var(--runkay-focus-halo)) var(--runkay-color-focus-halo)`},_=[`cream`,`paper`,`soft`],v=()=>(0,h.jsx)(`ul`,{className:`sb-unstyled`,style:{display:`flex`,flexWrap:`wrap`,gap:`var(--runkay-space-4)`,margin:0,padding:0,listStyle:`none`,fontFamily:`var(--runkay-font-sans)`},children:_.map(e=>(0,h.jsxs)(`li`,{style:{display:`grid`,justifyItems:`start`,gap:`var(--runkay-space-4)`,padding:`var(--runkay-space-8)`,borderRadius:`var(--runkay-radius-24)`,border:`var(--runkay-border-hairline) solid var(--runkay-color-sand)`,background:`var(--runkay-color-${e})`,color:`var(--runkay-color-ink)`},children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,lang:`es-PE`,style:{...g,display:`inline-flex`,alignItems:`center`,minHeight:`var(--runkay-layout-target-size)`,padding:`0 var(--runkay-space-6)`,borderRadius:`var(--runkay-radius-pill)`,background:`var(--runkay-color-ink)`,color:`var(--runkay-color-cream)`,fontWeight:`var(--runkay-weight-semibold)`},children:`Inscríbete`}),(0,h.jsxs)(`code`,{style:{fontSize:`var(--runkay-text-small-size)`},children:[`on `,e]})]},e))})})))()}function b(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(t,{title:`Foundations/Accessibility`}),`
`,(0,S.jsx)(n.h1,{id:`accessibility`,children:`Accessibility`}),`
`,(0,S.jsxs)(n.p,{children:[`Runkay works for everyone who does sport, with a keyboard, a screen reader, a phone in one hand or the text at 200 %. Every screen meets `,(0,S.jsx)(n.strong,{children:`WCAG 2.2 AA`}),`, and the rules below are checked by tools wherever a tool can check them. They apply to every component of this Storybook and to every page built with them.`]}),`
`,(0,S.jsx)(n.h2,{id:`contrast`,children:`Contrast`}),`
`,(0,S.jsxs)(n.ul,{children:[`
`,(0,S.jsxs)(n.li,{children:[`Body text needs `,(0,S.jsx)(n.strong,{children:`4.5:1`}),`. Large text (24 px, or 18.66 px bold) needs `,(0,S.jsx)(n.strong,{children:`3:1`}),`. UI parts and focus rings need `,(0,S.jsx)(n.strong,{children:`3:1`}),`.`]}),`
`,(0,S.jsxs)(n.li,{children:[`Use only the text and background pairs listed on the `,(0,S.jsx)(n.a,{href:`?path=/docs/foundations-color--docs`,children:`Color`}),` page: a test measures every one of them.`]}),`
`,(0,S.jsxs)(n.li,{children:[(0,S.jsx)(n.strong,{children:`Badges and chips`}),` have solid backgrounds: ink on lime, cream on ink, or a status pair. Never white text on lime, and never small text on translucent glass.`]}),`
`,(0,S.jsxs)(n.li,{children:[(0,S.jsx)(n.strong,{children:`Text on photos`}),` always sits on `,(0,S.jsx)(n.code,{children:`gradient.photo-scrim`}),` (see `,(0,S.jsx)(n.a,{href:`?path=/docs/foundations-photography--docs`,children:`Photography`}),`).`]}),`
`,(0,S.jsx)(n.li,{children:`Color never carries meaning alone: a status has a word or an icon, a required field says so, an error says what is wrong.`}),`
`]}),`
`,(0,S.jsx)(n.h2,{id:`focus-and-keyboard`,children:`Focus and keyboard`}),`
`,(0,S.jsx)(n.p,{children:`Everything that works with a pointer works with a keyboard, in an order that follows the reading order. Focus is always visible: an ink outline with a lime halo outside it, drawn from the tokens below. It reaches 3:1 on every light surface.`}),`
`,(0,S.jsx)(v,{}),`
`,(0,S.jsx)(m,{caption:`Focus ring`,tokens:[...c(`focus`),s(`color.focus-ring`),s(`color.focus-halo`)]}),`
`,(0,S.jsxs)(n.ul,{children:[`
`,(0,S.jsxs)(n.li,{children:[`Use `,(0,S.jsx)(n.code,{children:`:focus-visible`}),`, so the ring shows for the keyboard and not on every click.`]}),`
`,(0,S.jsx)(n.li,{children:`Every page starts with a «Saltar al contenido» skip link.`}),`
`,(0,S.jsxs)(n.li,{children:[`Dialogs and sheets move focus inside, keep it there, and return it to the control that opened them. `,(0,S.jsx)(n.code,{children:`Escape`}),` closes any overlay.`]}),`
`,(0,S.jsx)(n.li,{children:`Menus, listboxes, tabs, date pickers and segmented controls use arrow keys, the way React Aria implements them.`}),`
`,(0,S.jsx)(n.li,{children:`When a form fails, focus moves to the first field with an error.`}),`
`]}),`
`,(0,S.jsx)(u,{groups:[`focus`]}),`
`,(0,S.jsx)(n.p,{children:`The components that still use the legacy ring (2 px, green) move to this one in blocks B and C.`}),`
`,(0,S.jsx)(n.h2,{id:`targets`,children:`Targets`}),`
`,(0,S.jsx)(n.p,{children:`Every pointer target is at least 24 × 24 px (WCAG 2.2, 2.5.8). Main actions, and every target on phones, aim for the larger size. Small icons keep the full target around them.`}),`
`,(0,S.jsx)(f,{}),`
`,(0,S.jsx)(n.h2,{id:`motion`,children:`Motion`}),`
`,(0,S.jsxs)(n.ul,{children:[`
`,(0,S.jsxs)(n.li,{children:[`Everything respects `,(0,S.jsx)(n.code,{children:`prefers-reduced-motion`}),`: movement becomes an instant change, loops stop and Wiku holds a still pose. Animations never decide what is shown, so the content and its order are the same with motion off.`]}),`
`,(0,S.jsx)(n.li,{children:`Nothing flashes more than three times a second.`}),`
`,(0,S.jsx)(n.li,{children:`Animations never block input: a user can click, type or leave while something moves.`}),`
`,(0,S.jsxs)(n.li,{children:[`In Storybook, the `,(0,S.jsx)(n.strong,{children:`Motion`}),` item in the toolbar forces reduced or full motion for every story, to check both without changing the system setting. See `,(0,S.jsx)(n.a,{href:`?path=/docs/foundations-motion--docs`,children:`Motion`}),`.`]}),`
`]}),`
`,(0,S.jsx)(n.h2,{id:`semantics`,children:`Semantics`}),`
`,(0,S.jsxs)(n.ul,{children:[`
`,(0,S.jsxs)(n.li,{children:[`One `,(0,S.jsx)(n.code,{children:`h1`}),` per page, and headings in order.`]}),`
`,(0,S.jsxs)(n.li,{children:[`Landmarks: `,(0,S.jsx)(n.code,{children:`header`}),`, `,(0,S.jsx)(n.code,{children:`nav`}),`, `,(0,S.jsx)(n.code,{children:`main`}),`, `,(0,S.jsx)(n.code,{children:`aside`}),` and `,(0,S.jsx)(n.code,{children:`footer`}),`.`]}),`
`,(0,S.jsxs)(n.li,{children:[(0,S.jsx)(n.code,{children:`<a>`}),` for navigation, `,(0,S.jsx)(n.code,{children:`<button>`}),` for actions.`]}),`
`,(0,S.jsxs)(n.li,{children:[`Lists are `,(0,S.jsx)(n.code,{children:`ul`}),` or `,(0,S.jsx)(n.code,{children:`ol`}),`. Tables are `,(0,S.jsx)(n.code,{children:`table`}),` with `,(0,S.jsx)(n.code,{children:`th`}),`, `,(0,S.jsx)(n.code,{children:`scope`}),` and a caption.`]}),`
`,(0,S.jsxs)(n.li,{children:[`Dates use `,(0,S.jsx)(n.code,{children:`<time dateTime>`}),`. Prices are read with their currency («S/ 30» is read as «30 soles»).`]}),`
`,(0,S.jsxs)(n.li,{children:[`Icon-only buttons have a name; icons next to their label are decorative (see `,(0,S.jsx)(n.a,{href:`?path=/docs/foundations-icons--docs`,children:`Icons`}),`).`]}),`
`]}),`
`,(0,S.jsx)(n.h2,{id:`forms`,children:`Forms`}),`
`,(0,S.jsxs)(n.ul,{children:[`
`,(0,S.jsxs)(n.li,{children:[`Every field has a visible label, unique on the page. Help goes under the field and is linked with `,(0,S.jsx)(n.code,{children:`aria-describedby`}),`.`]}),`
`,(0,S.jsxs)(n.li,{children:[`The browser's own validation bubbles are off: the message, in Spanish, goes under the field, linked with `,(0,S.jsx)(n.code,{children:`aria-describedby`}),`, and the field gets `,(0,S.jsx)(n.code,{children:`aria-invalid`}),`. Errors are announced (`,(0,S.jsx)(n.code,{children:`aria-live="polite"`}),`).`]}),`
`,(0,S.jsx)(n.li,{children:`A failed submit keeps everything the user typed, says what to fix and moves focus to the first field with an error. Each message disappears when its field changes.`}),`
`,(0,S.jsx)(n.li,{children:`Messages say what is missing or how to fix it, without jargon: «Completa este campo.», «Usa al menos 12 caracteres.»`}),`
`,(0,S.jsx)(n.li,{children:`A button keeps its label while it works, says it is busy and does not submit twice.`}),`
`]}),`
`,(0,S.jsx)(n.h2,{id:`language-and-media`,children:`Language and media`}),`
`,(0,S.jsxs)(n.ul,{children:[`
`,(0,S.jsxs)(n.li,{children:[`Pages declare `,(0,S.jsx)(n.code,{children:`lang="es-PE"`}),`; React Aria and the dates use the `,(0,S.jsx)(n.code,{children:`es-PE`}),` locale.`]}),`
`,(0,S.jsxs)(n.li,{children:[`Every image has a Spanish `,(0,S.jsx)(n.code,{children:`alt`}),`, or an empty one when it is decorative.`]}),`
`,(0,S.jsx)(n.li,{children:`Media have alternatives: a QR code shows the bib number as text next to it, and the selfie camera offers a photo upload instead.`}),`
`]}),`
`,(0,S.jsx)(n.h2,{id:`reading-and-zoom`,children:`Reading and zoom`}),`
`,(0,S.jsxs)(n.ul,{children:[`
`,(0,S.jsx)(n.li,{children:`Text scales to 200 % without clipping or overlapping.`}),`
`,(0,S.jsx)(n.li,{children:`At 320 px wide, the page scrolls only vertically (WCAG 1.4.10).`}),`
`,(0,S.jsx)(n.li,{children:`Long names, places and amounts wrap or truncate with their full text available; nothing overflows its box.`}),`
`]}),`
`,(0,S.jsx)(n.h2,{id:`how-it-is-checked`,children:`How it is checked`}),`
`,(0,S.jsxs)(n.ul,{children:[`
`,(0,S.jsxs)(n.li,{children:[(0,S.jsx)(n.strong,{children:`Every story is an accessibility test.`}),` The preview sets `,(0,S.jsx)(n.code,{children:`parameters.a11y.test = 'error'`}),`, so the accessibility addon (axe) fails a story with any violation.`]}),`
`,(0,S.jsxs)(n.li,{children:[(0,S.jsx)(n.strong,{children:(0,S.jsx)(n.code,{children:`npm run test:stories`})}),` runs every story as a test in a real browser (Vitest browser mode with `,(0,S.jsx)(n.code,{children:`@storybook/addon-vitest`}),`): the story renders, its `,(0,S.jsx)(n.code,{children:`play`}),` function passes, nothing logs `,(0,S.jsx)(n.code,{children:`console.error`}),` and axe finds no violations. Run it before every pull request that touches a component or a story; the `,(0,S.jsx)(n.strong,{children:`Run tests`}),` button in Storybook's sidebar runs the same tests.`]}),`
`,(0,S.jsxs)(n.li,{children:[(0,S.jsx)(n.strong,{children:`Lint`}),`: `,(0,S.jsx)(n.code,{children:`eslint-plugin-jsx-a11y`}),` (strict) runs at error level on every component.`]}),`
`,(0,S.jsxs)(n.li,{children:[(0,S.jsx)(n.strong,{children:`Contrast`}),`: `,(0,S.jsx)(n.code,{children:`tokens.a11y.test.ts`}),` measures every allowed color pair.`]}),`
`,(0,S.jsxs)(n.li,{children:[(0,S.jsx)(n.strong,{children:`Routes`}),`: the redesign adds axe on every route with Playwright (`,(0,S.jsx)(n.code,{children:`@axe-core/playwright`}),`), with zero serious or critical issues.`]}),`
`,(0,S.jsxs)(n.li,{children:[(0,S.jsx)(n.strong,{children:`By hand`}),`, on the main flows (sign in, register for an event, pay, find photos, confirm a payment, deliver a kit):`,`
`,(0,S.jsxs)(n.ul,{children:[`
`,(0,S.jsxs)(n.li,{children:[`a keyboard pass with `,(0,S.jsx)(n.code,{children:`Tab`}),`, `,(0,S.jsx)(n.code,{children:`Shift + Tab`}),`, `,(0,S.jsx)(n.code,{children:`Enter`}),`, `,(0,S.jsx)(n.code,{children:`Space`}),`, the arrows and `,(0,S.jsx)(n.code,{children:`Escape`}),`;`]}),`
`,(0,S.jsx)(n.li,{children:`a screen reader pass with NVDA or VoiceOver;`}),`
`,(0,S.jsx)(n.li,{children:`widths of 320, 390, 768, 1024 and 1440 px, with zoom and long text;`}),`
`,(0,S.jsx)(n.li,{children:`once with reduced motion.`}),`
`]}),`
`]}),`
`]})]})}function x(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,S.jsx)(t,{...e,children:(0,S.jsx)(b,{...e})}):b(e)}var S;function C(){return(C=e((()=>{S=r(),a(),n(),y(),l(),d(),p(),o()})))()}C();export{x as default};