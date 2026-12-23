/**
 * Spending caps for the services Runkay pays for: the WhatsApp codes (Meta charges for each one)
 * and the images the selfie search analyzes (Rekognition charges for each one). The API applies
 * them and warns the super administrator; the web shows the month's usage and the estimated cost.
 * The costs are an estimate at the rate each variable sets, not what the provider bills.
 */
import { readEnv } from './env.js';
import { fromCents, limaDay, limaMonthKey, toCents } from './metrics.js';
import { PERCENT } from './units.js';

/** A cost label shows whole cents: two decimals. */
const COST_DECIMALS = 2;

/** The super administrator is warned at 80 % of the selfie search cap. */
const FACE_IMAGE_WARNING_PERCENT = 80;

/** An integer greater than zero from the environment, or `fallback` when missing or invalid. */
export const positiveIntegerFromEnv = (
    env: Record<string, string | undefined>,
    key: string,
    fallback: number,
): number => {
    const text = readEnv(env, key)?.trim();

    if (!text || !/^\d{1,9}$/.test(text)) {
        return fallback;
    }

    const value = Number(text);

    return value > 0 ? value : fallback;
};

/**
 * An amount of zero or more, with up to four decimals, from the environment; `fallback` when
 * missing or invalid.
 */
export const unitCostFromEnv = (
    env: Record<string, string | undefined>,
    key: string,
    fallback: number,
): number => {
    const text = readEnv(env, key)?.trim().replace(',', '.');

    if (!text || !/^\d{1,6}(\.\d{1,4})?$/.test(text)) {
        return fallback;
    }

    return Number(text);
};

/**
 * Why the environment value does not work as a cap (to warn at startup in production); `null` when
 * it works or is missing.
 */
export const positiveIntegerProblem = (key: string, value: string | undefined): string | null => {
    const text = value?.trim();

    if (!text) {
        return null;
    }

    return /^\d{1,9}$/.test(text) && Number(text) > 0
        ? null
        : `${key}: debe ser un número entero mayor que cero.`;
};

/** Why the environment value does not work as a unit cost; `null` when it works or is missing. */
export const unitCostProblem = (key: string, value: string | undefined): string | null => {
    const text = value?.trim().replace(',', '.');

    if (!text) {
        return null;
    }

    return /^\d{1,6}(\.\d{1,4})?$/.test(text)
        ? null
        : `${key}: debe ser un monto de cero o más, con punto decimal (por ejemplo 0.10).`;
};

/** Estimated cost of `count` units, rounded to the cent. */
export const estimatedCost = (count: number, unitCost: number): number =>
    fromCents(toCents(count * unitCost));

/**
 * «S/ 12,30» or «US$ 4,25»: an estimated cost with two decimals and a comma, as written in Peru.
 */
export const costLabel = (amount: number, currency: 'PEN' | 'USD'): string =>
    `${currency === 'PEN' ? 'S/' : 'US$'} ${amount.toFixed(COST_DECIMALS).replace('.', ',')}`;

/** The Lima day the daily cap is counted by. */
export const usageDay = (at: Date | number | string): string => limaDay(at);

/** The Lima month the monthly cap and the metrics are counted by. */
export const usageMonth = (at: Date | number | string): string => limaMonthKey(at);

// ── WhatsApp codes ────────────────────────────────────────────────────────────────────────────

export const PHONE_CODE_DAILY_LIMIT_ENV = 'RUNKAY_PHONE_CODE_DAILY_LIMIT';
export const PHONE_CODE_COST_ENV = 'RUNKAY_PHONE_CODE_COST_PEN';

/** Codes per day, in total, for all of Runkay (owner's decision, 2026-12-17). */
export const DEFAULT_PHONE_CODE_DAILY_LIMIT = 300;

/** Meta's rate per authentication code in Peru since October 1, 2026, in soles (approximate). */
export const DEFAULT_PHONE_CODE_COST_PEN = 0.1;

export const phoneCodeDailyLimit = (env: Record<string, string | undefined>): number =>
    positiveIntegerFromEnv(env, PHONE_CODE_DAILY_LIMIT_ENV, DEFAULT_PHONE_CODE_DAILY_LIMIT);

export const phoneCodeCostPen = (env: Record<string, string | undefined>): number =>
    unitCostFromEnv(env, PHONE_CODE_COST_ENV, DEFAULT_PHONE_CODE_COST_PEN);

/** Can another code be sent today? `sentToday` counts the ones already sent. */
export const phoneCodeQuotaLeft = (sentToday: number, limit: number): boolean => sentToday < limit;

/** The alert to the super administrator when the cap is reached (once a day). */
export const phoneCodeLimitAlert = (
    limit: number,
    day: string,
): { title: string; body: string } => ({
    title: 'Se llegó al tope diario de códigos por WhatsApp',
    body: `Hoy (${day}) ya se enviaron ${limit} códigos, el tope de ${PHONE_CODE_DAILY_LIMIT_ENV}. Hasta mañana, quien quiera entrar con su celular verá que debe usar su correo o Google.`,
});

// ── Selfie search images ──────────────────────────────────────────────────────────────────────

export const FACE_IMAGE_MONTHLY_LIMIT_ENV = 'RUNKAY_FACE_MONTHLY_IMAGE_LIMIT';
export const FACE_IMAGE_COST_ENV = 'RUNKAY_FACE_COST_USD';

/**
 * Images per Lima calendar month, in total for all of Runkay: each analyzed photo and each searched
 * selfie is one image for Rekognition (owner's decision, 2026-12-17).
 */
export const DEFAULT_FACE_IMAGE_MONTHLY_LIMIT = 5000;

/** Rekognition's rate per image (first million images of the month), in dollars (approximate). */
export const DEFAULT_FACE_IMAGE_COST_USD = 0.001;

export const faceImageMonthlyLimit = (env: Record<string, string | undefined>): number =>
    positiveIntegerFromEnv(env, FACE_IMAGE_MONTHLY_LIMIT_ENV, DEFAULT_FACE_IMAGE_MONTHLY_LIMIT);

export const faceImageCostUsd = (env: Record<string, string | undefined>): number =>
    unitCostFromEnv(env, FACE_IMAGE_COST_ENV, DEFAULT_FACE_IMAGE_COST_USD);

/** Are there images left this month? `usedThisMonth` counts the ones already used. */
export const faceImagesLeft = (usedThisMonth: number, limit: number): number =>
    Math.max(limit - usedThisMonth, 0);

/** Alerts to the super administrator: at 80 % of the cap and on reaching it, each once a month. */
export const FACE_IMAGE_ALERT_PERCENTS = [FACE_IMAGE_WARNING_PERCENT, PERCENT] as const;
export type FaceImageAlertPercent = (typeof FACE_IMAGE_ALERT_PERCENTS)[number];

/** The alerts crossed when the month's usage goes from `before` to `after` images. */
export const faceImageAlertsCrossed = (
    before: number,
    after: number,
    limit: number,
): FaceImageAlertPercent[] =>
    FACE_IMAGE_ALERT_PERCENTS.filter(
        (percent) => before * PERCENT < limit * percent && after * PERCENT >= limit * percent,
    );

/** The alert for one threshold; `key` makes it unique within the month. */
export const faceImageLimitAlert = (
    percent: FaceImageAlertPercent,
    limit: number,
    month: string,
): { key: string; title: string; body: string } =>
    percent === PERCENT
        ? {
              key: `face-images-limit:${month}`,
              title: 'La búsqueda por selfie llegó a su tope del mes',
              body: `En ${month} ya se usaron las ${limit} imágenes del tope de ${FACE_IMAGE_MONTHLY_LIMIT_ENV} (fotos analizadas más búsquedas). Hasta el mes siguiente, la búsqueda por selfie no está disponible y las fotos nuevas esperan para analizarse; los álbumes y la búsqueda por dorsal siguen igual.`,
          }
        : {
              key: `face-images-80:${month}`,
              title: 'La búsqueda por selfie va en el 80 % de su tope del mes',
              body: `En ${month} ya se usaron ${Math.ceil((limit * percent) / PERCENT)} de las ${limit} imágenes del tope de ${FACE_IMAGE_MONTHLY_LIMIT_ENV} (fotos analizadas más búsquedas). Al llegar al tope, la búsqueda por selfie se pausa hasta el mes siguiente.`,
          };

// ── WhatsApp notices ──────────────────────────────────────────────────────────────────────────

export const WHATSAPP_NOTICE_DAILY_LIMIT_ENV = 'RUNKAY_WHATSAPP_NOTICE_DAILY_LIMIT';
export const WHATSAPP_NOTICE_COST_ENV = 'RUNKAY_WHATSAPP_NOTICE_COST_PEN';

/**
 * Notices per Lima day for all of Runkay, separate from the sign-in code cap (owner, 2026-12-17).
 */
export const DEFAULT_WHATSAPP_NOTICE_DAILY_LIMIT = 200;

/** Meta's approximate rate per utility message in Perú, in soles. */
export const DEFAULT_WHATSAPP_NOTICE_COST_PEN = 0.1;

export const whatsappNoticeDailyLimit = (env: Record<string, string | undefined>): number =>
    positiveIntegerFromEnv(
        env,
        WHATSAPP_NOTICE_DAILY_LIMIT_ENV,
        DEFAULT_WHATSAPP_NOTICE_DAILY_LIMIT,
    );

export const whatsappNoticeCostPen = (env: Record<string, string | undefined>): number =>
    unitCostFromEnv(env, WHATSAPP_NOTICE_COST_ENV, DEFAULT_WHATSAPP_NOTICE_COST_PEN);

/** The alert to the super administrator when the notice cap is reached (once a day). */
export const whatsappNoticeLimitAlert = (
    limit: number,
    day: string,
): { key: string; title: string; body: string } => ({
    key: `whatsapp-notice-daily-limit:${day}`,
    title: 'Se llegó al tope diario de avisos por WhatsApp',
    body: `Hoy (${day}) ya se enviaron ${limit} avisos por WhatsApp, el tope de ${WHATSAPP_NOTICE_DAILY_LIMIT_ENV}. Los avisos que faltan salen mañana; el correo y la campana siguen igual.`,
});
