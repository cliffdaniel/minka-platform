import type { ReactElement } from 'react';

export const RaceFilters = (): ReactElement => (
    <form style={{ gap: '8px' }}>
        <label>
            Fecha
            <input type="date" />
        </label>
    </form>
);
