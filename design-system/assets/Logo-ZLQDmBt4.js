import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{m as t,n,o as r,x as i}from"./blocks-Cx5e9uPt.js";import{t as a}from"./jsx-runtime-mpJRzLmx.js";import{i as o,r as s}from"./react-Dccvczgi.js";import{a as c,t as l}from"./token-data-fD6YYFiL.js";import{i as u,r as d,t as f}from"./Logo-DR598Wzo.js";import{a as p,c as m,i as h,n as g,o as _,r as v,s as y,t as b}from"./Logo.stories-CAmWfiXA.js";import{t as x}from"./Logo-uwYdJIq9.js";var S,C,w,T;function E(){return(E=e((()=>{S=a(),d(),x(),c(),C=48,w=[{rule:`Don’t stretch or squash it.`,art:(0,S.jsx)(f,{size:32}),transform:`scaleX(1.5)`},{rule:`Don’t rotate it.`,art:(0,S.jsx)(f,{size:32}),transform:`rotate(-14deg)`},{rule:`Don’t recolor it: ink, cream or lime only, by background.`,art:(0,S.jsx)(u,{size:C,paint:{background:l(`cream`),color:l(`chart-violet`),radius:0}})},{rule:`Don’t put it on a background that hides it, like lime on cream.`,art:(0,S.jsx)(u,{size:C,paint:{background:l(`cream`),color:l(`lime`),radius:0}})}],T=()=>(0,S.jsx)(`ul`,{className:`sb-unstyled`,style:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(12rem, 1fr))`,gap:`var(--runkay-space-4)`,margin:0,padding:0,listStyle:`none`,color:`var(--runkay-color-ink)`,fontFamily:`var(--runkay-font-sans)`,fontSize:`var(--runkay-text-small-size)`,lineHeight:`var(--runkay-text-small-line)`},children:w.map(({rule:e,art:t,transform:n})=>(0,S.jsxs)(`li`,{style:{display:`grid`,gridTemplateRows:`auto 1fr`,gap:`var(--runkay-space-3)`,padding:`var(--runkay-space-4)`,border:`var(--runkay-border-strong) solid var(--runkay-color-danger)`,borderRadius:`var(--runkay-radius-14)`,background:`var(--runkay-color-cream)`},children:[(0,S.jsx)(`span`,{"aria-hidden":`true`,style:{display:`grid`,placeItems:`center`,height:`var(--runkay-space-20)`,overflow:`hidden`},children:(0,S.jsx)(`span`,{style:{display:`inline-flex`,transform:n},children:t})}),(0,S.jsx)(`strong`,{style:{color:`var(--runkay-color-danger)`},children:e})]},e))})})))()}function D(e){let i={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...e.components};return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(t,{of:h}),`
`,(0,k.jsx)(i.h1,{id:`logo`,children:`Logo`}),`
`,(0,k.jsxs)(i.p,{children:[`The Runkay logo is `,(0,k.jsx)(i.strong,{children:`«La R veloz»`}),`: a heavy italic R with three speed cuts in its stem, next to the lowercase wordmark «runkay» in Geist Bold. The R alone is the mark; it is also the app icon. The owner chose both on December 20, 2026. The source drawings are in `,(0,k.jsx)(i.code,{children:`docs/brand/`}),`.`]}),`
`,(0,k.jsx)(n,{of:v}),`
`,(0,k.jsx)(r,{of:v}),`
`,(0,k.jsx)(i.h2,{id:`components`,children:`Components`}),`
`,(0,k.jsxs)(i.ul,{children:[`
`,(0,k.jsxs)(i.li,{children:[(0,k.jsx)(i.code,{children:`Logo`}),` (`,(0,k.jsx)(i.code,{children:`foundations/Logo`}),`) draws the mark and the wordmark (`,(0,k.jsx)(i.code,{children:`variant="full"`}),`) or the mark alone (`,(0,k.jsx)(i.code,{children:`variant="mark"`}),`). `,(0,k.jsx)(i.code,{children:`size`}),` is the side of the mark in px; the wordmark scales with it. `,(0,k.jsx)(i.code,{children:`surface`}),` picks the colors for the background behind it. It is announced once, as «Runkay»: the name comes from `,(0,k.jsx)(i.code,{children:`BRAND_NAME`}),` in `,(0,k.jsx)(i.code,{children:`@runkay/rules`}),`, never typed by hand.`]}),`
`,(0,k.jsxs)(i.li,{children:[(0,k.jsx)(i.code,{children:`BrandMark`}),` (`,(0,k.jsx)(i.code,{children:`foundations/BrandMark`}),`) is the bare R in `,(0,k.jsx)(i.code,{children:`currentColor`}),`. With `,(0,k.jsx)(i.code,{children:`paint`}),` it draws the app icon tile, so `,(0,k.jsx)(i.code,{children:`next/og`}),` can render the favicon and the app icons from the same path.`]}),`
`]}),`
`,(0,k.jsx)(i.h2,{id:`on-which-backgrounds`,children:`On which backgrounds`}),`
`,(0,k.jsx)(n,{of:y}),`
`,(0,k.jsx)(n,{of:_}),`
`,(0,k.jsxs)(i.ul,{children:[`
`,(0,k.jsxs)(i.li,{children:[(0,k.jsx)(i.strong,{children:`Light backgrounds`}),` (`,(0,k.jsx)(i.code,{children:`cream`}),`, `,(0,k.jsx)(i.code,{children:`paper`}),`, `,(0,k.jsx)(i.code,{children:`soft`}),`, `,(0,k.jsx)(i.code,{children:`panel-bg`}),`): ink R and green wordmark. `,(0,k.jsx)(i.code,{children:`surface="light"`}),`, the default.`]}),`
`,(0,k.jsxs)(i.li,{children:[(0,k.jsx)(i.strong,{children:`Ink`}),`: cream R and wordmark. `,(0,k.jsx)(i.code,{children:`surface="dark"`}),`.`]}),`
`,(0,k.jsxs)(i.li,{children:[(0,k.jsx)(i.strong,{children:`Brand green`}),`: lime R and cream wordmark. `,(0,k.jsx)(i.code,{children:`surface="brand"`}),`.`]}),`
`,(0,k.jsxs)(i.li,{children:[(0,k.jsx)(i.strong,{children:`Lime`}),` only as the app icon: an ink R on a lime tile.`]}),`
`,(0,k.jsxs)(i.li,{children:[(0,k.jsx)(i.strong,{children:`On a photo`}),` only on a solid plate of one of the colors above, never straight on the image.`]}),`
`]}),`
`,(0,k.jsx)(i.h2,{id:`app-icon`,children:`App icon`}),`
`,(0,k.jsx)(n,{of:b}),`
`,(0,k.jsxs)(i.p,{children:[`The favicon, the PWA icons and the Android and iOS launcher icons are the R at 75 % on a lime tile with rounded corners. After changing the mark, regenerate `,(0,k.jsx)(i.code,{children:`app/favicon.ico`}),` with `,(0,k.jsx)(i.code,{children:`node scripts/brand-favicon.mjs`}),`.`]}),`
`,(0,k.jsx)(i.h2,{id:`clear-space`,children:`Clear space`}),`
`,(0,k.jsx)(n,{of:g}),`
`,(0,k.jsxs)(i.p,{children:[`Keep at least `,(0,k.jsx)(i.strong,{children:`a quarter of the mark's side`}),` free on every side (12 px around a 48 px mark). Nothing enters that space: no text, no edge of a card, no other logo.`]}),`
`,(0,k.jsx)(i.h2,{id:`minimum-size`,children:`Minimum size`}),`
`,(0,k.jsx)(n,{of:p}),`
`,(0,k.jsxs)(i.ul,{children:[`
`,(0,k.jsxs)(i.li,{children:[(0,k.jsx)(i.strong,{children:`16 px`}),` for the mark alone (the favicon).`]}),`
`,(0,k.jsxs)(i.li,{children:[(0,k.jsx)(i.strong,{children:`24 px`}),` for the mark with the wordmark.`]}),`
`]}),`
`,(0,k.jsx)(i.p,{children:`Below these sizes the speed cuts close up and the R stops reading.`}),`
`,(0,k.jsx)(i.h2,{id:`dont`,children:`Don't`}),`
`,(0,k.jsx)(T,{}),`
`,(0,k.jsx)(i.p,{children:`Also never outline the R, fill its speed cuts, add effects (shadows, gradients, glows), rebuild the wordmark in another typeface or put the logo on a photo without a solid plate.`})]})}function O(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,k.jsx)(t,{...e,children:(0,k.jsx)(D,{...e})}):D(e)}var k;function A(){return(A=e((()=>{k=a(),s(),i(),m(),E()})))()}A();export{O as default};