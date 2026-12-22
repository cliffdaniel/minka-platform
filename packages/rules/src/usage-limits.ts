/**
 * Topes de gasto de los servicios que paga Runkay: los códigos por WhatsApp (Meta cobra cada uno) y
 * las imágenes que analiza la búsqueda por selfie (Rekognition cobra cada una). La API los aplica y
 * avisa al super administrador; la web muestra lo usado en el mes y el costo estimado. Los costos
 * son una estimación con la tarifa que fija cada variable, no lo que factura el proveedor.
 */
import { readEnv } from './env';
import { fromCents, limaDay, limaMonthKey, toCents } from './metrics';
import { PERCENT } from './units';

/** A cost label shows whole cents: two decimals. */
const COST_DECIMALS = 2;

/** The super administrator is warned at 80 % of the selfie search cap. */
const FACE_IMAGE_WARNING_PERCENT = 80;

/** Un entero mayor que cero del entorno, o `fallback` si falta o no es válido. */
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

/** Un monto de cero o más, con hasta cuatro decimales, del entorno; `fallback` si falta o no es válido. */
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

/** Por qué el valor del entorno no sirve como tope (para avisar al arrancar en producción); `null` si sirve o falta. */
export const positiveIntegerProblem = (key: string, value: string | undefined): string | null => {
    const text = value?.trim();

    if (!text) {
        return null;
    }

    return /^\d{1,9}$/.test(text) && Number(text) > 0
        ? null
        : `${key}: debe ser un número entero mayor que cero.`;
};

/** Por qué el valor del entorno no sirve como costo unitario; `null` si sirve o falta. */
export const unitCostProblem = (key: string, value: string | undefined): string | null => {
    const text = value?.trim().replace(',', '.');

    if (!text) {
        return null;
    }

    return /^\d{1,6}(\.\d{1,4})?$/.test(text)
        ? null
        : `${key}: debe ser un monto de cero o más, con punto decimal (por ejemplo 0.10).`;
};

/** Costo estimado de `count` unidades, redondeado al céntimo. */
export const estimatedCost = (count: number, unitCost: number): number =>
    fromCents(toCents(count * unitCost));

/** «S/ 12,30» o «US$ 4,25»: un costo estimado con dos decimales y coma, como se escribe en el Perú. */
export const costLabel = (amount: number, currency: 'PEN' | 'USD'): string =>
    `${currency === 'PEN' ? 'S/' : 'US$'} ${amount.toFixed(COST_DECIMALS).replace('.', ',')}`;

/** El día de Lima con el que se cuenta el tope diario. */
export const usageDay = (at: Date | number | string): string => limaDay(at);

/** El mes de Lima con el que se cuenta el tope mensual y las métricas. */
export const usageMonth = (at: Date | number | string): string => limaMonthKey(at);

// ── Códigos por WhatsApp ───────────────────────────────────────────────────────────────────────

export const PHONE_CODE_DAILY_LIMIT_ENV = 'RUNKAY_PHONE_CODE_DAILY_LIMIT';
export const PHONE_CODE_COST_ENV = 'RUNKAY_PHONE_CODE_COST_PEN';

/** Códigos por día, en total, para todo Runkay (decisión del dueño del 2026-12-17). */
export const DEFAULT_PHONE_CODE_DAILY_LIMIT = 300;

/** Tarifa de Meta por código de autenticación en el Perú desde el 1 de octubre de 2026, en soles (aproximada). */
export const DEFAULT_PHONE_CODE_COST_PEN = 0.1;

export const phoneCodeDailyLimit = (env: Record<string, string | undefined>): number =>
    positiveIntegerFromEnv(env, PHONE_CODE_DAILY_LIMIT_ENV, DEFAULT_PHONE_CODE_DAILY_LIMIT);

export const phoneCodeCostPen = (env: Record<string, string | undefined>): number =>
    unitCostFromEnv(env, PHONE_CODE_COST_ENV, DEFAULT_PHONE_CODE_COST_PEN);

/** ¿Se puede enviar otro código hoy? `sentToday` cuenta los que ya salieron. */
export const phoneCodeQuotaLeft = (sentToday: number, limit: number): boolean => sentToday < limit;

/** El aviso al super administrador cuando se llega al tope (una vez por día). */
export const phoneCodeLimitAlert = (
    limit: number,
    day: string,
): { title: string; body: string } => ({
    title: 'Se llegó al tope diario de códigos por WhatsApp',
    body: `Hoy (${day}) ya se enviaron ${limit} códigos, el tope de ${PHONE_CODE_DAILY_LIMIT_ENV}. Hasta mañana, quien quiera entrar con su celular verá que debe usar su correo o Google.`,
});

// ── Imágenes de la búsqueda por selfie ────────────────────────────────────────────────────────

export const FACE_IMAGE_MONTHLY_LIMIT_ENV = 'RUNKAY_FACE_MONTHLY_IMAGE_LIMIT';
export const FACE_IMAGE_COST_ENV = 'RUNKAY_FACE_COST_USD';

/**
 * Imágenes por mes calendario de Lima, en total para todo Runkay: cada foto analizada y cada selfie
 * buscada es una imagen para Rekognition (decisión del dueño del 2026-12-17).
 */
export const DEFAULT_FACE_IMAGE_MONTHLY_LIMIT = 5000;

/** Tarifa de Rekognition por imagen (primer millón de imágenes del mes), en dólares (aproximada). */
export const DEFAULT_FACE_IMAGE_COST_USD = 0.001;

export const faceImageMonthlyLimit = (env: Record<string, string | undefined>): number =>
    positiveIntegerFromEnv(env, FACE_IMAGE_MONTHLY_LIMIT_ENV, DEFAULT_FACE_IMAGE_MONTHLY_LIMIT);

export const faceImageCostUsd = (env: Record<string, string | undefined>): number =>
    unitCostFromEnv(env, FACE_IMAGE_COST_ENV, DEFAULT_FACE_IMAGE_COST_USD);

/** ¿Quedan imágenes este mes? `usedThisMonth` cuenta las ya usadas. */
export const faceImagesLeft = (usedThisMonth: number, limit: number): number =>
    Math.max(limit - usedThisMonth, 0);

/** Avisos al super administrador: al 80 % del tope y al llegar a él, una vez por mes cada uno. */
export const FACE_IMAGE_ALERT_PERCENTS = [FACE_IMAGE_WARNING_PERCENT, PERCENT] as const;
export type FaceImageAlertPercent = (typeof FACE_IMAGE_ALERT_PERCENTS)[number];

/** Los avisos que se cruzan cuando el uso del mes pasa de `before` a `after` imágenes. */
export const faceImageAlertsCrossed = (
    before: number,
    after: number,
    limit: number,
): FaceImageAlertPercent[] =>
    FACE_IMAGE_ALERT_PERCENTS.filter(
        (percent) => before * PERCENT < limit * percent && after * PERCENT >= limit * percent,
    );

/** El aviso de un umbral; `key` lo hace único en el mes. */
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

/** Notices per Lima day for all of Runkay, separate from the sign-in code cap (owner, 2026-12-17). */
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
