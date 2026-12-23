/**
 * Single-use links that arrive by e-mail to choose a password: an organizer's invitation and the
 * password reset. The same messages in the API, web and mobile.
 */

/** Why a link does not work. */
import { BRAND_NAME } from './beta.js';

export type AccountLinkProblem = 'invalid' | 'expired' | 'used';

/** HTTP status the API responds with for each problem. */
export const accountLinkStatus: Record<AccountLinkProblem, number> = {
    invalid: 404,
    expired: 410,
    used: 409,
};

/** The problem for the response's HTTP status, or `null` if it is not one of these. */
export const accountLinkProblemOf = (status: number): AccountLinkProblem | null =>
    (Object.keys(accountLinkStatus) as AccountLinkProblem[]).find(
        (problem) => accountLinkStatus[problem] === status,
    ) ?? null;

export const invitationMessages: Record<AccountLinkProblem, string> = {
    invalid:
        'Este enlace de activación no es válido. Revisa que esté completo; si te enviaron otro más reciente, usa ese.',
    expired: `Este enlace de activación venció. Pide al equipo de ${BRAND_NAME} que te envíe uno nuevo.`,
    used: 'Tu cuenta ya está activada. Inicia sesión con tu correo y la contraseña que elegiste.',
};

export const passwordResetMessages: Record<AccountLinkProblem, string> = {
    invalid:
        'Este enlace para cambiar la contraseña no es válido. Revisa que esté completo; si pediste otro más reciente, usa ese.',
    expired: 'Este enlace para cambiar la contraseña venció: dura 1 hora. Pide uno nuevo.',
    used: 'Este enlace ya se usó. Si no recuerdas la contraseña nueva, pide otro enlace.',
};

/**
 * What is always answered when the link is requested, whether or not the account exists: that way
 * nobody can find out which e-mails are registered.
 */
export const passwordResetRequestedMessage =
    'Si hay una cuenta con ese correo, te enviamos un enlace para elegir una contraseña nueva. Vence en 1 hora. Revisa también la carpeta de correo no deseado.';

/** After choosing the new password with the link. */
export const passwordResetDoneMessage =
    'Listo: cambiamos tu contraseña y cerramos todas tus sesiones. Inicia sesión con la contraseña nueva.';
