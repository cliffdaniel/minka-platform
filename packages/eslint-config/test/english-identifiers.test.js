import rule from '../plugin/rules/english-identifiers.js';

import { ruleTester } from './rule-tester.js';

ruleTester.run('english-identifiers', rule, {
    valid: [
        'const eventName = "Maratón de Lima";',
        'function findEvent(eventId: string) { return eventId; }',
        'class RegistrationService { cancel(): void {} }',
        'interface Athlete { firstName: string }',
        'enum Role { Organizer, Athlete }',
        "const labels = { title: 'Inscripciones' };",
        "import { crearEvento } from 'legacy';",
        { code: 'const codigo = 1;', options: [{ allow: ['codigo'] }] },
        'const { data: events } = response;',
    ],
    invalid: [
        {
            code: 'const nombreEvento = "x";',
            errors: [
                { messageId: 'spanish', data: { name: 'nombreEvento', words: 'nombre, evento' } },
            ],
        },
        { code: 'function buscar(id: string) {}', errors: [{ messageId: 'spanish' }] },
        { code: 'const run = (fecha: Date) => fecha;', errors: [{ messageId: 'spanish' }] },
        { code: 'class Inscripcion {}', errors: [{ messageId: 'spanish' }] },
        { code: 'class A { cancelar() {} }', errors: [{ messageId: 'spanish' }] },
        {
            code: 'class A { constructor(private readonly eventos: string[]) {} }',
            errors: [{ messageId: 'spanish' }],
        },
        { code: 'interface Evento {}', errors: [{ messageId: 'spanish' }] },
        { code: 'type Props = { titulo: string };', errors: [{ messageId: 'spanish' }] },
        { code: 'enum Role { Organizador }', errors: [{ messageId: 'spanish' }] },
        { code: 'const labels = { estado: 1 };', errors: [{ messageId: 'spanish' }] },
        { code: 'const { nombre } = athlete;', errors: [{ messageId: 'spanish' }] },
        { code: 'const año = 2026;', errors: [{ messageId: 'nonAscii' }] },
        { code: 'try {} catch (errorDePago) {}', errors: [{ messageId: 'spanish' }] },
    ],
});
