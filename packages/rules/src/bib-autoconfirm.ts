/**
 * Automatic confirmation of bib suggestions (beta-launch, block D). The bib reader leaves suggestions
 * with a confidence from 0 to 1; only those at or above the threshold can be confirmed in bulk, the
 * rest wait for the photographer's review. Thousands of photos cannot be confirmed one by one.
 */
import { readEnv } from './env.js';

export const BIB_AUTOCONFIRM_CONFIDENCE_ENV = 'RUNKAY_BIB_AUTOCONFIRM_CONFIDENCE';

export const DEFAULT_BIB_AUTOCONFIRM_CONFIDENCE = 0.95;

const readThreshold = (value: string | undefined) => {
    const text = value?.trim();

    if (!text) {
        return;
    }

    const number = Number(text);

    return /^(0(\.\d+)?|1(\.0+)?)$/.test(text) && number > 0 ? number : null;
};

/** The threshold from the environment, or the default when it is missing or not valid. */
export const bibAutoconfirmConfidence = (env: Record<string, string | undefined>): number =>
    readThreshold(readEnv(env, BIB_AUTOCONFIRM_CONFIDENCE_ENV)) ??
    DEFAULT_BIB_AUTOCONFIRM_CONFIDENCE;

/** A message when the configured threshold is not a number above 0 and up to 1; `null` when fine. */
export const bibAutoconfirmProblem = (env: Record<string, string | undefined>): string | null =>
    readThreshold(readEnv(env, BIB_AUTOCONFIRM_CONFIDENCE_ENV)) === null
        ? `${BIB_AUTOCONFIRM_CONFIDENCE_ENV} must be a number above 0 and up to 1, such as 0.95.`
        : null;

/** Can this suggestion be confirmed without review? A suggestion without a confidence never is. */
export const isHighConfidenceBib = (
    confidence: number | null | undefined,
    threshold: number,
): boolean =>
    typeof confidence === 'number' && Number.isFinite(confidence) && confidence >= threshold;

/** User-facing copy of the bulk action (Spanish). */
export const bibAutoconfirmMessages = {
    action: 'Confirmar sugerencias con confianza alta',
    help: 'Confirma de una vez los dorsales que la lectura automática sugirió con confianza alta. Los demás siguen como sugeridos para que los revises.',
    done: (bibs: number, photos: number): string =>
        bibs
            ? `Confirmamos ${bibs} ${bibs === 1 ? 'dorsal' : 'dorsales'} en ${photos} ${photos === 1 ? 'foto' : 'fotos'}. Ya aparecen en la búsqueda.`
            : 'No hay sugerencias con confianza alta por confirmar.',
};
