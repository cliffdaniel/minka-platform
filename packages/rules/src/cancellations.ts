/**
 * Cancelación por el deportista (demo del deportista, P1): el organizador decide si su evento la
 * permite y hasta cuándo (sin fecha, hasta que empieza). Las devoluciones se coordinan fuera de
 * Runkay según el texto del organizador.
 */

export interface CancellationPolicy {
    allowsCancellation: boolean;
    cancellationDeadline: string | Date | null | undefined;
    /** Inicio del evento (o de la modalidad). */
    eventDate: string | Date;
}

export type CancellationClosed = 'not_allowed' | 'deadline_passed';

const time = (value: string | Date) =>
    value instanceof Date ? value.getTime() : Date.parse(value);

/** Último momento para cancelar: la fecha del organizador o, sin ella, el inicio del evento. */
export const cancellationLimit = (policy: CancellationPolicy): number =>
    policy.cancellationDeadline
        ? Math.min(time(policy.cancellationDeadline), time(policy.eventDate))
        : time(policy.eventDate);

/** Por qué el deportista ya no puede cancelar, o `null` si todavía puede. */
export const athleteCancellationClosed = (
    policy: CancellationPolicy,
    now: number,
): CancellationClosed | null => {
    if (!policy.allowsCancellation) {
        return 'not_allowed';
    }

    return now < cancellationLimit(policy) ? null : 'deadline_passed';
};

/** Lo que escribe el organizador: la fecha límite debe caer antes del inicio del evento. */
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
