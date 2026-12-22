/**
 * Libro de ganancias de los fotógrafos (Bloque E4). Cada pedido pagado deja un movimiento de venta
 * con la venta bruta, la comisión de Runkay y el neto del fotógrafo, tal como se guardaron en el
 * pedido. El super administrador registra a mano las liquidaciones (lo que se le transfirió al
 * fotógrafo); no hay pagos automáticos. El saldo es la suma de los netos: ventas en positivo,
 * liquidaciones en negativo. Los movimientos no se editan ni se borran.
 */
import type { FormCheck } from './form-check';
import { fromCents, limaDay, sumSoles, toCents } from './metrics';

/** Amounts always show their two decimals: the céntimos. */
const SOLES_DECIMALS = 2;

/** Length of a day written as `AAAA-MM-DD`. */
const ISO_DAY_LENGTH = 10;

export type PhotoLedgerKind = 'sale' | 'payout';

export const photoLedgerKindLabels: Record<PhotoLedgerKind, string> = {
    sale: 'Venta',
    payout: 'Liquidación',
};

/** Un monto en soles siempre con sus céntimos («S/ 0.00», «-S/ 12.50»), para saldos y totales. */
export const solesAmount = (amount: number | string): string => {
    const cents = toCents(amount);

    return `${cents < 0 ? '-' : ''}S/ ${fromCents(Math.abs(cents)).toFixed(SOLES_DECIMALS)}`;
};

/** El saldo por liquidar: la suma de los netos de los movimientos. */
export const ledgerBalance = (entries: readonly { net: number | string }[]): number =>
    sumSoles(entries.map((entry) => entry.net));

/** Resta en céntimos, sin errores de redondeo. */
export const subtractSoles = (from: number | string, amount: number | string): number =>
    fromCents(toCents(from) - toCents(amount));

// ── Liquidaciones ──────────────────────────────────────────────────────────────────────────────

/** Shortest payout reference, in characters. */
export const PAYOUT_REFERENCE_MIN_LENGTH = 2;
export const PAYOUT_REFERENCE_MAX_LENGTH = 120;

/** Monto máximo de una liquidación: lo que cabe en la columna (`numeric(10,2)`). */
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
    /** Día de la transferencia, `AAAA-MM-DD` en hora de Perú. */
    paidOn: string;
    reference: string;
}

export type PayoutField = keyof PayoutInput;

/** El monto escrito («150», «150.5», «150,50») en soles, o `null` si no es un monto válido. */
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
 * Revisa una liquidación antes de guardarla: monto positivo y no mayor que el saldo, día de la
 * transferencia que no sea futuro (en hora de Perú) y la referencia. `balance` es el saldo actual.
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
 * Momento que se guarda para una liquidación: el mediodía en hora de Perú del día de la
 * transferencia, para que cuente en ese día y en ese mes.
 */
export const payoutOccurredAt = (paidOn: string): Date => new Date(`${paidOn}T12:00:00-05:00`);
