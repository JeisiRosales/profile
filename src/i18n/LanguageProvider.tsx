"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from "react";
import {
    LOCALE_COOKIE_MAX_AGE,
    LOCALE_COOKIE_NAME,
    type Locale,
} from "./config";
import { DICTIONARIES, type Dictionary } from "./dictionaries";

export interface LanguageContextValue {
    locale: Locale;
    t: Dictionary;
    setLocale: (next: Locale) => void;
    toggleLocale: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
    initialLocale,
    children,
}: {
    initialLocale: Locale;
    children: React.ReactNode;
}) {
    const [locale, setLocaleState] = useState<Locale>(initialLocale);

    useEffect(() => {
        document.documentElement.lang = locale;
        document.title = DICTIONARIES[locale].meta.title;
    }, [locale]);

    const setLocale = useCallback((next: Locale) => {
        setLocaleState(next);
        try {
            const secure =
                window.location.protocol === "https:" ? "; Secure" : "";
            document.cookie = `${LOCALE_COOKIE_NAME}=${next}; Path=/; Max-Age=${LOCALE_COOKIE_MAX_AGE}; SameSite=Lax${secure}`;
        } catch {
            // Restricted browsing modes may block document.cookie writes.
        }
    }, []);

    const toggleLocale = useCallback(() => {
        setLocale(locale === "es" ? "en" : "es");
    }, [locale, setLocale]);

    const value = useMemo<LanguageContextValue>(
        () => ({
            locale,
            t: DICTIONARIES[locale],
            setLocale,
            toggleLocale,
        }),
        [locale, setLocale, toggleLocale]
    );

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage(): LanguageContextValue {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error("useLanguage must be used within a LanguageProvider");
    }
    return context;
}
