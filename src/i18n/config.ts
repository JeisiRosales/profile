export const SUPPORTED_LOCALES = ["es", "en"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "es";
export const LOCALE_COOKIE_NAME = "jr_locale";
export const LOCALE_COOKIE_MAX_AGE = 31_536_000; // 365 days

export function isLocale(value: unknown): value is Locale {
    return value === "es" || value === "en";
}

export function resolveLocale(input: {
    cookieValue?: string | null;
    acceptLanguage?: string | null;
}): Locale {
    if (isLocale(input.cookieValue)) {
        return input.cookieValue;
    }

    if (typeof input.acceptLanguage === "string" && input.acceptLanguage.length > 0) {
        const bounded = input.acceptLanguage.slice(0, 256);
        const segments = bounded.split(",");

        let bestTag = "";
        let bestQ = -1;

        for (let index = 0; index < segments.length; index++) {
            const parts = segments[index].split(";");
            const tag = parts[0]?.trim().toLowerCase() ?? "";

            if (!tag || tag === "*") {
                continue;
            }

            let q = 1;
            let isValidQ = true;

            for (let p = 1; p < parts.length; p++) {
                const param = parts[p].trim();
                if (param.toLowerCase().startsWith("q=")) {
                    const rawQ = param.slice(2).trim();
                    const parsedQ = rawQ.length > 0 ? Number(rawQ) : NaN;
                    if (!Number.isFinite(parsedQ) || parsedQ <= 0 || parsedQ > 1) {
                        isValidQ = false;
                        break;
                    }
                    q = parsedQ;
                }
            }

            if (!isValidQ) {
                continue;
            }

            if (q > bestQ) {
                bestQ = q;
                bestTag = tag;
            }
        }

        if (bestTag === "en" || bestTag.startsWith("en-")) {
            return "en";
        }
    }

    return DEFAULT_LOCALE;
}
