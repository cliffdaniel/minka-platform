import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{m as t,n,x as r}from"./blocks-Cx5e9uPt.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";import{i as a,r as o}from"./react-Dccvczgi.js";import{a as s,f as c,o as l,p as u}from"./token-data-fD6YYFiL.js";import{n as d,t as f}from"./TargetSizes-C5khLb80.js";import{n as p,t as m}from"./TokenTable-C9etaSUq.js";import{n as h,r as g,t as _}from"./LayoutAndGrid.stories-1-dJcrdi.js";function v(e){let r={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(t,{of:_}),`
`,(0,b.jsx)(r.h1,{id:`layout-and-grid`,children:`Layout and grid`}),`
`,(0,b.jsxs)(r.p,{children:[`Pages are built on one centered column that stops growing at `,(0,b.jsx)(r.code,{children:`layout.page-width`}),`, with fixed gutters and a gap of `,(0,b.jsx)(r.code,{children:`space.section`}),` between sections. Inside it, content flows in grids that collapse to one column on phones. Every page is designed and checked at `,l(c(`breakpoint.max`)),` and `,l(c(`breakpoint.mobile`)),` px wide, and nothing in a grid may be misaligned.`]}),`
`,(0,b.jsx)(r.h2,{id:`page-and-shell`,children:`Page and shell`}),`
`,(0,b.jsx)(m,{caption:`Layout measures`,tokens:u(`layout`),notes:{"sidebar-width":`The dashboard sidebar, from the desktop breakpoint.`,"rail-width":`The dashboard sidebar collapsed to icons, between tablet and desktop.`,"topbar-height":`The dashboard top bar.`,"mobile-bar-height":`The top bar and the bottom tab bar on phones (plus the safe areas).`}}),`
`,(0,b.jsxs)(r.ul,{children:[`
`,(0,b.jsxs)(r.li,{children:[`Content is centered and never wider than `,(0,b.jsx)(r.code,{children:`layout.page-width`}),`. Full-bleed bands (heroes, photo strips) may run edge to edge; their content still lines up with the page column.`]}),`
`,(0,b.jsxs)(r.li,{children:[`Gutters are `,(0,b.jsx)(r.code,{children:`layout.gutter`}),` on desktop and `,(0,b.jsx)(r.code,{children:`layout.gutter-mobile`}),` below the tablet breakpoint.`]}),`
`,(0,b.jsx)(r.li,{children:`Readable text keeps a measure of about 65 characters, even inside a wide column.`}),`
`,(0,b.jsx)(r.li,{children:`Forms keep their fields in one column on phones and in pairs from tablet up; long text fields and uploads take the full width.`}),`
`]}),`
`,(0,b.jsx)(r.h2,{id:`breakpoints`,children:`Breakpoints`}),`
`,(0,b.jsxs)(r.p,{children:[`Breakpoints are mobile-first: styles for phones come first and each breakpoint adds to them with `,(0,b.jsx)(r.code,{children:`min-width`}),`.`]}),`
`,(0,b.jsx)(m,{caption:`Breakpoints (min-width)`,tokens:u(`breakpoint`),preview:`breakpoint`,notes:{mobile:`The smallest reference screen: one column, mobile gutters and the bottom tab bar.`,tablet:`Two columns where each keeps at least 320 px; the dashboard sidebar is a rail.`,desktop:`The dashboard shows its full sidebar.`,wide:`The page width: content stops growing and fluid type reaches its largest size.`,max:`The widest reference screen.`}}),`
`,(0,b.jsxs)(r.p,{children:[`CSS variables do not work inside media queries. Write the breakpoint's value in the `,(0,b.jsx)(r.code,{children:`@media`}),` condition and name the token next to it (`,(0,b.jsx)(r.code,{children:`@media (min-width: 768px) /* breakpoint.tablet */`}),`); the style-sheet check ignores media conditions. In TypeScript, read the number from `,(0,b.jsx)(r.code,{children:`@runkay/design-tokens`}),` (`,(0,b.jsx)(r.code,{children:`tokens.breakpoint.tablet`}),`).`]}),`
`,(0,b.jsx)(r.h2,{id:`targets`,children:`Targets`}),`
`,(0,b.jsxs)(r.p,{children:[`Every pointer target is at least `,(0,b.jsx)(r.code,{children:`layout.target-min`}),` on each side, the minimum of WCAG 2.2. Main actions, and every target on phones, aim for `,(0,b.jsx)(r.code,{children:`layout.target-size`}),`. A small icon keeps its full target: the hit area grows, not the icon.`]}),`
`,(0,b.jsx)(f,{}),`
`,(0,b.jsx)(r.h2,{id:`uniform-layout`,children:`Uniform layout`}),`
`,(0,b.jsx)(r.p,{children:`Nothing in a grid may be misaligned. Cards and rows reserve the same slots whatever their content, so one-, two- and three-line content lines up (section 9 of the redesign).`}),`
`,(0,b.jsx)(r.h3,{id:`cards-in-a-grid`,children:`Cards in a grid`}),`
`,(0,b.jsxs)(r.ul,{children:[`
`,(0,b.jsxs)(r.li,{children:[`The grid sets `,(0,b.jsx)(r.code,{children:`grid-auto-rows: 1fr`}),`, so every card in a row has the same height.`]}),`
`,(0,b.jsxs)(r.li,{children:[`The card is a flex column, and its footer is pinned to the bottom with `,(0,b.jsx)(r.code,{children:`margin-top: auto`}),`.`]}),`
`]}),`
`,(0,b.jsx)(r.h3,{id:`fixed-slots-in-every-card`,children:`Fixed slots in every card`}),`
`,(0,b.jsxs)(r.ul,{children:[`
`,(0,b.jsxs)(r.li,{children:[(0,b.jsx)(r.strong,{children:`Image`}),` with a fixed `,(0,b.jsx)(r.code,{children:`aspect-ratio`}),`: 16:10 for event cards, 4:5 for photo cards (option B) and 4:3 for photo tiles, with `,(0,b.jsx)(r.code,{children:`object-fit: cover`}),` on the photo's focal point.`]}),`
`,(0,b.jsxs)(r.li,{children:[(0,b.jsx)(r.strong,{children:`Date badge`}),` always `,(0,b.jsx)(r.code,{children:`layout.date-badge-width`}),` × `,(0,b.jsx)(r.code,{children:`layout.date-badge-height`}),`, with tabular numbers, in the same position.`]}),`
`,(0,b.jsxs)(r.li,{children:[(0,b.jsx)(r.strong,{children:`Title`}),` clamped to 2 lines, `,(0,b.jsx)(r.strong,{children:`with the height of 2 lines reserved`}),`.`]}),`
`,(0,b.jsxs)(r.li,{children:[(0,b.jsx)(r.strong,{children:`Meta line`}),` clamped to 1 line.`]}),`
`,(0,b.jsxs)(r.li,{children:[(0,b.jsx)(r.strong,{children:`Description`}),` clamped to 2 lines, with its height reserved.`]}),`
`,(0,b.jsxs)(r.li,{children:[(0,b.jsx)(r.strong,{children:`Chips`}),` on one line, with «+N» for the overflow.`]}),`
`,(0,b.jsxs)(r.li,{children:[(0,b.jsx)(r.strong,{children:`Price and call to action`}),` pinned to the bottom, right-aligned, with tabular numbers.`]}),`
`]}),`
`,(0,b.jsx)(n,{of:h,sourceState:`none`}),`
`,(0,b.jsx)(r.h3,{id:`rows-lists-and-tables`,children:`Rows, lists and tables`}),`
`,(0,b.jsx)(r.p,{children:`Rows (option A, lists and tables) use fixed columns, vertically centered. A long name truncates with an ellipsis and a tooltip that shows the full text; nothing wraps the row out of line.`}),`
`,(0,b.jsx)(r.h3,{id:`how-it-is-checked`,children:`How it is checked`}),`
`,(0,b.jsxs)(r.ul,{children:[`
`,(0,b.jsx)(r.li,{children:`Card fixtures cover 1-, 2- and 3-line titles, short and long places, and 1 and 5 chips.`}),`
`,(0,b.jsx)(r.li,{children:`A Playwright test measures the cards of a row and fails if their heights, date positions or footer positions differ by more than 1 px.`}),`
`,(0,b.jsxs)(r.li,{children:[`Every route has screenshots at `,l(c(`breakpoint.max`)),` and `,l(c(`breakpoint.mobile`)),` px compared with the approved baseline.`]}),`
`]})]})}function y(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,b.jsx)(t,{...e,children:(0,b.jsx)(v,{...e})}):v(e)}var b;function x(){return(x=e((()=>{b=i(),o(),r(),g(),d(),p(),s()})))()}x();export{y as default};