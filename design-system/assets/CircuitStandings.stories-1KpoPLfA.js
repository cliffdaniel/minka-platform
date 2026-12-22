import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{i as t,r as n,s as r}from"./circuits-BqVZrehV.js";import{n as i,t as a}from"./CircuitStandings-B4tE7tIe.js";var o,s,c,l,u,d;function f(){return(f=e((()=>{t(),i(),o={title:`Product/CircuitStandings`,component:a,args:{circuitName:r.name,standings:r.standings,stages:r.stages},parameters:{nextjs:{appDirectory:!0}}},s={},c={args:{standings:[{...r.standings[0],rows:r.standings[0].rows.map((e,t)=>t===0?{...e,total:100,stagesCounted:1,stages:e.stages.map((e,t)=>({...e,counted:t===0}))}:e)}]}},l={args:{standings:n.standings}},u={globals:{viewport:{value:`compact`,isRotated:!1}}},d=[`Groups`,`BestStages`,`Empty`,`Mobile`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
    args: {
        standings: [
            {
                ...publicCircuit.standings[0],
                rows: publicCircuit.standings[0].rows.map((row, index) =>
                    index === 0
                        ? {
                              ...row,
                              total: 100,
                              stagesCounted: 1,
                              stages: row.stages.map((stage, position) => ({
                                  ...stage,
                                  counted: position === 0,
                              })),
                          }
                        : row,
                ),
            },
        ],
    },
}`,...c.parameters?.docs?.source},description:{story:`A point that is not in the total (best N stages) is struck through.`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ args: { standings: emptyPublicCircuit.standings } }`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{ globals: { viewport: { value: 'compact', isRotated: false } } }`,...u.parameters?.docs?.source}}}})))()}f();export{c as BestStages,l as Empty,s as Groups,u as Mobile,d as __namedExportsOrder,o as default};