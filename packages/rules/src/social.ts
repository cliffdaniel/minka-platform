/**
 * Providers for signing in with a social network. The API, the web (routes `/auth/{provider}`) and
 * its buttons use the same identifiers. Being on the list does not enable a provider: the API
 * reports which ones have credentials configured.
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

/** The provider's name as displayed («Continuar con Google»). */
export const socialProviderName = (provider: SocialProvider): string => names[provider];
