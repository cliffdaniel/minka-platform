/**
 * What `audit-live.mjs` reads in the browser once a page settled. Each function runs inside the
 * page (`page.evaluate`), so it uses nothing from this module.
 */

/** Title, description, robots, canonical and the share image. */
export const readMetadata = () => {
    const meta = (selector) => document.querySelector(selector)?.getAttribute('content') ?? null;

    return {
        title: document.title,
        description: meta('meta[name="description"]'),
        robots: meta('meta[name="robots"]'),
        canonical: document.querySelector('link[rel="canonical"]')?.href ?? null,
        ogUrl: meta('meta[property="og:url"]'),
        ogImage: meta('meta[property="og:image"]'),
        twitterImage: meta('meta[name="twitter:image"]'),
        h1: [...document.querySelectorAll('h1')].map((h) => h.innerText.trim()).slice(0, 2),
        localhostInHtml: /localhost|127\.0\.0\.1/.test(document.documentElement.outerHTML),
    };
};

/** Horizontal overflow, and up to six elements past the right edge that nothing clips. */
export const readOverflow = () => {
    const viewport = window.innerWidth;

    const clipped = (element) => {
        for (let node = element.parentElement; node; node = node.parentElement) {
            if (/hidden|auto|scroll|clip/.test(getComputedStyle(node).overflowX)) {
                return node !== document.documentElement && node !== document.body;
            }
        }

        return false;
    };

    const describe = (element) => {
        const classes = [...element.classList].slice(0, 2).join('.');
        const right = Math.round(element.getBoundingClientRect().right);

        return `${element.tagName.toLowerCase()}${classes ? `.${classes}` : ''} (right ${right})`;
    };

    const wide = [...document.querySelectorAll('body *')].filter((element) => {
        const box = element.getBoundingClientRect();

        return box.width > 0 && box.right > viewport + 1 && !clipped(element);
    });

    return {
        viewport,
        scrollWidth: document.documentElement.scrollWidth,
        overflow: document.documentElement.scrollWidth > viewport + 1,
        wide: wide.slice(0, 6).map((element) => describe(element)),
    };
};

/** Broken and pending images, and the largest image near the top (the hero or the cover). */
export const readImages = () => {
    const images = [...document.images].map((image) => {
        const box = image.getBoundingClientRect();

        return {
            src: image.currentSrc || image.src,
            alt: image.alt,
            complete: image.complete,
            naturalWidth: image.naturalWidth,
            width: Math.round(box.width),
            height: Math.round(box.height),
            top: Math.round(box.top + window.scrollY),
        };
    });

    const area = (image) => image.width * image.height;

    const hero = images
        .filter((image) => image.top < 900 && area(image) > 40_000)
        .sort((a, b) => area(b) - area(a))[0];

    return {
        imageCount: images.length,
        brokenImages: images.filter((image) => image.complete && image.naturalWidth === 0),
        pendingImages: images.filter((image) => !image.complete).map((image) => image.src),
        heroImage: hero ?? null,
        referentialPhotos: (document.body.innerText.match(/Foto referencial/g) ?? []).length,
    };
};

/** The maker's credit in the footer: its text and where its link goes. */
export const readMakerCredit = () => {
    const credit = document.querySelector('.rk-maker-credit');

    if (!credit) {
        return { makerCredit: null };
    }

    const link = credit.querySelector('a');

    return {
        makerCredit: {
            text: credit.textContent.replaceAll(/\s+/g, ' ').trim(),
            href: link?.getAttribute('href') ?? null,
            target: link?.getAttribute('target') ?? null,
            rel: link?.getAttribute('rel') ?? null,
        },
    };
};

/** The beta banner and the sign-in options. */
export const readChrome = () => {
    const banner = document.querySelector('.rk-beta-banner');
    const squash = (text) => text.replaceAll(/\s+/g, ' ').trim();

    return {
        bannerVisible: Boolean(banner && banner.getBoundingClientRect().height > 0),
        bannerText: banner ? squash(banner.textContent) : null,
        socialButtons: [...document.querySelectorAll('a, button')]
            .map((element) => squash(element.textContent))
            .filter((label) => label.startsWith('Continuar con ')),
        hasEmailForm: Boolean(
            document.querySelector('input[type="email"], input[type="password"]'),
        ),
    };
};

/** Scrolls to the end in steps so lazy images load, then back to the top. */
export const scrollThrough = async () => {
    const step = window.innerHeight * 0.8;

    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        window.scrollTo(0, y);

        await new Promise((resolve) => {
            setTimeout(resolve, 120);
        });
    }

    window.scrollTo(0, 0);
};
