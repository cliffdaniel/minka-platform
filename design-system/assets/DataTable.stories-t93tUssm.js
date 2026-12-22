import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./react-Cdudld29.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";import{t as a}from"./Badge-CStOsaAN.js";import{t as o}from"./Button-CLDUPR7k.js";import{t as s}from"./Badge-C7gOdhok.js";import{t as c}from"./Button-Wgnj0NJk.js";import{n as l,t as u}from"./DataTable-CpSlFMGr.js";var d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{n(),d=i(),f=r(),s(),c(),l(),t(),{expect:p,userEvent:m,within:h}=__STORYBOOK_MODULE_TEST__,g=[{id:`1`,name:`Proyecto Alfa`,team:`Diseño`,state:`Activo`,tasks:12},{id:`2`,name:`Proyecto Beta`,team:`Ingeniería`,state:`Pausado`,tasks:4},{id:`3`,name:`Proyecto Gamma`,team:`Diseño`,state:`Activo`,tasks:31}],_=(e,t)=>{let n=e.querySelector(t);if(!n)throw Error(`No element matches "${t}"`);return n},v=({rows:e,loading:t,empty:n,stackOn:r})=>{let[i,o]=(0,f.useState)();return(0,d.jsx)(u,{caption:`Proyectos`,rows:e,rowKey:e=>e.id,loading:t,emptyTitle:n,stackOn:r,sort:i,onSortChange:o,columns:[{key:`name`,header:`Nombre`,sortValue:e=>e.name,render:e=>e.name},{key:`team`,header:`Equipo`,sortValue:e=>e.team,render:e=>e.team},{key:`state`,header:`Estado`,render:e=>(0,d.jsx)(a,{tone:e.state===`Activo`?`success`:`neutral`,children:e.state})},{key:`tasks`,header:`Tareas`,align:`end`,sortValue:e=>e.tasks,render:e=>e.tasks}]})},y={title:`Organisms/DataTable`,component:v,tags:[`autodocs`],parameters:{docs:{usage:{when:[`To compare many records with the same columns: registrations, orders, users.`,`When the user needs to sort, scan or act on rows.`],whenNot:["For a few items with different content: use cards or a `CollectionView`.",`For a layout of label and value pairs: use a description list.`],do:["Write a `caption` that says what the table lists.","Align numbers and amounts to the end (`align: 'end'`).",'Use `stackOn="mobile"` when the table has more than three columns.',`Give the empty state a title and, if there is one, an action.`],dont:[`Don’t use a table for layout.`,`Don’t make every column sortable: only those people sort by.`],accessibility:["It renders a native `<table>` with a caption, column headers and row headers.","Sortable headers are buttons and the column carries `aria-sort`.",`The table’s region is named «Tabla: caption» so it can be reached from the landmarks list.`]}}},args:{rows:g}},b={},x={args:{loading:!0}},S={args:{rows:[],empty:`Aún no hay proyectos`}},C={globals:{viewport:{value:`compact`,isRotated:!1}}},w={play:async({canvasElement:e})=>{let t=h(e),n=()=>t.getAllByRole(`row`).slice(1).map(e=>h(e).getAllByRole(`cell`)[0].textContent);await m.click(t.getByRole(`button`,{name:`Tareas`})),await p(n()).toEqual([`Proyecto Beta`,`Proyecto Alfa`,`Proyecto Gamma`]),await m.click(t.getByRole(`button`,{name:`Tareas`})),await p(n()).toEqual([`Proyecto Gamma`,`Proyecto Alfa`,`Proyecto Beta`]),await p(t.getByRole(`columnheader`,{name:`Tareas`})).toHaveAttribute(`aria-sort`,`descending`),await m.click(t.getByRole(`button`,{name:`Tareas`})),await p(n()).toEqual([`Proyecto Alfa`,`Proyecto Beta`,`Proyecto Gamma`])}},T={args:{stackOn:`mobile`},globals:{viewport:{value:`compact`,isRotated:!1}},play:async({canvasElement:e})=>{let t=_(e,`.ds-tablewrap`);await p(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth+1),await p(getComputedStyle(_(e,`tbody tr`)).display).toBe(window.innerWidth<640?`grid`:`table-row`)}},E={render:()=>(0,d.jsx)(u,{caption:`Proyectos`,rows:g,rowKey:e=>e.id,stackOn:`mobile`,columns:[{key:`name`,header:`Nombre`,render:e=>e.name},{key:`team`,header:`Equipo`,render:e=>e.team},{key:`actions`,header:`Acciones`,kind:`actions`,render:e=>(0,d.jsx)(o,{label:`Abrir`,"aria-label":`Abrir ${e.name}`,size:`sm`,variant:`ghost`})}]}),play:async({canvasElement:e})=>{await p(h(e).getByRole(`button`,{name:`Abrir Proyecto Beta`})).toBeVisible()}},D={...E,globals:{viewport:{value:`compact`,isRotated:!1}}},O={render:()=>(0,d.jsx)(u,{caption:`Proyectos`,rows:[],rowKey:()=>``,columns:[{key:`name`,header:`Nombre`,render:()=>null}],emptyTitle:`Ningún proyecto coincide con la búsqueda`,emptyAction:(0,d.jsx)(o,{label:`Limpiar filtros`,variant:`outline`,size:`sm`})}),play:async({canvasElement:e})=>{await p(h(e).getByRole(`button`,{name:`Limpiar filtros`})).toBeVisible()}},k=[`Default`,`Loading`,`Empty`,`Narrow`,`SortsByColumn`,`StackedOnMobile`,`WithRowActions`,`RowActionsOnMobile`,`EmptyWithAction`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ args: { loading: true } }`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{ args: { rows: [], empty: 'Aún no hay proyectos' } }`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{ globals: { viewport: { value: 'compact', isRotated: false } } }`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        const names = () =>
            canvas
                .getAllByRole('row')
                .slice(1)
                .map((row) => within(row).getAllByRole('cell')[0].textContent);

        await userEvent.click(canvas.getByRole('button', { name: 'Tareas' }));
        await expect(names()).toEqual(['Proyecto Beta', 'Proyecto Alfa', 'Proyecto Gamma']);
        await userEvent.click(canvas.getByRole('button', { name: 'Tareas' }));
        await expect(names()).toEqual(['Proyecto Gamma', 'Proyecto Alfa', 'Proyecto Beta']);

        await expect(canvas.getByRole('columnheader', { name: 'Tareas' })).toHaveAttribute(
            'aria-sort',
            'descending',
        );

        await userEvent.click(canvas.getByRole('button', { name: 'Tareas' }));
        await expect(names()).toEqual(['Proyecto Alfa', 'Proyecto Beta', 'Proyecto Gamma']);
    },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
    args: { stackOn: 'mobile' },
    globals: { viewport: { value: 'compact', isRotated: false } },
    play: async ({ canvasElement }) => {
        // Each row is a block: the table does not overflow and needs no sideways scrolling.
        const wrap = getRequiredElement(canvasElement, '.ds-tablewrap');

        await expect(wrap.scrollWidth).toBeLessThanOrEqual(wrap.clientWidth + 1);

        await expect(getComputedStyle(getRequiredElement(canvasElement, 'tbody tr')).display).toBe(
            window.innerWidth < 640 ? 'grid' : 'table-row',
        );
    },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
    render: () => (
        <DataTable
            caption="Proyectos"
            rows={rows}
            rowKey={(row) => row.id}
            stackOn="mobile"
            columns={[
                { key: 'name', header: 'Nombre', render: (row) => row.name },
                { key: 'team', header: 'Equipo', render: (row) => row.team },
                {
                    key: 'actions',
                    header: 'Acciones',
                    kind: 'actions',
                    render: (row) => (
                        <Button
                            label="Abrir"
                            aria-label={\`Abrir \${row.name}\`}
                            size="sm"
                            variant="ghost"
                        />
                    ),
                },
            ]}
        />
    ),
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByRole('button', { name: 'Abrir Proyecto Beta' }),
        ).toBeVisible();
    },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
    ...WithRowActions,
    globals: { viewport: { value: 'compact', isRotated: false } },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
    render: () => (
        <DataTable
            caption="Proyectos"
            rows={[]}
            rowKey={() => ''}
            columns={[{ key: 'name', header: 'Nombre', render: () => null }]}
            emptyTitle="Ningún proyecto coincide con la búsqueda"
            emptyAction={<Button label="Limpiar filtros" variant="outline" size="sm" />}
        />
    ),
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByRole('button', { name: 'Limpiar filtros' }),
        ).toBeVisible();
    },
}`,...O.parameters?.docs?.source}}}})))()}A();export{b as Default,S as Empty,O as EmptyWithAction,x as Loading,C as Narrow,D as RowActionsOnMobile,w as SortsByColumn,T as StackedOnMobile,E as WithRowActions,k as __namedExportsOrder,y as default};