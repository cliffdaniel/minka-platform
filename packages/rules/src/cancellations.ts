/**
 * Cancellation by the athlete (athlete demo, P1): the organizer decides whether their event allows
 * it and until when (with no date, until the event starts). Refunds are arranged outside Runkay
 * according to the organizer's text.
 */

export interface CancellationPolicy {
    allowsCancellation: boolean;
    cancellationDeadline: string | Date | null | undefined;
    /** Start of the event (or of the modality). */
    eventDate: string | Date;
}

export type CancellationClosed = 'not_allowed' | 'deadline_passed';

const time = (value: string | Date) =>
    value instanceof Date ? value.getTime() : Date.parse(value);

/** Last moment to cancel: the organizer's date or, without one, the start of the event. */
export const cancellationLimit = (policy: CancellationPolicy): number =>
    policy.cancellationDeadline
        ? Math.min(time(policy.cancellationDeadline), time(policy.eventDate))
        : time(policy.eventDate);

/** Why the athlete can no longer cancel, or `null` if they still can. */
export const athleteCancellationClosed = (
    policy: CancellationPolicy,
    now: number,
): CancellationClosed | null => {
    if (!policy.allowsCancellation) {
        return 'not_allowed';
    }

    return now < cancellationLimit(policy) ? null : 'deadline_passed';
};

/** What the organizer writes: the deadline must fall before the start of the event. */
export const cancellationDeadlineProblem = (
    deadline: string | Date | null | undefined,
    eventDate: string | Date,
): string | null => {
    if (!deadline) {
        return null;
    }

    const limit = time(deadline);

    if (Number.isNaN(limit)) {
        return cancellationMessages.deadlineInvalid;
    }

    return limit < time(eventDate) ? null : cancellationMessages.deadlineAfterStart;
};

export const REFUND_POLICY_MAX_LENGTH = 1500;
export const GUARDIAN_AUTHORIZATION_MAX_LENGTH = 3000;

export const cancellationMessages = {
    notAllowed: 'Este evento no permite cancelar la inscripción. Escribe al organizador.',
    deadlinePassed: 'El plazo para cancelar ya venció. Escribe al organizador.',
    deadlineInvalid: 'Escribe una fecha y hora válidas para el plazo de cancelación.',
    deadlineAfterStart: 'El plazo para cancelar debe terminar antes de que empiece el evento.',
    refundPolicy: `Escribe la política de devoluciones en hasta ${REFUND_POLICY_MAX_LENGTH} caracteres.`,
    guardianAuthorization: `Escribe la autorización del apoderado en hasta ${GUARDIAN_AUTHORIZATION_MAX_LENGTH} caracteres.`,
    noRefundPolicy:
        'El organizador no publicó una política de devoluciones: coordina con él cualquier devolución.',
} as const;

export const cancellationClosedMessages: Record<CancellationClosed, string> = {
    not_allowed: cancellationMessages.notAllowed,
    deadline_passed: cancellationMessages.deadlinePassed,
};
