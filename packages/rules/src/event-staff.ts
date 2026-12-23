/**
 * Event staff (ROL-12): the organizer invites people by email to help on one event, with only the
 * permissions they need. Today there is one permission, kit pickup. Staff never becomes an
 * organizer and never sees other events.
 */
import { normalizeRegistrationBib } from './kits.js';
import { matchesQuery, normalizeText } from './search.js';
import { LIMA_UTC_OFFSET_MS, MILLISECONDS_PER_DAY, MILLISECONDS_PER_MINUTE } from './units.js';

/** Permissions an organizer can give to a staff member, per event. Only kit pickup for now. */
export const EVENT_STAFF_PERMISSIONS = ['kit_delivery'] as const;
export type EventStaffPermission = (typeof EVENT_STAFF_PERMISSIONS)[number];

export const eventStaffPermissionLabels: Record<EventStaffPermission, string> = {
    kit_delivery: 'Entrega de kits',
};

export const isEventStaffPermission = (value: unknown): value is EventStaffPermission =>
    typeof value === 'string' && (EVENT_STAFF_PERMISSIONS as readonly string[]).includes(value);

/** At most 50 staff members (pending invitations included) per event. */
export const EVENT_STAFF_LIMIT = 50;

/** Whether one more person can be invited when the event already has `current` staff members. */
export const canAddEventStaff = (current: number): boolean => current < EVENT_STAFF_LIMIT;

/** A staff invitation link is valid for 7 days. */
export const STAFF_INVITATION_TTL_DAYS = 7;
export const STAFF_INVITATION_TTL_MS = STAFF_INVITATION_TTL_DAYS * MILLISECONDS_PER_DAY;

/** Staff access ends automatically this many days after the event (default), from 0 to 30. */
export const STAFF_ACCESS_DAYS_DEFAULT = 2;
export const STAFF_ACCESS_DAYS_MAX = 30;

/** The days after the event that staff keeps access; `null` if it is not a whole number from 0 to 30. */
export const parseStaffAccessDays = (value: unknown): number | null => {
    const text = typeof value === 'string' || typeof value === 'number' ? String(value).trim() : '';

    if (!/^\d{1,2}$/.test(text)) {
        return null;
    }

    const days = Number(text);

    return days <= STAFF_ACCESS_DAYS_MAX ? days : null;
};

/**
 * When staff access ends: at the end of the event's last day in Lima (the end date if it has one),
 * plus `days` whole days. With 0, access ends at midnight after the event.
 */
export const staffAccessEndsAt = (
    event: { date: Date | string; endDate?: Date | string | null },
    days: number,
): Date => {
    const last = new Date(event.endDate ?? event.date).getTime();

    const limaDayStart =
        Math.floor((last + LIMA_UTC_OFFSET_MS) / MILLISECONDS_PER_DAY) * MILLISECONDS_PER_DAY -
        LIMA_UTC_OFFSET_MS;

    return new Date(limaDayStart + (days + 1) * MILLISECONDS_PER_DAY - 1);
};

export type EventStaffStatus = 'pending' | 'expired' | 'active' | 'revoked' | 'ended';

export const eventStaffStatusLabels: Record<EventStaffStatus, string> = {
    pending: 'Invitación enviada',
    expired: 'Invitación vencida',
    active: 'Con acceso',
    revoked: 'Sin acceso',
    ended: 'Acceso terminado',
};

/** The state of a staff member: invitation, access, revoked by the organizer or ended after the event. */
export const eventStaffStatus = (
    member: {
        acceptedAt: Date | string | null;
        revokedAt: Date | string | null;
        expiresAt: Date | string;
    },
    accessEndsAt: Date,
    now: Date,
): EventStaffStatus => {
    if (member.revokedAt) {
        return 'revoked';
    }

    if (!member.acceptedAt) {
        return new Date(member.expiresAt).getTime() <= now.getTime() ? 'expired' : 'pending';
    }

    return accessEndsAt.getTime() < now.getTime() ? 'ended' : 'active';
};

/** «Deshacer» a kit delivery: within 5 minutes, only whoever marked it or the organizer. */
export const KIT_UNDO_WINDOW_MINUTES = 5;
export const KIT_UNDO_WINDOW_MS = KIT_UNDO_WINDOW_MINUTES * MILLISECONDS_PER_MINUTE;

export const canUndoKitDelivery = (
    delivery: { deliveredAt: Date | string | null; deliveredBy: string | null },
    account: { id: string; managesEvent: boolean },
    now: Date,
): boolean => {
    if (!delivery.deliveredAt) {
        return false;
    }

    if (!account.managesEvent && delivery.deliveredBy !== account.id) {
        return false;
    }

    return now.getTime() - new Date(delivery.deliveredAt).getTime() <= KIT_UNDO_WINDOW_MS;
};

export const eventStaffMessages = {
    email: 'Escribe un correo válido.',
    limit: `El evento ya tiene ${EVENT_STAFF_LIMIT} personas en su staff. Quita a alguien para invitar a otra.`,
    already: 'Esa persona ya está en el staff de este evento.',
    self: 'Tú ya organizas este evento.',
    accessDays: `Escribe cuántos días después del evento sigue el acceso (de 0 a ${STAFF_ACCESS_DAYS_MAX}).`,
    invalid: 'Este enlace de invitación no sirve. Pide al organizador que te invite de nuevo.',
    expired: 'La invitación venció. Pide al organizador que te la reenvíe.',
    used: 'Esta invitación ya se aceptó.',
    revoked: 'El organizador canceló esta invitación.',
    ended: 'El evento ya terminó: la invitación no se puede aceptar.',
    otherEmail: 'La invitación es para otro correo. Entra con la cuenta de ese correo.',
    notFound: 'No encontramos a esa persona en el staff del evento.',
    noAccess: 'Ya no tienes acceso a la entrega de kits de este evento.',
    undoExpired: `Solo se puede deshacer durante ${KIT_UNDO_WINDOW_MINUTES} minutos, y solo quien marcó la entrega o el organizador.`,
    notDelivered: 'Este kit no está marcado como entregado.',
} as const;

/** Subject and link text of the invitation email. */
export const staffInvitationLinkText = (eventTitle: string): string =>
    `Ayudar en la entrega de kits de ${eventTitle}`;

/** Staff finds kits by name or bib; it never browses the whole list of registrations. */
export const STAFF_KIT_SEARCH_MIN_LENGTH = 2;
export const STAFF_KIT_SEARCH_LIMIT = 20;

/**
 * The registrations a staff search returns: none for an empty search; the exact bib («#008» finds
 * 8), or names that contain the search (2 characters or more, accents ignored); at most 20.
 */
export const staffKitSearch = <T extends { fullName: string; bib: string | null }>(
    items: readonly T[],
    query: string | null | undefined,
): T[] => {
    const text = (query ?? '').trim();

    if (!text) {
        return [];
    }

    const bib = normalizeRegistrationBib(text);
    const byName = normalizeText(text).length >= STAFF_KIT_SEARCH_MIN_LENGTH;

    return items
        .filter(
            (item) =>
                (bib !== null && item.bib === bib) || (byName && matchesQuery(text, item.fullName)),
        )
        .slice(0, STAFF_KIT_SEARCH_LIMIT);
};
