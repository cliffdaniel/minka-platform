import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./react-Cdudld29.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";import{i as a,n as o,r as s,t as c}from"./LayoutList-Neaw2Au7.js";import{n as l,t as u}from"./StoryDecorators-DG6jom4d.js";var d,f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{n(),d=i(),f=r(),a(),o(),u(),t(),{expect:p,userEvent:m,waitFor:h,within:g}=__STORYBOOK_MODULE_TEST__,_={trail:`Trail`,road:`Ruta`,cycling:`Ciclismo`},v=[{id:`a`,name:`Ultra Cordillera Blanca`,sport:`trail`},{id:`b`,name:`Maratón de Lima`,sport:`road`},{id:`c`,name:`Vuelta a Cusco`,sport:`cycling`},{id:`d`,name:`Trail Lomas de Lúcumo`,sport:`trail`},{id:`e`,name:`10K Arequipa`,sport:`road`},{id:`f`,name:`Gran Fondo Paracas`,sport:`cycling`}],y=()=>{let[e,t]=(0,f.useState)(null),n=v.filter(t=>!e||t.sport===e);return(0,d.jsxs)(`div`,{className:`grid gap-4`,children:[(0,d.jsx)(`div`,{className:`flex flex-wrap gap-2`,role:`group`,"aria-label":`Disciplina`,children:[null,...Object.keys(_)].map(n=>(0,d.jsx)(`button`,{type:`button`,className:`ds-btn`,"data-variant":n===e?`brand`:`outline`,"data-size":`sm`,"aria-pressed":n===e,onClick:()=>{t(n)},children:(0,d.jsx)(`span`,{className:`ds-btn-label`,children:n?_[n]:`Todas`})},n??`all`))}),(0,d.jsx)(c,{className:`grid gap-3`,"aria-label":`Eventos`,children:n.map(e=>(0,d.jsxs)(s,{className:`ds-surface p-4`,children:[(0,d.jsx)(`span`,{className:`ds-text`,"data-size":`label`,children:e.name}),(0,d.jsxs)(`span`,{className:`ds-caption`,children:[` · `,_[e.sport]]})]},e.id))})]})},b={title:`Foundations/Animation/LayoutList`,component:c,parameters:{layout:`padded`},args:{children:null},render:()=>(0,d.jsx)(y,{})},x={play:async({canvasElement:e})=>{let t=g(e),n=t.getByRole(`list`,{name:`Eventos`});await p(g(n).getAllByRole(`listitem`)).toHaveLength(6),await m.click(t.getByRole(`button`,{name:`Trail`})),await p(t.getByRole(`button`,{name:`Trail`})).toHaveAttribute(`aria-pressed`,`true`),await h(async()=>{await p(g(n).getAllByRole(`listitem`)).toHaveLength(2)},{timeout:3e3})}},S={decorators:[l]},C=[`Filters`,`ReducedMotion`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const list = canvas.getByRole('list', { name: 'Eventos' });

        await expect(within(list).getAllByRole('listitem')).toHaveLength(6);
        await userEvent.click(canvas.getByRole('button', { name: 'Trail' }));

        await expect(canvas.getByRole('button', { name: 'Trail' })).toHaveAttribute(
            'aria-pressed',
            'true',
        );

        // The other races fade out and leave the list (before the a11y check reads it).
        await waitFor(
            async () => {
                await expect(within(list).getAllByRole('listitem')).toHaveLength(2);
            },
            { timeout: 3000 },
        );
    },
}`,...x.parameters?.docs?.source},description:{story:`Choose a discipline: the cards that stay move to their place, the rest fade out.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
    decorators: [reducedMotionDecorator],
}`,...S.parameters?.docs?.source},description:{story:`With «reduce motion» on: the items change in place with a fade, without moving.`,...S.parameters?.docs?.description}}}})))()}w();export{x as Filters,S as ReducedMotion,C as __namedExportsOrder,b as default};