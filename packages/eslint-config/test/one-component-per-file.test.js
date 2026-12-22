import rule from '../plugin/rules/one-component-per-file.js';

import { ruleTester } from './rule-tester.js';

ruleTester.run('one-component-per-file', rule, {
    valid: [
        'export function EventCard() { return <div />; }',
        `export default function Page() { return <main />; }
         export const metadata = { title: 'Eventos' };
         export async function generateMetadata() { return {}; }`,
        `function Row() { return <li />; }
         export function EventList() { return <ul><Row /></ul>; }`,
        `export type EventCardProps = { title: string };
         export const EventCard = ({ title }: EventCardProps) => <h2>{title}</h2>;
         export const EVENT_CARD_HEIGHT = 120;`,
        "export { Button } from './Button';\nexport { Input } from './Input';",
        `const Button = memo(() => <button />);
         export default Button;`,
        'export const Primary = { args: { label: "Guardar" } };\nexport const Secondary = { args: {} };',
    ],
    invalid: [
        {
            code: `export function EventCard() { return <div />; }
                   export function EventList() { return <ul />; }`,
            errors: [{ messageId: 'second', data: { name: 'EventList', first: 'EventCard' } }],
        },
        {
            code: `export default function Page() { return <main />; }
                   export const Header = () => <header />;`,
            errors: [{ messageId: 'second' }],
        },
        {
            code: `const Title = forwardRef((props, ref) => <h1 ref={ref} />);
                   const Body = () => <p />;
                   export { Title, Body };`,
            errors: [{ messageId: 'second' }],
        },
    ],
});
