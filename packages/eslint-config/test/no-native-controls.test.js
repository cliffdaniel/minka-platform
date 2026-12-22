import rule from '../plugin/rules/no-native-controls.js';

import { ruleTester } from './rule-tester.js';

ruleTester.run('no-native-controls', rule, {
    valid: [
        '<Select label="Distancia" />',
        '<ComboBox label="Ciudad" />',
        '<DatePicker label="Fecha" />',
        '<input type="text" />',
        '<input type="email" name="email" />',
        '<input type="checkbox" />',
        '<input />',
        '<input type={kind} />',
        '<input type={isDate ? "date" : "text"} />',
        '<input {...props} />',
        '<input type={`${kind}`} />',
        '<Form.select />',
        '<button type="button">Guardar</button>',
        '<option value="10k">10K</option>',
    ],
    invalid: [
        {
            code: '<select name="distance"><option>10K</option></select>',
            errors: [{ messageId: 'select' }],
        },
        {
            code: '<select />',
            errors: [{ messageId: 'select' }],
        },
        {
            code: '<input type="date" />',
            errors: [{ messageId: 'input', data: { type: 'date', component: 'DatePicker' } }],
        },
        {
            code: '<input type="month" />',
            errors: [{ messageId: 'input', data: { type: 'month', component: 'DatePicker' } }],
        },
        {
            code: '<input type="week" />',
            errors: [{ messageId: 'input', data: { type: 'week', component: 'DatePicker' } }],
        },
        {
            code: '<input type="time" />',
            errors: [{ messageId: 'input', data: { type: 'time', component: 'TimeField' } }],
        },
        {
            code: '<input type="datetime-local" />',
            errors: [
                {
                    messageId: 'input',
                    data: { type: 'datetime-local', component: 'DatePicker with a TimeField' },
                },
            ],
        },
        {
            code: '<input type="range" min={0} max={100} />',
            errors: [{ messageId: 'input', data: { type: 'range', component: 'Slider' } }],
        },
        {
            code: "<input type={'date'} />",
            errors: [{ messageId: 'input', data: { type: 'date', component: 'DatePicker' } }],
        },
        {
            code: '<input type={`time`} />',
            errors: [{ messageId: 'input', data: { type: 'time', component: 'TimeField' } }],
        },
        {
            code: '<input type="DATE" />',
            errors: [{ messageId: 'input', data: { type: 'date', component: 'DatePicker' } }],
        },
        {
            code: '<input {...props} type="range" />',
            errors: [{ messageId: 'input', data: { type: 'range', component: 'Slider' } }],
        },
        {
            code: `const Filters = () => (
                       <form>
                           <select name="sport" />
                           <input type="date" />
                       </form>
                   );`,
            errors: [{ messageId: 'select' }, { messageId: 'input' }],
        },
    ],
});
