/**
 * Proveedores para entrar con una red social. La API, la web (rutas `/auth/{proveedor}`) y sus
 * botones usan los mismos identificadores. Que un proveedor esté en la lista no lo habilita: la API
 * informa cuáles tienen credenciales configuradas.
 */
export const socialProviders = ['google', 'facebook', 'apple', 'strava', 'garmin'] as const;

export type SocialProvider = (typeof socialProviders)[number];

export const isSocialProvider = (value: unknown): value is SocialProvider =>
    typeof value === 'string' && (socialProviders as readonly string[]).includes(value);

const names: Record<SocialProvider, string> = {
    google: 'Google',
    facebook: 'Facebook',
    apple: 'Apple',
    strava: 'Strava',
    garmin: 'Garmin Connect',
};

/** Nombre del proveedor tal como se muestra («Continuar con Google»). */
export const socialProviderName = (provider: SocialProvider): string => names[provider];
