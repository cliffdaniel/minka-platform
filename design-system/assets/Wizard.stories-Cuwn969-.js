import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./Wizard-DvfFylUU.js";var o,s,c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),o=r(),i(),t(),{expect:s,fn:c,userEvent:l,within:u}=__STORYBOOK_MODULE_TEST__,d={title:`Organisms/Wizard`,component:a,tags:[`autodocs`],args:{onFinish:()=>void 0,steps:[{id:`a`,label:`Datos`,content:(0,o.jsx)(`p`,{children:`Paso uno: cuéntanos lo básico.`})},{id:`b`,label:`Preferencias`,content:(0,o.jsx)(`p`,{children:`Paso dos: elige tus preferencias.`})},{id:`c`,label:`Revisión`,content:(0,o.jsx)(`p`,{children:`Paso tres: revisa y finaliza.`})}]},decorators:[e=>(0,o.jsx)(`div`,{style:{maxWidth:560},children:(0,o.jsx)(e,{})})]},f={},p={args:{steps:[{id:`a`,label:`Datos`,content:(0,o.jsx)(`p`,{children:`Completa los datos para continuar.`}),valid:!1},{id:`b`,label:`Revisión`,content:(0,o.jsx)(`p`,{children:`Revisa y finaliza.`})}]}},m={args:{initialStep:1}},h={args:{onFinish:c()},play:async({canvasElement:e,args:t})=>{let n=u(e);await s(n.getByRole(`button`,{name:`Atrás`})).toBeDisabled(),await l.click(n.getByRole(`button`,{name:`Siguiente`})),await l.click(n.getByRole(`button`,{name:`Siguiente`})),await l.click(n.getByRole(`button`,{name:`Finalizar`})),await s(t.onFinish).toHaveBeenCalled()}},g={args:{steps:[{id:`a`,label:`Datos`,content:(0,o.jsx)(`p`,{children:`Paso uno`}),valid:!1},{id:`b`,label:`Revisión`,content:(0,o.jsx)(`p`,{children:`Paso dos`})}]},play:async({canvasElement:e})=>{let t=u(e);await s(t.getByRole(`button`,{name:`Siguiente`})).toBeDisabled(),await s(t.getByText(`Paso uno`)).toBeVisible()}},_={args:{initialStep:2,busy:!0,finishLabel:`Enviando…`,onFinish:c()},play:async({canvasElement:e,args:t})=>{let n=u(e),r=n.getByRole(`button`,{name:/Enviando…/});await s(r).toBeDisabled(),await s(r).toHaveAttribute(`aria-busy`,`true`),await s(n.getByRole(`button`,{name:`Atrás`})).toBeDisabled(),await l.click(r,{pointerEventsCheck:0}),await s(t.onFinish).not.toHaveBeenCalled()}},v=[`Default`,`BlockedStep`,`SecondStep`,`AdvancesAndFinishes`,`DoesNotAdvanceWhenInvalid`,`Busy`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    args: {
        steps: [
            {
                id: 'a',
                label: 'Datos',
                content: <p>Completa los datos para continuar.</p>,
                valid: false,
            },
            { id: 'b', label: 'Revisión', content: <p>Revisa y finaliza.</p> },
        ],
    },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ args: { initialStep: 1 } }`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    args: { onFinish: fn() },
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('button', { name: 'Atrás' })).toBeDisabled();
        await userEvent.click(canvas.getByRole('button', { name: 'Siguiente' }));
        await userEvent.click(canvas.getByRole('button', { name: 'Siguiente' }));
        await userEvent.click(canvas.getByRole('button', { name: 'Finalizar' }));
        await expect(args.onFinish).toHaveBeenCalled();
    },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    args: {
        steps: [
            { id: 'a', label: 'Datos', content: <p>Paso uno</p>, valid: false },
            { id: 'b', label: 'Revisión', content: <p>Paso dos</p> },
        ],
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('button', { name: 'Siguiente' })).toBeDisabled();
        await expect(canvas.getByText('Paso uno')).toBeVisible();
    },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    args: { initialStep: 2, busy: true, finishLabel: 'Enviando…', onFinish: fn() },
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const finish = canvas.getByRole('button', { name: /Enviando…/ });

        await expect(finish).toBeDisabled();
        await expect(finish).toHaveAttribute('aria-busy', 'true');
        await expect(canvas.getByRole('button', { name: 'Atrás' })).toBeDisabled();
        await userEvent.click(finish, { pointerEventsCheck: 0 });
        await expect(args.onFinish).not.toHaveBeenCalled();
    },
}`,..._.parameters?.docs?.source},description:{story:`While finishing: the finish button shows it is loading and neither it nor «Atrás» can be pressed again.`,..._.parameters?.docs?.description}}}})))()}y();export{h as AdvancesAndFinishes,p as BlockedStep,_ as Busy,f as Default,g as DoesNotAdvanceWhenInvalid,m as SecondStep,v as __namedExportsOrder,d as default};