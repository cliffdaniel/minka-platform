import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{m as t,n,x as r}from"./blocks-Cx5e9uPt.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";import{i as a,r as o}from"./react-Dccvczgi.js";import{a as s,f as c}from"./token-data-fD6YYFiL.js";import{n as l,t as u}from"./TokenTable-C9etaSUq.js";import{i as d,n as f,r as p}from"./CreditedPhoto.stories-CfhWTsFd.js";import{n as m,r as h,t as g}from"./Photography.stories-BhnBBx6D.js";function _(e){let r={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(t,{of:g}),`
`,(0,y.jsx)(r.h1,{id:`photography`,children:`Photography`}),`
`,(0,y.jsxs)(r.p,{children:[`Runkay shows sport as it is: real people at real events, in natural light, across the whole country and every discipline. `,(0,y.jsx)(r.strong,{children:`Every image is a real, credited photo, never a placeholder`}),` (section 7 of the redesign). Photos open the pages and the cards; data and forms stay on plain surfaces.`]}),`
`,(0,y.jsx)(r.h2,{id:`where-photos-come-from`,children:`Where photos come from`}),`
`,(0,y.jsx)(r.p,{children:`In this order of preference:`}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsxs)(r.li,{children:[(0,y.jsx)(r.strong,{children:`First, the event's own photo`}),` (its cover), uploaded by or for the organizer, with the organizer's permission.`]}),`
`,(0,y.jsxs)(r.li,{children:[(0,y.jsx)(r.strong,{children:`Then, album photos`}),` from the event's photographers.`]}),`
`,(0,y.jsxs)(r.li,{children:[(0,y.jsx)(r.strong,{children:`Last, the site photo pack`}),`: photos approved by the owner under the Unsplash License, with their credits. They are for marketing sections (the home hero, disciplines, cities and the sign-in pages) and stand in for an event that has no cover yet: pick one by discipline and label it «Foto referencial», with its credit.`]}),`
`]}),`
`,(0,y.jsx)(r.p,{children:`Event and album photos live only in the app's media storage, never in Git: the repository is public.`}),`
`,(0,y.jsx)(r.h2,{id:`every-image`,children:`Every image`}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsxs)(r.li,{children:[(0,y.jsxs)(r.strong,{children:[`Has a meaningful `,(0,y.jsx)(r.code,{children:`alt`}),` in Spanish`]}),` that says what the photo shows («Corredora cruzando la meta en la arena»). A purely decorative image has an empty `,(0,y.jsx)(r.code,{children:`alt`}),`.`]}),`
`,(0,y.jsxs)(r.li,{children:[(0,y.jsx)(r.strong,{children:`Has its credit`}),`, visible on the image or in the caption, and listed on `,(0,y.jsx)(r.code,{children:`/creditos`}),`.`]}),`
`,(0,y.jsxs)(r.li,{children:[(0,y.jsxs)(r.strong,{children:[`Has a fixed `,(0,y.jsx)(r.code,{children:`aspect-ratio`})]}),` and `,(0,y.jsx)(r.code,{children:`object-fit: cover`}),`, with the focal point stored per photo (`,(0,y.jsx)(r.code,{children:`object-position`}),`), so cropping keeps the face or the action.`]}),`
`,(0,y.jsxs)(r.li,{children:[(0,y.jsx)(r.strong,{children:`Loads well`}),`: AVIF and WebP in the sizes made at upload, the right `,(0,y.jsx)(r.code,{children:`sizes`}),` for its layout, and the photo's own blurred preview (LQIP) while it loads. Only the page's main image loads first.`]}),`
`]}),`
`,(0,y.jsxs)(r.p,{children:[(0,y.jsx)(r.code,{children:`CreditedPhoto`}),` (`,(0,y.jsx)(r.a,{href:`?path=/docs/molecules-creditedphoto--docs`,children:`Molecules/CreditedPhoto`}),`) does all of this: use it for every photo.`]}),`
`,(0,y.jsx)(n,{of:f,sourceState:`none`}),`
`,(0,y.jsx)(n,{of:p,sourceState:`none`}),`
`,(0,y.jsx)(r.h2,{id:`text-on-photos`,children:`Text on photos`}),`
`,(0,y.jsxs)(r.p,{children:[`Text on a photo always sits on the photo scrim, a gradient from transparent to `,(0,y.jsx)(r.code,{children:`color.scrim`}),` (ink at 85 %), placed behind the text and darkest where the text is. Without it, white text on a bright sky fails contrast. Small text never sits on translucent glass: the credit, for example, sits on solid ink.`]}),`
`,(0,y.jsx)(u,{caption:`The photo scrim`,tokens:[c(`gradient.photo-scrim`),c(`color.scrim`)]}),`
`,(0,y.jsx)(n,{of:m,sourceState:`none`}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsx)(r.li,{children:`Keep text in the darkest part of the scrim (the bottom) and short: an eyebrow, a title, at most one line more.`}),`
`,(0,y.jsx)(r.li,{children:`The floating header over a hero keeps its own scrim, so its links pass AA on any photo.`}),`
`,(0,y.jsx)(r.li,{children:`A test renders the photo components with the brightest photo of the pack and checks the contrast behind their text.`}),`
`]}),`
`,(0,y.jsx)(r.h2,{id:`never`,children:`Never`}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsx)(r.li,{children:`A gradient box, a grey block or an empty frame where a photo should be.`}),`
`,(0,y.jsx)(r.li,{children:`«Foto del podio», «+ Foto» or any text standing in for a missing photo.`}),`
`,(0,y.jsx)(r.li,{children:`Initials where a photo should be. A person's avatar may use initials only when the person has no photo.`}),`
`,(0,y.jsx)(r.li,{children:`A stretched or distorted photo, or one cropped through the face or the action.`}),`
`,(0,y.jsx)(r.li,{children:`A photo without its credit, or with text straight on it.`}),`
`]})]})}function v(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,y.jsx)(t,{...e,children:(0,y.jsx)(_,{...e})}):_(e)}var y;function b(){return(b=e((()=>{y=i(),o(),r(),d(),h(),l(),s()})))()}b();export{v as default};