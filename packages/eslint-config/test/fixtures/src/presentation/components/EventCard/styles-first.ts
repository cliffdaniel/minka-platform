import './event-card.css';

import { isFull } from '@/src/domain/event-capacity';

export const startsFull = (): boolean => isFull({ taken: 0, total: 1 });
