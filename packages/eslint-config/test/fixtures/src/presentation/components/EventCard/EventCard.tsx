import type { ReactElement } from 'react';

export interface EventCardProps {
    readonly title: string;
    readonly city?: string;
}

export const EventCard = ({ title, city }: EventCardProps): ReactElement => (
    <article>
        <h2>{title}</h2>
        {city === undefined ? null : <p>{city}</p>}
    </article>
);
