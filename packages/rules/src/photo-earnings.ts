/**
 * Photographers' earnings ledger (Block E4). Each paid order leaves a sale entry with the gross
 * sale, Runkay's commission and the photographer's net, as they were stored on the order. The super
 * administrator records payouts by hand (what was transferred to the photographer); there are no
 * automatic payments. The balance is the sum of the nets: sales are positive, payouts negative.
 * Entries are never edited or deleted.
 */
import type { FormCheck } from './form-check.js';
import { fromCents, limaDay, sumSoles, toCents } from './metrics.js';

/** Amounts always show their two decimals: the céntimos. */
const SOLES_DECIMALS = 2;

/** Length of a day written as `YYYY-MM-DD`. */
const ISO_DAY_LENGTH = 10;

export type PhotoLedgerKind = 'sale' | 'payout';

export const photoLedgerKindLabels: Record<PhotoLedgerKind, string> = {
    sale: 'Venta',
    payout: 'Liquidación',
};

/** An amount in soles, always with céntimos («S/ 0.00», «-S/ 12.50»), for balances and totals. */
export const solesAmount = (amount: number | string): string => {
    const cents = toCents(amount);

    return `${cents < 0 ? '-' : ''}S/ ${fromCents(Math.abs(cents)).toFixed(SOLES_DECIMALS)}`;
};

/** The balance still to be paid out: the sum of the entries' nets. */
export const ledgerBalance = (entries: readonly { net: number | string }[]): number =>
    sumSoles(entries.map((entry) => entry.net));

/** Subtracts in céntimos, without rounding errors. */
export const subtractSoles = (from: number | string, amount: number | string): number =>
    fromCents(toCents(from) - toCents(amount));

// ── Payouts ────────────────────────────────────────────────────────────────────────────────────

/** Shortest payout reference, in characters. */
export const PAYOUT_REFERENCE_MIN_LENGTH = 2;
export const PAYOUT_REFERENCE_MAX_LENGTH = 120;

/** Maximum payout amount: what fits in the column (`numeric(10,2)`). */
export const PAYOUT_MAX_AMOUNT = 9_999_999.99;

export const payoutMessages = {
    amount: 'Escribe un monto mayor que cero, con hasta dos decimales (por ejemplo 150.50).',
    overBalance: (balance: number): string =>
        `El monto no puede pasar del saldo por liquidar (${solesAmount(balance)}).`,
    noBalance: 'Este fotógrafo no tiene saldo por liquidar.',
    paidOn: 'Elige el día en que se hizo la transferencia: no puede ser una fecha futura.',
    reference: `Escribe la referencia de la transferencia (de 2 a ${PAYOUT_REFERENCE_MAX_LENGTH} caracteres).`,
    photographer: 'Elige un fotógrafo.',
    recorded: 'Liquidación registrada. El saldo del fotógrafo ya bajó.',
};

export interface PayoutInput {
    amount: string | number;
    /** Day of the transfer, `YYYY-MM-DD` in Peru time. */
    paidOn: string;
    reference: string;
}

export type PayoutField = keyof PayoutInput;

/** The typed amount («150», «150.5», «150,50») in soles, or `null` if it is not a valid amount. */
export const parseSolesAmount = (value: string | number): number | null => {
    const text = String(value).trim().replace(',', '.');

    if (!/^\d{1,7}(\.\d{1,2})?$/.test(text)) {
        return null;
    }

    const amount = fromCents(toCents(text));

    return amount > 0 && amount <= PAYOUT_MAX_AMOUNT ? amount : null;
};

const isDay = (value: string) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return false;
    }

    const date = new Date(`${value}T12:00:00Z`);

    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, ISO_DAY_LENGTH) === value;
};

/**
 * Checks a payout before saving it: a positive amount no greater than the balance, a transfer day
 * that is not in the future (in Peru time) and the reference. `balance` is the current balance.
 */
export const checkPayout = (
    input: PayoutInput,
    context: { balance: number; now: Date | number },
): FormCheck<PayoutInput, { amount: number; paidOn: string; reference: string }> => {
    const errors: Partial<Record<PayoutField, string>> = {};
    const amount = parseSolesAmount(input.amount);
    const paidOn = input.paidOn.trim();
    const reference = input.reference.trim().replaceAll(/\s+/g, ' ');

    if (amount === null) {
        errors.amount = payoutMessages.amount;
    } else if (toCents(context.balance) <= 0) {
        errors.amount = payoutMessages.noBalance;
    } else if (toCents(amount) > toCents(context.balance)) {
        errors.amount = payoutMessages.overBalance(context.balance);
    }

    if (!isDay(paidOn) || paidOn > limaDay(context.now)) {
        errors.paidOn = payoutMessages.paidOn;
    }

    if (
        reference.length < PAYOUT_REFERENCE_MIN_LENGTH ||
        reference.length > PAYOUT_REFERENCE_MAX_LENGTH
    ) {
        errors.reference = payoutMessages.reference;
    }

    return { errors, values: { amount: amount ?? 0, paidOn, reference } };
};

/**
 * The moment stored for a payout: noon in Peru time on the day of the transfer, so it counts in
 * that day and that month.
 */
export const payoutOccurredAt = (paidOn: string): Date => new Date(`${paidOn}T12:00:00-05:00`);
