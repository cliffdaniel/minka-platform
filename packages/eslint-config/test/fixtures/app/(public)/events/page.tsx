import type { ReactElement } from 'react';

import { EventCard } from '@/src/presentation/components/EventCard/EventCard';

export default function EventsPage(): ReactElement {
    return (
        <main>
            <EventCard title="Maratón de Lima" />
        </main>
    );
}
