/** State of an account in the super administrator's list (web and mobile). */
export type AccountState = 'active' | 'deactivated' | 'invited' | 'invitationExpired';

export const accountStateLabels: Record<AccountState, string> = {
    active: 'Activa',
    deactivated: 'Desactivada',
    invited: 'Invitación pendiente',
    invitationExpired: 'Invitación vencida',
};

/**
 * Deactivated outweighs everything; an organizer who has not chosen a password yet is invited until
 * their link expires (`invitationExpiresAt`, ISO).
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
