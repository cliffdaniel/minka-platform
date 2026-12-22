/** Estado de una cuenta en la lista del super administrador (web y mobile). */
export type AccountState = 'active' | 'deactivated' | 'invited' | 'invitationExpired';

export const accountStateLabels: Record<AccountState, string> = {
    active: 'Activa',
    deactivated: 'Desactivada',
    invited: 'Invitación pendiente',
    invitationExpired: 'Invitación vencida',
};

/**
 * Desactivada pesa más que todo; un organizador que todavía no eligió su contraseña está invitado
 * hasta que vence su enlace (`invitationExpiresAt`, ISO).
 */
export const accountState = (
    account: { deactivatedAt?: string | null; invitationExpiresAt?: string | null },
    now: number,
): AccountState => {
    if (account.deactivatedAt) {
        return 'deactivated';
    }

    if (!account.invitationExpiresAt) {
        return 'active';
    }

    return Date.parse(account.invitationExpiresAt) > now ? 'invited' : 'invitationExpired';
};
