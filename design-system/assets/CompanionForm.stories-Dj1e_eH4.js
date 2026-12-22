import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{m as i,o as a,u as o}from"./athletes-C049rByk.js";import{n as s,t as c}from"./CompanionForm-dP_I6Mbu.js";var l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),l=r(),a(),s(),t(),{expect:u,fn:d,waitFor:f,within:p}=__STORYBOOK_MODULE_TEST__,m={title:`Product/CompanionForm`,component:c,tags:[`autodocs`],args:{now:i,accountEmail:`carlos.mendoza@runkay.test`,onSave:()=>Promise.resolve({companion:o}),onCancel:()=>void 0},decorators:[e=>(0,l.jsx)(`div`,{style:{maxWidth:560},children:(0,l.jsx)(e,{})})],parameters:{nextjs:{appDirectory:!0}}},h={},g={args:{submitLabel:`Guardar`,initial:{firstName:`Lucía`,lastName:`Paredes`,documentType:`dni`,documentNumber:`45000003`,birthDate:`1990-04-12`,email:o.email,phone:`+51987222333`}}},_={args:{initial:{firstName:`Sofía`,lastName:`Paredes`,documentType:`dni`,documentNumber:`70000009`,birthDate:`2012-02-01`,email:`sofia@runkay.test`,phone:`+51987222444`}}},v={args:{...g.args,onSave:d(async()=>(await new Promise(e=>{setTimeout(e,300)}),{companion:o})),onSaved:d()},play:async({canvasElement:e,args:t})=>{let n=p(e),r=n.getByRole(`button`,{name:`Guardar`});r.click(),r.click(),await u(t.onSave).toHaveBeenCalledTimes(1),await f(()=>u(n.getByRole(`button`,{name:/Guardando…/})).toBeDisabled()),await u(n.getByRole(`button`,{name:`Cancelar`})).toBeDisabled(),await f(()=>u(t.onSaved).toHaveBeenCalledTimes(1)),await u(t.onSave).toHaveBeenCalledTimes(1)}},y=[`Empty`,`Correcting`,`Minor`,`DoubleClickSavesOnce`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    args: {
        submitLabel: 'Guardar',
        initial: {
            firstName: 'Lucía',
            lastName: 'Paredes',
            documentType: 'dni',
            documentNumber: '45000003',
            birthDate: '1990-04-12',
            email: luciaCompanion.email,
            phone: '+51987222333',
        },
    },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    args: {
        initial: {
            firstName: 'Sofía',
            lastName: 'Paredes',
            documentType: 'dni',
            documentNumber: '70000009',
            birthDate: '2012-02-01',
            email: 'sofia@runkay.test',
            phone: '+51987222444',
        },
    },
}`,..._.parameters?.docs?.source},description:{story:`If the date makes the person under 18, the form offers to add them as a dependent.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    args: {
        ...Correcting.args,
        onSave: fn(async () => {
            await new Promise((resolve) => {
                setTimeout(resolve, 300);
            });

            return { companion: luciaCompanion };
        }),
        onSaved: fn(),
    },
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const save = canvas.getByRole('button', { name: 'Guardar' });

        // Two clicks in the same task, before React re-renders with \`pending\`.
        save.click();
        save.click();
        await expect(args.onSave).toHaveBeenCalledTimes(1);

        await waitFor(() =>
            expect(canvas.getByRole('button', { name: /Guardando…/ })).toBeDisabled(),
        );

        await expect(canvas.getByRole('button', { name: 'Cancelar' })).toBeDisabled();
        await waitFor(() => expect(args.onSaved).toHaveBeenCalledTimes(1));
        await expect(args.onSave).toHaveBeenCalledTimes(1);
    },
}`,...v.parameters?.docs?.source},description:{story:`A quick double click saves the person once; while it saves, «Guardar» shows it is loading and «Cancelar» cannot be pressed.`,...v.parameters?.docs?.description}}}})))()}b();export{g as Correcting,v as DoubleClickSavesOnce,h as Empty,_ as Minor,y as __namedExportsOrder,m as default};