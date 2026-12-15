import type { Locale } from "@/i18n/config";

export interface NavItem {
    id: string;
    label: string;
    href: string;
    isExternal?: boolean;
}

const NAV_COPY: Record<Locale, { projects: string; about: string; repository: string }> = {
    es: {
        projects: "[ PROYECTOS ]",
        about: "[ SOBRE MÍ ]",
        repository: "[ REPOSITORIO ]",
    },
    en: {
        projects: "[ PROJECTS ]",
        about: "[ ABOUT ME ]",
        repository: "[ REPOSITORY ]",
    },
};

export function getMainNav(locale: Locale): NavItem[] {
    const copy = NAV_COPY[locale];
    return [
        { id: "nav-trabajos", label: copy.projects, href: "#proyectos" },
        { id: "nav-resultados", label: copy.about, href: "#sobre-mi" },
    ];
}

export function getFooterNav(locale: Locale): NavItem[] {
    return [
        ...getMainNav(locale),
        {
            id: "nav-github",
            label: NAV_COPY[locale].repository,
            href: "https://github.com/JeisiRosales/profile",
            isExternal: true,
        },
    ];
}

// Default Spanish exports keep non-migrated components compiling until frontend switches to selectors.
export const MAIN_NAV: NavItem[] = getMainNav("es");
export const FOOTER_NAV: NavItem[] = getFooterNav("es");