import { isFull } from '@/src/domain/event-capacity';

import './event-card.css';
import './event-card-theme.css';

export const cardIsFull = (): boolean => isFull({ taken: 1, total: 1 });
