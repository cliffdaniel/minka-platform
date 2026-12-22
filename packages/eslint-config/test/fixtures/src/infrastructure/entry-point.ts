// First: the setup runs before anything reads the clock.
import '@/src/infrastructure/clock-setup';

import { isFull } from '@/src/domain/event-capacity';

export const startsFull = (): boolean => isFull({ taken: 0, total: 0 });
