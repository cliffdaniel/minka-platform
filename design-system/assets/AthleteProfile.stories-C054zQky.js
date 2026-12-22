import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{l as t,u as n}from"./iframe-DAaGlq5u.js";import{n as r,t as i}from"./runtime-B1GINMZG.js";import{t as a}from"./react-Cdudld29.js";import{t as o}from"./jsx-runtime-mpJRzLmx.js";import{t as s}from"./Badge-CStOsaAN.js";import{t as c}from"./Button-CLDUPR7k.js";import{t as ee}from"./Badge-C7gOdhok.js";import{t as te}from"./Link-B7j71XgX.js";import{t as l}from"./Stack-BzsPddKl.js";import{t as u}from"./Switch-XXoqcfnO.js";import{t as d}from"./Button-Wgnj0NJk.js";import{t as ne}from"./Alert-C0eSjBtX.js";import{t as re}from"./EmptyState-DyJtKaPr.js";import{t as ie}from"./EmptyState-Ci7gMs23.js";import{t as f}from"./Panel-DALVJ1Od.js";import{t as ae}from"./Alert-D4xV_WbG.js";import{t as p}from"./Stack-B5fdNxjQ.js";import{n as m,t as h}from"./link-DbOSYULC.js";import{D as oe,E as g,T as se}from"./athlete-actions-1-BWhMyQ.js";import{d as ce,f as le,h as ue,m as de,o as _,s as v,t as y,u as et}from"./athletes-C049rByk.js";import{t as tt}from"./Switch-CwAjaifQ.js";import{t as nt}from"./Panel-DU80WgyL.js";import{t as rt}from"./Link-DnSIXV8M.js";import{n as it,t as b}from"./AthleteFields-CV7D84ce.js";import"./athletes-CRWhWaYr.js";import{n as at,t as ot}from"./CompanionsPanel-BLl4NqjW.js";import{n as st,t as ct}from"./EmergencyFields-BqS0HbR-.js";import{a as lt,i as ut,n as dt,o as en,r as tn,t as x}from"./ProfileSectionForm-mkmi0C8q.js";import{n as S,t as C}from"./KitFields-FGAUsaq3.js";import{n as w,t as T}from"./SportsFields-DiQPNNWH.js";var E,D,O;function k(){return(k=e((()=>{E=o(),h(),ee(),d(),p(),ie(),t(),D=e=>e===null?`Sin fecha de nacimiento`:`${e} años`,O=({dependents:e})=>e.length?(0,E.jsx)(`ul`,{className:`athlete-list`,children:e.map(e=>(0,E.jsxs)(`li`,{className:`athlete-list-item`,children:[(0,E.jsxs)(`div`,{children:[(0,E.jsxs)(`strong`,{children:[e.firstName,` `,e.lastName]}),(0,E.jsxs)(`p`,{className:`athlete-meta`,children:[D(e.age),` · perfil al `,e.completion,` %`]})]}),(0,E.jsxs)(l,{gap:2,align:`end`,children:[e.turnedAdult?(0,E.jsx)(s,{tone:`warning`,children:`Ya cumplió 18`}):null,(0,E.jsx)(c,{label:`Ver ficha`,href:n.panel.dependent(e.id),linkAs:m,variant:`secondary`,size:`sm`})]})]},e.id))}):(0,E.jsx)(re,{icon:`users`,title:`Nadie a tu cargo todavía`,description:`Agrega a tus hijos o a los menores que inscribes para elegirlos en un toque al inscribirte.`})})))()}var A,j,M,N,P,F;function I(){return(I=e((()=>{A=o(),h(),j=a(),d(),rt(),p(),tt(),ae(),it(),at(),g(),st(),en(),S(),ut(),dt(),w(),nt(),t(),k(),M=({saved:e,sent:t,error:n})=>{let[r,i]=(0,j.useState)(()=>t===void 0?[...e]:oe(t));return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(`input`,{type:`hidden`,name:`disciplines`,value:JSON.stringify(se(r))}),(0,A.jsx)(T,{disciplines:r,onChange:i,error:n,idPrefix:`own-`})]})},N=({profile:e})=>(0,A.jsx)(f,{title:`Pasaporte público`,description:`Apagado por defecto. Si lo activas, cualquiera con el enlace ve tu nombre, tus deportes, tu club, tu historial de eventos, tus marcas y tus logros; nunca tu documento, tu edad, tu salud, tus contactos ni a las personas a tu cargo.`,children:(0,A.jsx)(x,{profileId:null,saved:e,children:()=>(0,A.jsxs)(l,{gap:3,children:[(0,A.jsx)(`input`,{type:`hidden`,name:`publicPassportField`,value:`1`}),(0,A.jsx)(u,{id:`own-publicPassport`,name:`publicPassport`,label:`Mostrar mi pasaporte público`,defaultChecked:e.publicPassport}),e.publicPassport&&e.publicSlug?(0,A.jsxs)(ne,{tone:`info`,children:[`Tu pasaporte usa el enlace`,` `,(0,A.jsx)(te,{href:n.athlete(e.publicSlug),children:n.athlete(e.publicSlug)}),`.`]}):null]})})}),P=({profile:e})=>(0,A.jsx)(f,{title:`Fotos en los podios`,description:`Si quedas entre los tres primeros de un evento, su podio puede mostrar una foto oficial donde aparece tu número de dorsal, siempre con marca de agua. Nunca se muestran fotos de menores de edad.`,children:(0,A.jsx)(x,{profileId:null,saved:e,children:()=>(0,A.jsxs)(l,{gap:3,children:[(0,A.jsx)(`input`,{type:`hidden`,name:`podiumPhotoHiddenField`,value:`1`}),(0,A.jsx)(u,{id:`own-podiumPhotoHidden`,name:`podiumPhotoHidden`,label:`Ocultar mi foto en los podios`,defaultChecked:!!e.podiumPhotoHidden})]})})}),F=({profile:e,dependents:t,companions:r=[],accountEmail:i,now:a})=>(0,A.jsxs)(`div`,{className:`athlete-page`,children:[(0,A.jsx)(f,{title:`Tu perfil`,description:`Con tu perfil completo, inscribirte toma un minuto.`,children:(0,A.jsx)(tn,{profile:e})}),(0,A.jsx)(f,{title:`Tus datos`,id:`details`,children:(0,A.jsx)(x,{profileId:null,saved:e,children:(t,n)=>(0,A.jsx)(b,{values:{...e,...n},errors:t,idPrefix:`own-`,whatsappNotices:{checked:n?.whatsappNotices===void 0?!!e.whatsappNotices:n.whatsappNotices===`on`,activatedAt:e.whatsappNotices?e.whatsappNoticesAt??null:null}})})}),(0,A.jsx)(f,{title:`Tus deportes`,description:`Para recomendarte eventos y mostrarlos en tu pasaporte.`,children:(0,A.jsx)(x,{profileId:null,saved:e,children:(t,n)=>(0,A.jsx)(M,{saved:e.disciplines,sent:n?.disciplines,error:t?.disciplines})})}),(0,A.jsx)(f,{title:`Contacto de emergencia`,id:`emergency`,children:(0,A.jsx)(x,{profileId:null,saved:e,children:(t,n)=>(0,A.jsx)(ct,{values:{...e,...n},errors:t,idPrefix:`own-`})})}),(0,A.jsx)(f,{title:`Talla y club`,children:(0,A.jsx)(x,{profileId:null,saved:e,children:(t,n)=>(0,A.jsx)(C,{values:{...e,...n},errors:t,idPrefix:`own-`})})}),(0,A.jsx)(f,{title:`Salud (opcional)`,description:`Datos sensibles: se guardan solo con tu autorización y puedes borrarlos cuando quieras.`,children:(0,A.jsx)(lt,{profileId:e.id,health:e.health,consented:!!e.healthConsentAt})}),(0,A.jsx)(N,{profile:e}),(0,A.jsx)(P,{profile:e}),(0,A.jsx)(f,{title:`Personas a mi cargo`,id:`dependents`,description:`Menores de 18 años que inscribes tú. No tienen cuenta ni aparecen en público con su nombre completo.`,action:(0,A.jsx)(c,{label:`Agregar`,href:n.panel.newDependent(),linkAs:m,variant:`secondary`,size:`sm`,leadingIcon:`plus`}),children:(0,A.jsx)(O,{dependents:t})}),(0,A.jsx)(ot,{companions:r,accountEmail:i,now:a})]})})))()}var L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{i(),L=o(),_(),I(),r(),{expect:R,userEvent:z,within:B}=__STORYBOOK_MODULE_TEST__,V={title:`Product/AthleteProfileView`,component:F,tags:[`autodocs`],args:{profile:y,dependents:[ce,ue],now:de},decorators:[e=>(0,L.jsx)(`div`,{style:{maxWidth:760},children:(0,L.jsx)(e,{})})],parameters:{nextjs:{appDirectory:!0}}},H=`Recibir avisos por WhatsApp`,U={play:async({canvasElement:e})=>{let t=B(e);await R(t.getByLabelText(H)).not.toBeChecked(),await R(t.getByText(/Te escribimos a este celular/)).toBeVisible(),await R(t.queryByText(/Activado el/)).toBeNull()}},W={args:{profile:{...y,whatsappNotices:!0,whatsappNoticesAt:`2026-12-16T09:30:00-05:00`}},play:async({canvasElement:e})=>{let t=B(e);await R(t.getByLabelText(H)).toBeChecked(),await R(t.getByText(/Activado el/)).toHaveTextContent(`Activado el 16 de diciembre de 2026`)}},G={args:{profile:{...y,phone:null}},play:async({canvasElement:e})=>{let t=B(e),n=t.getByLabelText(H);await z.click(n),await z.click(B(n.closest(`form`)).getByRole(`button`,{name:`Guardar`}));let r=await t.findAllByText(`Para recibir avisos por WhatsApp, escribe tu celular.`,{},{timeout:3e3});await R(r.length).toBeGreaterThan(0);let i=t.getByLabelText(H);await R(i).toBeChecked(),await R(i).toHaveAttribute(`aria-invalid`,`true`)}},K={args:{profile:le,dependents:[]}},q={args:{companions:[et,v],accountEmail:`carlos.mendoza@runkay.test`}},J=e=>B(e.closest(`form`)).getByRole(`button`,{name:`Guardar`}),Y={args:{profile:{...y,birthDate:null,age:null,phone:null},dependents:[]},play:async({canvasElement:e})=>{let t=B(e),n=e.querySelector(`#own-phone`);if(!n)throw Error(`The phone field (#own-phone) did not render`);await z.type(n,`987654321`),await z.click(J(n)),await R(await t.findByText(`Guardado.`,{},{timeout:3e3})).toBeVisible()}},X={play:async({canvasElement:e})=>{let t=B(e);await R(t.queryByLabelText(`Nombre de la disciplina`)).toBeNull();let n=t.getByLabelText(`Otra disciplina`);await z.click(n);let r=t.getByLabelText(`Nombre de la disciplina`);await R(r).toBeRequired(),await R(r).toHaveAttribute(`maxlength`,`40`),await R(t.getByText(`Por ejemplo: escalada, surf, básquet (de 2 a 40 caracteres).`)).toBeVisible(),await z.type(r,`Escalada`),await z.click(J(r)),await R(await t.findByText(`Guardado.`,{},{timeout:3e3})).toBeVisible()}},Z={args:{profile:{...y,disciplines:[{discipline:`trail`,level:`beginner`},{discipline:`other`,level:`advanced`,name:`Escalada`},{discipline:`other`,level:`beginner`,name:`Surf`}]}},play:async({canvasElement:e})=>{let t=B(e),n=t.getAllByLabelText(`Nombre de la disciplina`);await R(n.map(e=>e.value)).toEqual([`Escalada`,`Surf`]),await z.clear(n[1]),await z.type(n[1],`Escalada`),await z.click(J(n[1])),await R(await t.findByText(`Elige cada disciplina y su nivel (hasta 8).`,{},{timeout:3e3})).toBeVisible(),await R(t.getAllByLabelText(`Nombre de la disciplina`).map(e=>e.value)).toEqual([`Escalada`,`Escalada`])}},Q=[`WithDependents`,`WhatsappNoticesOn`,`WhatsappNoticesWithoutPhone`,`Incomplete`,`WithCompanions`,`WithoutBirthDate`,`OtherDiscipline`,`SeveralOtherDisciplines`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByLabelText(noticesLabel)).not.toBeChecked();
        await expect(canvas.getByText(/Te escribimos a este celular/)).toBeVisible();
        await expect(canvas.queryByText(/Activado el/)).toBeNull();
    },
}`,...U.parameters?.docs?.source},description:{story:`WhatsApp notices start off.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
    args: {
        profile: {
            ...carlosProfile,
            whatsappNotices: true,
            whatsappNoticesAt: '2026-12-16T09:30:00-05:00',
        },
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByLabelText(noticesLabel)).toBeChecked();

        await expect(canvas.getByText(/Activado el/)).toHaveTextContent(
            'Activado el 16 de diciembre de 2026',
        );
    },
}`,...W.parameters?.docs?.source},description:{story:`Notices on: shows since when.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
    args: { profile: { ...carlosProfile, phone: null } },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const checkbox = canvas.getByLabelText(noticesLabel);

        await userEvent.click(checkbox);

        await userEvent.click(
            within(checkbox.closest('form') as HTMLElement).getByRole('button', {
                name: 'Guardar',
            }),
        );

        // The section is rebuilt with what was sent: the box stays checked and the message sits next to it.
        const messages = await canvas.findAllByText(
            'Para recibir avisos por WhatsApp, escribe tu celular.',
            {},
            { timeout: 3000 },
        );

        await expect(messages.length).toBeGreaterThan(0);
        const again = canvas.getByLabelText(noticesLabel);

        await expect(again).toBeChecked();
        await expect(again).toHaveAttribute('aria-invalid', 'true');
    },
}`,...G.parameters?.docs?.source},description:{story:`Without a phone, the API refuses to turn notices on and says so next to the checkbox.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{ args: { profile: rosaProfile, dependents: [] } }`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
    args: {
        companions: [luciaCompanion, jorgeCompanion],
        accountEmail: 'carlos.mendoza@runkay.test',
    },
}`,...q.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
    args: {
        profile: { ...carlosProfile, birthDate: null, age: null, phone: null },
        dependents: [],
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        const phone = canvasElement.querySelector<HTMLInputElement>('#own-phone');

        if (!phone) {
            throw new Error('The phone field (#own-phone) did not render');
        }

        await userEvent.type(phone, '987654321');
        await userEvent.click(sectionButton(phone));
        await expect(await canvas.findByText('Guardado.', {}, { timeout: 3000 })).toBeVisible();
    },
}`,...Y.parameters?.docs?.source},description:{story:`An adult who skipped the welcome has no birth date: saving the phone sends only the phone and works.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.queryByLabelText('Nombre de la disciplina')).toBeNull();
        const other = canvas.getByLabelText('Otra disciplina');

        await userEvent.click(other);
        const name = canvas.getByLabelText('Nombre de la disciplina');

        await expect(name).toBeRequired();
        await expect(name).toHaveAttribute('maxlength', '40');

        await expect(
            canvas.getByText('Por ejemplo: escalada, surf, básquet (de 2 a 40 caracteres).'),
        ).toBeVisible();

        await userEvent.type(name, 'Escalada');
        await userEvent.click(sectionButton(name));
        await expect(await canvas.findByText('Guardado.', {}, { timeout: 3000 })).toBeVisible();
    },
}`,...X.parameters?.docs?.source},description:{story:`«Otra disciplina» asks its name; with it the section saves.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
    args: {
        profile: {
            ...carlosProfile,
            disciplines: [
                { discipline: 'trail', level: 'beginner' },
                { discipline: 'other', level: 'advanced', name: 'Escalada' },
                { discipline: 'other', level: 'beginner', name: 'Surf' },
            ],
        },
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const names = canvas.getAllByLabelText('Nombre de la disciplina');

        await expect(names.map((input) => (input as HTMLInputElement).value)).toEqual([
            'Escalada',
            'Surf',
        ]);

        // The same name twice is not allowed: the message from @runkay/rules shows next to the list.
        await userEvent.clear(names[1]);
        await userEvent.type(names[1], 'Escalada');
        await userEvent.click(sectionButton(names[1]));

        await expect(
            await canvas.findByText(
                'Elige cada disciplina y su nivel (hasta 8).',
                {},
                { timeout: 3000 },
            ),
        ).toBeVisible();

        // What was typed stays.
        await expect(
            canvas
                .getAllByLabelText('Nombre de la disciplina')
                .map((input) => (input as HTMLInputElement).value),
        ).toEqual(['Escalada', 'Escalada']);
    },
}`,...Z.parameters?.docs?.source},description:{story:`Several saved «Otra disciplina» keep their own row and name; the rules' message shows under the list.`,...Z.parameters?.docs?.description}}}})))()}$();export{K as Incomplete,X as OtherDiscipline,Z as SeveralOtherDisciplines,W as WhatsappNoticesOn,G as WhatsappNoticesWithoutPhone,q as WithCompanions,U as WithDependents,Y as WithoutBirthDate,Q as __namedExportsOrder,V as default};