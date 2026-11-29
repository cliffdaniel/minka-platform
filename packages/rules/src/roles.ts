/**
 * Compatibilidad temporal del renombre del rol `runner` a `athlete` (docs/PLAN_ROL_DEPORTISTA.md).
 * Web y mobile pasan cada respuesta de la API por aquí, para entender a un backend que todavía
 * responde `runner`. Se quita en la etapa de limpieza, cuando ningún backend devuelva el valor viejo.
 */
export const legacyRunnerRole = 'runner';

/** Copia del valor con cada `role: 'runner'` cambiado por `role: 'athlete'`, a cualquier profundidad. */
export const withCurrentRoles = <T>(value: T): T => {
    if (Array.isArray(value)) return value.map(withCurrentRoles) as T;
    if (!value || typeof value !== 'object') return value;
    return Object.fromEntries(
        Object.entries(value).map(([key, entry]) => [key, key === 'role' && entry === legacyRunnerRole ? 'athlete' : withCurrentRoles(entry)]),
    ) as T;
};
