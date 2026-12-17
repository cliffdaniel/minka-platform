/**
 * Topes de gasto de los servicios que paga Minka: los códigos por WhatsApp (Meta cobra cada uno) y
 * las imágenes que analiza la búsqueda por selfie (Rekognition cobra cada una). La API los aplica y
 * avisa al super administrador; la web muestra lo usado en el mes y el costo estimado. Los costos
 * son una estimación con la tarifa que fija cada variable, no lo que factura el proveedor.
 */
import { limaDay, limaMonthKey } from './metrics';

/** Un entero mayor que cero del entorno, o `fallback` si falta o no es válido. */
export const positiveIntegerFromEnv = (env: Record<string, string | undefined>, key: string, fallback: number) => {
    const text = env[key]?.trim();
    if (!text || !/^\d{1,9}$/.test(text)) return fallback;
    const value = Number(text);
    return value > 0 ? value : fallback;
};

/** Un monto de cero o más, con hasta cuatro decimales, del entorno; `fallback` si falta o no es válido. */
export const unitCostFromEnv = (env: Record<string, string | undefined>, key: string, fallback: number) => {
    const text = env[key]?.trim().replace(',', '.');
    if (!text || !/^\d{1,6}(\.\d{1,4})?$/.test(text)) return fallback;
    return Number(text);
};

/** Por qué el valor del entorno no sirve como tope (para avisar al arrancar en producción); `null` si sirve o falta. */
export const positiveIntegerProblem = (key: string, value: string | undefined) => {
    const text = value?.trim();
    if (!text) return null;
    return /^\d{1,9}$/.test(text) && Number(text) > 0 ? null : `${key}: debe ser un número entero mayor que cero.`;
};

/** Por qué el valor del entorno no sirve como costo unitario; `null` si sirve o falta. */
export const unitCostProblem = (key: string, value: string | undefined) => {
    const text = value?.trim().replace(',', '.');
    if (!text) return null;
    return /^\d{1,6}(\.\d{1,4})?$/.test(text) ? null : `${key}: debe ser un monto de cero o más, con punto decimal (por ejemplo 0.10).`;
};

/** Costo estimado de `count` unidades, redondeado al céntimo. */
export const estimatedCost = (count: number, unitCost: number) => Math.round(count * unitCost * 100) / 100;

/** «S/ 12,30» o «US$ 4,25»: un costo estimado con dos decimales y coma, como se escribe en el Perú. */
export const costLabel = (amount: number, currency: 'PEN' | 'USD') =>
    `${currency === 'PEN' ? 'S/' : 'US$'} ${amount.toFixed(2).replace('.', ',')}`;

/** El día de Lima con el que se cuenta el tope diario. */
export const usageDay = (at: Date | number | string) => limaDay(at);

/** El mes de Lima con el que se cuenta el tope mensual y las métricas. */
export const usageMonth = (at: Date | number | string) => limaMonthKey(at);

// ── Códigos por WhatsApp ───────────────────────────────────────────────────────────────────────

export const PHONE_CODE_DAILY_LIMIT_ENV = 'MINKA_PHONE_CODE_DAILY_LIMIT';
export const PHONE_CODE_COST_ENV = 'MINKA_PHONE_CODE_COST_PEN';

/** Códigos por día, en total, para todo Minka (decisión del dueño del 2026-12-17). */
export const DEFAULT_PHONE_CODE_DAILY_LIMIT = 300;

/** Tarifa de Meta por código de autenticación en el Perú desde el 1 de octubre de 2026, en soles (aproximada). */
export const DEFAULT_PHONE_CODE_COST_PEN = 0.1;

export const phoneCodeDailyLimit = (env: Record<string, string | undefined>) =>
    positiveIntegerFromEnv(env, PHONE_CODE_DAILY_LIMIT_ENV, DEFAULT_PHONE_CODE_DAILY_LIMIT);

export const phoneCodeCostPen = (env: Record<string, string | undefined>) =>
    unitCostFromEnv(env, PHONE_CODE_COST_ENV, DEFAULT_PHONE_CODE_COST_PEN);

/** ¿Se puede enviar otro código hoy? `sentToday` cuenta los que ya salieron. */
export const phoneCodeQuotaLeft = (sentToday: number, limit: number) => sentToday < limit;

/** El aviso al super administrador cuando se llega al tope (una vez por día). */
export const phoneCodeLimitAlert = (limit: number, day: string) => ({
    title: 'Se llegó al tope diario de códigos por WhatsApp',
    body: `Hoy (${day}) ya se enviaron ${limit} códigos, el tope de ${PHONE_CODE_DAILY_LIMIT_ENV}. Hasta mañana, quien quiera entrar con su celular verá que debe usar su correo o Google.`,
});
