/**
 * Transferring the spot (athlete demo, P2): if the organizer allows it and until its deadline,
 * whoever has a confirmed registration offers it to another person by e-mail. The other person
 * accepts it from their own account, with a complete profile and if they meet the modality's
 * requirements; until then the spot still belongs to whoever offers it. The payment does not change
 * hands: the money is settled outside Runkay.
 */
import { normalizeEmail } from './claims.js';
import { MILLISECONDS_PER_DAY } from './units.js';

export interface TransferPolicy {
    allowsTransfer: boolean;
    transferDeadline: string | Date | null | undefined;
    /** Start of the event. */
    eventDate: string | Date;
}

export type TransferClosed = 'not_allowed' | 'deadline_passed';

/** Page where the spot is accepted (`?token=`). */
export const REGISTRATION_TRANSFER_PATH = '/ceder-cupo';

/** Longest time the link stays valid (never past the organizer's deadline). */
export const REGISTRATION_TRANSFER_TTL_DAYS = 7;

const time = (value: string | Date) =>
    value instanceof Date ? value.getTime() : Date.parse(value);

/**
 * Last moment to transfer and to accept: the organizer's date or, without one, the start of the
 * event.
 */
export const transferLimit = (policy: TransferPolicy): number =>
    policy.transferDeadline
        ? Math.min(time(policy.transferDeadline), time(policy.eventDate))
        : time(policy.eventDate);

/** Why the spot can no longer be transferred (or accepted), or `null` while it still can. */
export const transferClosed = (policy: TransferPolicy, now: number): TransferClosed | null => {
    if (!policy.allowsTransfer) {
        return 'not_allowed';
    }

    return now < transferLimit(policy) ? null : 'deadline_passed';
};

/** Until when a link sent now is valid. */
export const transferLinkExpiry = (policy: TransferPolicy, now: number): number =>
    Math.min(now + REGISTRATION_TRANSFER_TTL_DAYS * MILLISECONDS_PER_DAY, transferLimit(policy));

export const transferMessages = {
    notAllowed: 'Este evento no permite ceder el cupo. Escribe al organizador.',
    deadlinePassed: 'El plazo para ceder el cupo ya venció.',
    deadlineInvalid: 'Escribe una fecha y hora válidas para el plazo para ceder el cupo.',
    deadlineAfterStart: 'El plazo para ceder el cupo debe terminar antes de que empiece el evento.',
    notConfirmed: 'Solo se cede un cupo con el pago confirmado.',
    kitDelivered: 'El kit de esta inscripción ya se entregó: el cupo ya no se puede ceder.',
    email: 'Escribe el correo de la persona a quien le cedes el cupo.',
    ownEmail: 'Ese es tu correo: escribe el de la persona a quien le cedes el cupo.',
    noOffer: 'No hay un ofrecimiento pendiente para este cupo.',
    minor: 'Un menor de 18 años no acepta un cupo cedido: a un menor lo inscribe su apoderado.',
} as const;

/** What the organizer types: the deadline must fall before the start of the event. */
export const transferDeadlineProblem = (
    deadline: string | Date | null | undefined,
    eventDate: string | Date,
): string | null => {
    if (!deadline) {
        return null;
    }

    const limit = time(deadline);

    if (Number.isNaN(limit)) {
        return transferMessages.deadlineInvalid;
    }

    return limit < time(eventDate) ? null : transferMessages.deadlineAfterStart;
};

export type TransferOfferRefusal = 'not_found' | 'not_confirmed' | 'kit_delivered' | TransferClosed;

export const transferOfferMessages: Record<Exclude<TransferOfferRefusal, 'not_found'>, string> = {
    not_confirmed: transferMessages.notConfirmed,
    kit_delivered: transferMessages.kitDelivered,
    not_allowed: transferMessages.notAllowed,
    deadline_passed: transferMessages.deadlinePassed,
};

/** The other person's e-mail: valid and different from the account's. */
export const checkTransferEmail = (
    value: unknown,
    accountEmail: string,
): { email: string } | { error: string } => {
    const email = normalizeEmail(value);

    if (!email) {
        return { error: transferMessages.email };
    }

    if (email === accountEmail.trim().toLowerCase()) {
        return { error: transferMessages.ownEmail };
    }

    return { email };
};

export type TransferAcceptRefusal =
    | 'invalid'
    | 'used'
    | 'expired'
    | 'other_email'
    | 'own_registration'
    | 'not_available'
    | 'incomplete_profile'
    | 'not_eligible'
    | 'already_registered'
    | TransferClosed;

export const transferAcceptMessages: Record<TransferAcceptRefusal, string> = {
    invalid:
        'Este enlace no es válido: quizás te llegó uno más reciente o quien te cedió el cupo lo anuló.',
    used: 'Este cupo ya se aceptó.',
    expired: 'Este enlace venció. Pide a quien te cedió el cupo que te envíe uno nuevo.',
    other_email: 'Este enlace es para otro correo: entra con la cuenta del correo al que llegó.',
    own_registration: 'Este cupo ya es tuyo.',
    not_available:
        'Este cupo ya no se puede ceder: se canceló, cambió de dueño o ya se entregó el kit.',
    incomplete_profile: 'Completa tu perfil de deportista para aceptar el cupo.',
    not_eligible: 'No cumples las condiciones de esta modalidad.',
    already_registered: 'Ya tienes una inscripción en esta modalidad (o una con tu documento).',
    not_allowed: transferMessages.notAllowed,
    deadline_passed: transferMessages.deadlinePassed,
};
