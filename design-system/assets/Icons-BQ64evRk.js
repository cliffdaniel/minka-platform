import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{d as t,f as n,m as r,n as i,o as a,x as o}from"./blocks-Cx5e9uPt.js";import{t as s}from"./jsx-runtime-mpJRzLmx.js";import{i as c,r as l}from"./react-Dccvczgi.js";import{n as u,t as d}from"./Icon-DxzxxILM.js";import{t as f}from"./Icon-CD_een2U.js";import{a as p,i as m,n as h,o as g,r as _,t as v}from"./Icon.stories-DMgBgGOs.js";var y,b;function x(){return(x=e((()=>{y=s(),o(),f(),b=()=>(0,y.jsx)(`div`,{style:{color:`var(--runkay-color-ink)`},children:(0,y.jsx)(t,{children:u.map(e=>(0,y.jsx)(n,{name:e,children:(0,y.jsx)(d,{name:e,size:24})},e))})})})))()}function S(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...c(),...e.components};return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(r,{of:h,name:`Docs`}),`
`,(0,w.jsx)(t.h1,{id:`icons`,children:`Icons`}),`
`,(0,w.jsxs)(t.p,{children:[`Runkay has one icon set: `,u.length,` stroke icons drawn on a 24 × 24 grid with round caps and joins, rendered by the `,(0,w.jsx)(t.code,{children:`Icon`}),` component (`,(0,w.jsx)(t.code,{children:`foundations/Icon`}),`). Icons take the color of the text around them, so they always match it and inherit its contrast. There is one icon per discipline, and a test (`,(0,w.jsx)(t.code,{children:`icon.test.ts`}),`) fails if a discipline has none.`]}),`
`,(0,w.jsx)(t.h2,{id:`the-set`,children:`The set`}),`
`,(0,w.jsx)(b,{}),`
`,(0,w.jsx)(t.h2,{id:`the-component`,children:`The component`}),`
`,(0,w.jsx)(i,{of:v}),`
`,(0,w.jsx)(a,{of:v}),`
`,(0,w.jsxs)(t.ul,{children:[`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.code,{children:`name`}),`: the icon, from the set above.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.code,{children:`size`}),`: the side in px. Default 20.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.code,{children:`tone`}),`: `,(0,w.jsx)(t.code,{children:`current`}),` (the text color, the default) or a semantic color: `,(0,w.jsx)(t.code,{children:`brand`}),`, `,(0,w.jsx)(t.code,{children:`muted`}),`, `,(0,w.jsx)(t.code,{children:`success`}),`, `,(0,w.jsx)(t.code,{children:`warning`}),`, `,(0,w.jsx)(t.code,{children:`danger`}),`, `,(0,w.jsx)(t.code,{children:`info`}),`.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.code,{children:`label`}),`: the accessible name, only when the icon is the only thing that says something.`]}),`
`]}),`
`,(0,w.jsx)(t.h2,{id:`sizes`,children:`Sizes`}),`
`,(0,w.jsx)(i,{of:m}),`
`,(0,w.jsxs)(t.ul,{children:[`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.strong,{children:`16`}),` next to metadata (dates, places, counts) and inside chips.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.strong,{children:`20`}),` in navigation, menus and inside buttons, next to their label.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.strong,{children:`24`}),` for main actions and icon-only buttons.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.strong,{children:`32 and up`}),` only for empty states and illustrations, never as a button.`]}),`
`]}),`
`,(0,w.jsxs)(t.p,{children:[`The icon is not the target: an icon-only button keeps a target of at least `,(0,w.jsx)(t.code,{children:`layout.target-min`}),` (`,(0,w.jsx)(t.code,{children:`layout.target-size`}),` for main actions), whatever the icon's size. See `,(0,w.jsx)(t.a,{href:`?path=/docs/foundations-layout-and-grid--docs`,children:`Layout and grid`}),`.`]}),`
`,(0,w.jsx)(t.h2,{id:`color`,children:`Color`}),`
`,(0,w.jsx)(i,{of:p}),`
`,(0,w.jsxs)(t.p,{children:[`Status icons use their status color and always go with a word: the icon is a cue, never the only one. On a colored background, leave the tone as `,(0,w.jsx)(t.code,{children:`current`}),` so the icon takes the text color of that surface.`]}),`
`,(0,w.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,w.jsx)(i,{of:_}),`
`,(0,w.jsxs)(t.ul,{children:[`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.strong,{children:`Decorative by default.`}),` Without `,(0,w.jsx)(t.code,{children:`label`}),`, the icon is `,(0,w.jsx)(t.code,{children:`aria-hidden`}),`: the text next to it already says everything.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsxs)(t.strong,{children:[`Meaningful icons get a `,(0,w.jsx)(t.code,{children:`label`})]}),` (in Spanish): the icon becomes `,(0,w.jsx)(t.code,{children:`role="img"`}),` with that name, like the «Completado» check above.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.strong,{children:`Icon-only buttons name the button, not the icon.`}),` Use `,(0,w.jsx)(t.code,{children:`IconButton`}),` with its `,(0,w.jsx)(t.code,{children:`label`}),`; the icon inside stays decorative.`]}),`
`,(0,w.jsx)(t.li,{children:`Destinations (menus, tabs, navigation) pair an icon with visible text.`}),`
`]}),`
`,(0,w.jsx)(t.h2,{id:`adding-an-icon`,children:`Adding an icon`}),`
`,(0,w.jsxs)(t.ul,{children:[`
`,(0,w.jsx)(t.li,{children:`Draw it on the 24 × 24 grid as strokes only: no fills, round caps and joins, the same visual weight as its neighbors.`}),`
`,(0,w.jsxs)(t.li,{children:[`Add its path to `,(0,w.jsx)(t.code,{children:`iconPaths`}),` in `,(0,w.jsx)(t.code,{children:`foundations/Icon/Icon.tsx`}),` with an English kebab-case name (`,(0,w.jsx)(t.code,{children:`map-pin`}),`, `,(0,w.jsx)(t.code,{children:`log-out`}),`).`]}),`
`,(0,w.jsxs)(t.li,{children:[`That is all: it shows up on this page and in the `,(0,w.jsx)(t.code,{children:`name`}),` control by itself.`]}),`
`]})]})}function C(e={}){let{wrapper:t}={...c(),...e.components};return t?(0,w.jsx)(t,{...e,children:(0,w.jsx)(S,{...e})}):S(e)}var w;function T(){return(T=e((()=>{w=s(),l(),o(),f(),g(),x()})))()}T();export{C as default};