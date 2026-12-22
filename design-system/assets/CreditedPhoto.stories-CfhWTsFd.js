import{n as e,r as t}from"./rolldown-runtime-ltQkTZr0.js";import{n,t as r}from"./runtime-B1GINMZG.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";import{n as a,t as o}from"./contrast-B4Dg7nsJ.js";import{n as s,t as c}from"./CreditedPhoto-V-4N_uFk.js";import{n as l,r as u,t as d}from"./story-photos-CYZF1RvZ.js";var f=t({CaptionUnderThePhoto:()=>w,FillsItsFrame:()=>D,OnTheBrightestPhoto:()=>S,PortraitCard:()=>E,Referential:()=>C,__namedExportsOrder:()=>O,default:()=>_}),p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{r(),p=i(),a(),s(),u(),n(),{expect:m,waitFor:h,within:g}=__STORYBOOK_MODULE_TEST__,_={title:`Molecules/CreditedPhoto`,component:c,args:{photo:d,sizes:`(min-width: 640px) 400px, 100vw`,ratio:`16 / 10`},parameters:{docs:{description:{component:`A credited photo of the site pack (web redesign, block F): AVIF and WebP in the sizes made at
upload, \`object-fit: cover\` on the photo's focal point, a fixed aspect ratio and the photo's own
blurred LQIP while it loads. The credit is always visible: on the photo over solid ink, or as
the caption. «Foto referencial» marks a pack photo standing in for an event without its own.`}},layout:`padded`}},v=e=>(0,p.jsx)(`div`,{style:{maxWidth:400},children:(0,p.jsx)(e,{})}),y=e=>(0,p.jsx)(`div`,{style:{position:`relative`,height:360,maxWidth:960,overflow:`hidden`},children:(0,p.jsx)(e,{})}),b=e=>`#${(e.match(/\d+/g)??[]).slice(0,3).map(e=>Number(e).toString(16).padStart(2,`0`)).join(``)}`,x=e=>e.startsWith(`rgb`)&&!e.startsWith(`rgba`),S={decorators:[v],play:async({canvasElement:e})=>{let t=g(e),n=t.getByText(`Foto: Brian Erickson · Unsplash`),r=getComputedStyle(n.parentElement??n);await m(x(r.backgroundColor)).toBe(!0),await m(o(b(r.color),b(r.backgroundColor))).toBeGreaterThanOrEqual(4.5);let i=t.getByRole(`img`,{name:d.alt});await m(i).toHaveAttribute(`loading`,`lazy`),await m(i.style.objectPosition).toBe(`60% 60%`),await h(()=>m(i.complete).toBe(!0))}},C={decorators:[v],args:{photo:l,referential:!0},play:async({canvasElement:e})=>{await m(g(e).getByText(`Foto referencial`)).toBeVisible()}},w={decorators:[v],args:{ratio:`3 / 2`,credit:`caption`}},T=e=>(0,p.jsx)(`div`,{style:{maxWidth:280},children:(0,p.jsx)(e,{})}),E={decorators:[T],args:{ratio:`4 / 5`,sizes:`280px`}},D={decorators:[y],args:{ratio:void 0,priority:!0,sizes:`100vw`},play:async({canvasElement:e})=>{await m(g(e).getByRole(`img`)).toHaveAttribute(`loading`,`eager`)}},O=[`OnTheBrightestPhoto`,`Referential`,`CaptionUnderThePhoto`,`PortraitCard`,`FillsItsFrame`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
    decorators: [cardFrame],
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const credit = canvas.getByText('Foto: Brian Erickson · Unsplash');
        const style = getComputedStyle(credit.parentElement ?? credit);

        await expect(isSolid(style.backgroundColor)).toBe(true);

        await expect(
            contrastRatio(hexOf(style.color), hexOf(style.backgroundColor)),
        ).toBeGreaterThanOrEqual(4.5);

        const image = canvas.getByRole('img', { name: brightPhoto.alt });

        await expect(image).toHaveAttribute('loading', 'lazy');
        await expect(image.style.objectPosition).toBe('60% 60%');
        await waitFor(() => expect((image as HTMLImageElement).complete).toBe(true));
    },
}`,...S.parameters?.docs?.source},description:{story:`The credit over the brightest photo of the pack: solid ink, at least 4.5:1 (WCAG AA).`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
    decorators: [cardFrame],
    args: { photo: darkPhoto, referential: true },
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).getByText('Foto referencial')).toBeVisible();
    },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
    decorators: [cardFrame],
    args: { ratio: '3 / 2', credit: 'caption' },
}`,...w.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
    decorators: [portraitFrame],
    args: { ratio: '4 / 5', sizes: '280px' },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
    decorators: [heroFrame],
    args: { ratio: undefined, priority: true, sizes: '100vw' },
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).getByRole('img')).toHaveAttribute('loading', 'eager');
    },
}`,...D.parameters?.docs?.source},description:{story:`Filling a hero: the page's LCP image, loaded first.`,...D.parameters?.docs?.description}}}})))()}export{k as i,S as n,C as r,f as t};