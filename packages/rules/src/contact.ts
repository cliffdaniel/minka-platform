/**
 * Reglas de los datos de contacto del organizador: RUC, WhatsApp y redes sociales.
 * Es la única fuente: las usan la API (validación y normalización) y los formularios de web y
 * mobile (para marcar el campo antes de enviar). Las funciones `normalize*` devuelven el valor
 * canónico o `null` si no es válido.
 */

/** SUNAT's weight of each of the first 10 digits, one digit per position. */
const rucWeights = Array.from('5432765432', Number);
const rucPrefixes = ['10', '15', '16', '17', '20'];
const RUC_PREFIX_LENGTH = 2;
/** SUNAT's check digit is modulo 11. */
const RUC_CHECK_MODULUS = 11;
/** The check digit keeps the last digit of the result: 10 is 0 and 11 is 1. */
const DECIMAL_BASE = 10;

/** RUC de SUNAT: exactamente 11 dígitos, prefijo válido y dígito verificador (módulo 11). */
export const isValidRuc = (value: string): boolean => {
    if (!/^\d{11}$/.test(value) || !rucPrefixes.includes(value.slice(0, RUC_PREFIX_LENGTH))) {
        return false;
    }

    const sum = rucWeights.reduce(
        (total, weight, index) => total + weight * Number(value[index]),
        0,
    );

    return (RUC_CHECK_MODULUS - (sum % RUC_CHECK_MODULUS)) % DECIMAL_BASE === Number(value[10]);
};

/** Acepta espacios, puntos y guiones. */
export const normalizeRuc = (value: string): string | null => {
    const digits = value.replaceAll(/[\s.-]/g, '');

    return isValidRuc(digits) ? digits : null;
};

/** Celular peruano (9 dígitos que empiezan con 9), con o sin +51. Se guarda como `+519XXXXXXXX`. */
export const normalizeWhatsapp = (value: string): string | null => {
    const digits = value.replaceAll(/[\s().-]/g, '').replace(/^\+?51(?=9\d{8}$)/, '');

    return /^9\d{8}$/.test(digits) ? `+51${digits}` : null;
};

/** Enlace para abrir un chat de WhatsApp con un número guardado como `+519XXXXXXXX`. */
export const whatsappLink = (whatsapp: string): string =>
    `https://wa.me/${whatsapp.replaceAll(/\D/g, '')}`;

/** `+51987654321` → `987 654 321`. */
export const formatWhatsapp = (whatsapp: string): string =>
    whatsapp
        .replaceAll(/\D/g, '')
        .replace(/^51(?=9\d{8}$)/, '')
        .replace(/^(\d{3})(\d{3})(\d{3})$/, '$1 $2 $3');

export type SocialNetwork = 'instagram' | 'facebook' | 'tiktok' | 'strava';

interface NetworkRule {
    label: string;
    hosts: string[];
    host: string;
    /** Ruta aceptada, sin el dominio (con la consulta si la red la necesita). */
    path: RegExp;
    /** Cómo convertir lo escrito sin dominio (`@club`, `club`, `clubs/club`) en ruta. */
    fromHandle: (handle: string) => string;
}

const networks: Record<SocialNetwork, NetworkRule> = {
    instagram: {
        label: 'Instagram',
        hosts: ['instagram.com'],
        host: 'www.instagram.com',
        path: /^[A-Za-z0-9._]{1,30}$/,
        fromHandle: (handle) => handle,
    },
    facebook: {
        label: 'Facebook',
        hosts: ['facebook.com', 'fb.com'],
        host: 'www.facebook.com',
        path: /^([A-Za-z0-9.]{5,50}|profile\.php\?id=\d{5,20})$/,
        fromHandle: (handle) => handle,
    },
    tiktok: {
        label: 'TikTok',
        hosts: ['tiktok.com'],
        host: 'www.tiktok.com',
        path: /^@[A-Za-z0-9._]{2,24}$/,
        fromHandle: (handle) => `@${handle}`,
    },
    strava: {
        label: 'Strava',
        hosts: ['strava.com'],
        host: 'www.strava.com',
        path: /^(clubs\/[A-Za-z0-9_-]{2,60}|athletes\/\d{1,12})$/,
        fromHandle: (handle) => (/^(clubs|athletes)\//.test(handle) ? handle : `clubs/${handle}`),
    },
};

export const socialNetworks = Object.keys(networks) as SocialNetwork[];
export const socialLabel = (network: SocialNetwork): string => networks[network].label;

const allHosts = Object.values(networks).flatMap(({ hosts }) => hosts);
const withoutPrefix = (host: string) => host.toLowerCase().replace(/^(www|m)\./, '');

/** Lo escrito es un enlace si trae protocolo, una barra o empieza con el dominio de una red. */
const looksLikeLink = (input: string) =>
    /^https?:\/\//i.test(input) ||
    input.includes('/') ||
    allHosts.includes(withoutPrefix(input.split(/[?#]/)[0]));

/** `decodeURIComponent` sin excepciones: un escape mal formado da `null`. */
const decode = (text: string) => {
    try {
        return decodeURIComponent(text);
    } catch {
        return null;
    }
};

/** A Strava path written without the domain (`clubs/club`, `athletes/123`) is not a link. */
const isLinkInput = (network: SocialNetwork, input: string): boolean =>
    looksLikeLink(input) && !(network === 'strava' && /^(clubs|athletes)\//.test(input));

/** The account path of a link to the network, or `null` if it is from another site or malformed. */
const pathFromLink = (network: SocialNetwork, input: string): string | null => {
    const match = /^(?:https?:\/\/)?([^/?#\s]+)([^?#]*)(?:\?([^#]*))?/i.exec(input);

    if (!match) {
        return null;
    }

    // The query is an optional group: `undefined` when the link has none.
    const [, host, rawPath, query = ''] = match;

    if (!networks[network].hosts.includes(withoutPrefix(host))) {
        return null;
    }

    const decoded = decode(rawPath);

    if (decoded === null) {
        return null;
    }

    const path = decoded.replaceAll(/^\/+|\/+$/g, '');

    // Facebook identifica algunos perfiles solo por `profile.php?id=`.
    if (network === 'facebook' && path === 'profile.php') {
        return `profile.php?id=${/(?:^|&)id=(\d+)/.exec(query)?.[1] ?? ''}`;
    }

    return path;
};

/**
 * Acepta `@usuario`, `usuario` o el enlace de esa red (con o sin `https://`, `www.` o `m.`).
 * Devuelve el enlace canónico, o `null` si es de otro sitio, no identifica una cuenta o no es
 * válido. No usa `URL` para funcionar igual en Node, navegadores y React Native.
 */
export const normalizeSocial = (network: SocialNetwork, value: string): string | null => {
    const rule = networks[network];
    const input = value.trim();

    const path = isLinkInput(network, input)
        ? pathFromLink(network, input)
        : rule.fromHandle(input.replace(/^@/, ''));

    return path !== null && rule.path.test(path) ? `https://${rule.host}/${path}` : null;
};

export type ContactField = 'ruc' | 'whatsapp' | SocialNetwork;

export const contactFields: readonly ContactField[] = ['ruc', 'whatsapp', ...socialNetworks];

/** Mensajes de error por campo. Los mismos en la API y en los formularios. */
export const contactErrorMessages: Record<ContactField, string> = {
    ruc: 'El RUC no es válido: revisa los 11 dígitos.',
    whatsapp: 'Ingresa un celular peruano de 9 dígitos, por ejemplo 987 654 321.',
    instagram: 'Ingresa tu usuario o un enlace de Instagram.',
    facebook: 'Ingresa tu usuario o un enlace de Facebook.',
    tiktok: 'Ingresa tu usuario o un enlace de TikTok.',
    strava: 'Ingresa tu usuario o un enlace de Strava.',
};

/** Valor canónico del campo, o `null` si no es válido. */
export const normalizeContactField = (field: ContactField, value: string): string | null => {
    if (field === 'ruc') {
        return normalizeRuc(value);
    }

    if (field === 'whatsapp') {
        return normalizeWhatsapp(value);
    }

    return normalizeSocial(field, value);
};

/** Mensaje de error del campo, o cadena vacía si está bien o vacío (todos son opcionales). */
export const contactFieldError = (field: ContactField, value: string): string =>
    !value.trim() || normalizeContactField(field, value) !== null
        ? ''
        : contactErrorMessages[field];
