import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{m as t,x as n}from"./blocks-Cx5e9uPt.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{i,r as a}from"./react-Dccvczgi.js";import{n as o,t as s}from"./DocTable-Zeoh_T-5.js";function c(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(t,{title:`Introduction`}),`
`,(0,u.jsx)(n.h1,{id:`runkay-design-system`,children:`Runkay design system`}),`
`,(0,u.jsxs)(n.p,{children:[`Runkay helps people find, join and organize sports events, from web, Android and iOS. This Storybook is the one home of its design system: the foundations every screen is built from, the components with their states and usage guidelines, and the accessibility rules they all follow. It is published at `,(0,u.jsx)(n.a,{href:`https://design.runkay.com`,rel:`nofollow`,children:`design.runkay.com`}),`.`]}),`
`,(0,u.jsxs)(n.p,{children:[`Everything here is the real code of the web app (`,(0,u.jsx)(n.code,{children:`runkay-web`}),`): what you see in a story is what ships. The docs are in English; the text inside the components is the Spanish (`,(0,u.jsx)(n.code,{children:`es-PE`}),`) users read.`]}),`
`,(0,u.jsx)(n.h2,{id:`principles`,children:`Principles`}),`
`,(0,u.jsxs)(n.ul,{children:[`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.strong,{children:`Clear first.`}),` Plain surfaces for data and forms, one main action per area, words that say what happens. A screen is easy to scan before it is pretty.`]}),`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.strong,{children:`For every sport and every athlete, all over Peru.`}),` No global text, image or layout assumes one sport, one kind of athlete or one city.`]}),`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.strong,{children:`Real content, never placeholders.`}),` Real, credited photos; real data or an honest empty state. A grey box where a photo should be is a bug.`]}),`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.strong,{children:`Accessible by default.`}),` WCAG 2.2 AA on every screen, with the keyboard, a screen reader or the text at 200 %. Every story is an accessibility test.`]}),`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.strong,{children:`Tokens, not values.`}),` Colors, sizes, radii, shadows and timings come from the design tokens. A hard-coded value is a lint error.`]}),`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.strong,{children:`Nothing misaligned.`}),` Cards and rows reserve the same slots whatever their content, so grids line up.`]}),`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.strong,{children:`Motion with a purpose.`}),` Animations explain a change, never block input and respect reduced motion.`]}),`
`]}),`
`,(0,u.jsx)(n.h2,{id:`how-the-sidebar-is-organized`,children:`How the sidebar is organized`}),`
`,(0,u.jsx)(n.p,{children:`The sidebar is the inventory of the design system: if a component is not here, it does not exist yet. Components follow Atomic Design, from the smallest to the largest:`}),`
`,(0,u.jsx)(s,{caption:`Levels of the design system`,columns:[`Level`,`What it holds`,`Examples`],rows:[[`Foundations`,`The tokens and the brand: color, type, space, radius, elevation, motion, layout, icons, logo, mascot, photography, accessibility and writing.`,`Icon, Logo, BrandMark, Wiku`],[`Atoms`,`The smallest pieces, with every variant and state.`,`Button, Badge, Chip, Avatar, Spinner`],[`Molecules`,`Generic combinations of atoms that do one job.`,`FormField, Tabs, Pagination, CreditedPhoto`],[`Organisms`,`Generic sections of a screen that receive their data by props.`,`DataTable, Dialog, Navbar, Sidebar`],[`Templates`,`Generic page layouts, with their zones filled by props.`,`DashboardLayout, AuthLayout, FormLayout`],[`Product`,`Components that name Runkay’s domain: events, organizers, athletes, roles. Built from the levels above.`,`Event forms, the dashboard navigation, the beta gate`]]}),`
`,(0,u.jsxs)(n.p,{children:[`Molecules, organisms and templates are `,(0,u.jsx)(n.strong,{children:`generic`}),`: they know nothing about events, organizers or roles, so they can serve any screen. A component that names the product's domain is a product component and lives in `,(0,u.jsx)(n.code,{children:`Product/`}),`; a test (`,(0,u.jsx)(n.code,{children:`generic-components.test.ts`}),`) fails if a generic file mentions the domain. There is no Pages level: a screen is a composition of templates and components, not a piece of the catalog.`]}),`
`,(0,u.jsx)(n.h2,{id:`tokens`,children:`Tokens`}),`
`,(0,u.jsxs)(n.p,{children:[`The tokens live in `,(0,u.jsx)(n.code,{children:`packages/design-tokens`}),` (`,(0,u.jsx)(n.code,{children:`@runkay/design-tokens`}),`), written in the W3C Design Tokens format and built with Style Dictionary into CSS variables for the web, a JSON file that the Foundations pages read, and a JavaScript module for code that cannot read CSS (share images, SVG art and, later, mobile).`]}),`
`,(0,u.jsxs)(n.ul,{children:[`
`,(0,u.jsxs)(n.li,{children:[`In CSS and inline styles, use the variable: `,(0,u.jsx)(n.code,{children:`var(--runkay-color-ink)`}),`, `,(0,u.jsx)(n.code,{children:`var(--runkay-space-4)`}),`.`]}),`
`,(0,u.jsxs)(n.li,{children:[`In TypeScript that needs a number, import it: `,(0,u.jsx)(n.code,{children:`import { tokens } from '@runkay/design-tokens'`}),`.`]}),`
`,(0,u.jsxs)(n.li,{children:[`Never write a hex color, an `,(0,u.jsx)(n.code,{children:`rgb()`}),` or a `,(0,u.jsx)(n.code,{children:`px`}),` length in `,(0,u.jsx)(n.code,{children:`src/presentation`}),`: the lint rule `,(0,u.jsx)(n.code,{children:`runkay/no-hard-coded-values`}),` rejects them, and a test counts the ones still left in the style sheets so the number can only go down.`]}),`
`,(0,u.jsxs)(n.li,{children:[`To change a token, edit its file in `,(0,u.jsx)(n.code,{children:`packages/design-tokens/tokens/`}),`, rebuild with `,(0,u.jsx)(n.code,{children:`npm run build -w @runkay/design-tokens`}),` and check the contrast test. Deprecated names stay until nothing uses them, and these pages list each with what replaces it.`]}),`
`]}),`
`,(0,u.jsx)(n.h2,{id:`adding-a-component`,children:`Adding a component`}),`
`,(0,u.jsx)(n.h3,{id:`1-start-from-what-exists`,children:`1. Start from what exists`}),`
`,(0,u.jsx)(n.p,{children:`Look for a component that already does the job, or one to extend. Decide its level, its anatomy, its variants and its states (default, hover, focus, pressed, disabled, loading, error, empty), and check it with long and short text.`}),`
`,(0,u.jsx)(n.h3,{id:`2-create-its-folder`,children:`2. Create its folder`}),`
`,(0,u.jsxs)(n.p,{children:[`Each component has its own folder, `,(0,u.jsx)(n.code,{children:`src/presentation/components/<level>/<Component>/`}),`, with:`]}),`
`,(0,u.jsxs)(n.ul,{children:[`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.code,{children:`<Component>.tsx`}),`: the component, one per file, built only from tokens and, for controls, React Aria Components;`]}),`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.code,{children:`<Component>.stories.tsx`}),`: its stories, next to it;`]}),`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.code,{children:`<Component>.test.ts(x)`}),`: its tests, when it has logic of its own;`]}),`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.code,{children:`index.ts`}),`: `,(0,u.jsx)(n.code,{children:`export * from './<Component>';`}),`;`]}),`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.code,{children:`<Component>.mdx`}),`, only when it needs usage guidelines beyond the autodocs page.`]}),`
`]}),`
`,(0,u.jsx)(n.h3,{id:`3-write-its-stories`,children:`3. Write its stories`}),`
`,(0,u.jsxs)(n.p,{children:[`Stories use CSF 3, typed, with `,(0,u.jsx)(n.code,{children:`args`}),` and `,(0,u.jsx)(n.code,{children:`argTypes`}),` for every prop so Controls work, a story for each state, and a `,(0,u.jsx)(n.code,{children:`play`}),` function for each interaction:`]}),`
`,(0,u.jsx)(n.pre,{children:(0,u.jsx)(n.code,{className:`language-tsx`,children:`import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Button } from './Button';

const meta = {
    title: 'Atoms/Button',
    component: Button,
    tags: ['autodocs'],
    args: { label: 'Publicar evento' },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const Loading: Story = { args: { loading: true } };
`})}),`
`,(0,u.jsx)(n.h3,{id:`4-check-it`,children:`4. Check it`}),`
`,(0,u.jsx)(n.p,{children:`Run its stories' tests, try it with the keyboard and a screen reader, at 390 and 1440 px, and with reduced motion. Use fake data only, never real accounts.`}),`
`,(0,u.jsx)(n.h3,{id:`5-use-the-same-name-on-mobile`,children:`5. Use the same name on mobile`}),`
`,(0,u.jsx)(n.p,{children:`Web and mobile implement the same components with the same names and variants.`}),`
`,(0,u.jsx)(n.h2,{id:`running-storybook`,children:`Running Storybook`}),`
`,(0,u.jsxs)(n.p,{children:[`Install once from the root of `,(0,u.jsx)(n.code,{children:`runkay-platform`}),` with `,(0,u.jsx)(n.code,{children:`npm ci`}),`, using the Node version in `,(0,u.jsx)(n.code,{children:`.nvmrc`}),`. Then, in `,(0,u.jsx)(n.code,{children:`runkay-web`}),`:`]}),`
`,(0,u.jsx)(s,{caption:`Storybook commands, run in runkay-web`,columns:[`Command`,`What it does`],rows:[[(0,u.jsx)(n.code,{children:`npm run storybook`}),`Starts Storybook on port 6006, with hot reload.`],[(0,u.jsx)(n.code,{children:`npm run test:stories`}),`Runs every story as a test in a real browser (Vitest): it renders, its play function passes, nothing logs console.error and axe finds no accessibility violations.`],[(0,u.jsx)(n.code,{children:`npm run build-storybook`}),`Builds the static site into storybook-static/, the one deployed by hand to design.runkay.com.`]]}),`
`,(0,u.jsxs)(n.p,{children:[`The toolbar has the viewport sizes (390, 768 and 1440 px), the `,(0,u.jsx)(n.strong,{children:`Motion`}),` switch to force reduced or full motion, and the accessibility panel with the axe results of the current story. The `,(0,u.jsx)(n.strong,{children:`Run tests`}),` button in the sidebar runs the story tests without leaving Storybook.`]}),`
`,(0,u.jsx)(n.h2,{id:`where-to-go-next`,children:`Where to go next`}),`
`,(0,u.jsxs)(n.ul,{children:[`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.a,{href:`?path=/docs/foundations-color--docs`,children:`Color`}),`, `,(0,u.jsx)(n.a,{href:`?path=/docs/foundations-typography--docs`,children:`Typography`}),` and `,(0,u.jsx)(n.a,{href:`?path=/docs/foundations-spacing--docs`,children:`Spacing`}),` for the tokens.`]}),`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.a,{href:`?path=/docs/foundations-accessibility--docs`,children:`Accessibility`}),` for the rules every component follows.`]}),`
`,(0,u.jsxs)(n.li,{children:[(0,u.jsx)(n.a,{href:`?path=/docs/foundations-writing--docs`,children:`Writing`}),` for the Spanish voice of the interface.`]}),`
`]})]})}function l(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=r(),a(),n(),o()})))()}d();export{l as default};