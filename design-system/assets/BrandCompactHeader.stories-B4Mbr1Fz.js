import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{i as r,r as i}from"./brands-CvZSKspe.js";import{n as a,t as o}from"./BrandCompactHeader-WgAd-1dl.js";var s,c,l,u,d,f;function p(){return(p=e((()=>{n(),r(),a(),t(),{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,l={title:`Product/BrandCompactHeader`,component:o,args:{brand:i},parameters:{docs:{description:{component:`The brand on the page of one of its events: logo, name and accent, linking to the brand page.`}},nextjs:{appDirectory:!0}}},u={play:async({canvasElement:e})=>{await s(c(e).getByRole(`link`,{name:`Una fecha de Trail del Misti`})).toHaveAttribute(`href`,`/marcas/trail-del-misti`)}},d={args:{brand:{...i,logoUrl:void 0,accent:`coral`,name:`Una marca con un nombre bastante largo para la cabecera`}}},f=[`WithLogo`,`WithoutLogo`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByRole('link', { name: 'Una fecha de Trail del Misti' }),
        ).toHaveAttribute('href', '/marcas/trail-del-misti');
    },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
    args: {
        brand: {
            ...eventBrand,
            logoUrl: undefined,
            accent: 'coral',
            name: 'Una marca con un nombre bastante largo para la cabecera',
        },
    },
}`,...d.parameters?.docs?.source}}}})))()}p();export{u as WithLogo,d as WithoutLogo,f as __namedExportsOrder,l as default};