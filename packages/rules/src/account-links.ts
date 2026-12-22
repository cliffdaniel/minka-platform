/**
 * Enlaces de un solo uso que llegan por correo para elegir una contraseña: la invitación de un
 * organizador y la recuperación de la contraseña. Los mismos mensajes en la API, web y mobile.
 */

/** Por qué un enlace no sirve. */
import { BRAND_NAME } from './beta';

export type AccountLinkProblem = 'invalid' | 'expired' | 'used';

/** Estado HTTP con el que la API responde cada problema. */
export const accountLinkStatus: Record<AccountLinkProblem, number> = {
    invalid: 404,
    expired: 410,
    used: 409,
};

/** Problema según el estado HTTP de la respuesta, o `null` si no es uno de estos. */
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
 * Lo que se responde siempre al pedir el enlace, exista o no la cuenta: así nadie puede averiguar
 * qué correos están registrados.
 */
export const passwordResetRequestedMessage =
    'Si hay una cuenta con ese correo, te enviamos un enlace para elegir una contraseña nueva. Vence en 1 hora. Revisa también la carpeta de correo no deseado.';

/** Después de elegir la contraseña nueva con el enlace. */
export const passwordResetDoneMessage =
    'Listo: cambiamos tu contraseña y cerramos todas tus sesiones. Inicia sesión con la contraseña nueva.';
