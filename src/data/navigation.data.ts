export interface NavItem {
    id: string;
    label: string;
    href: string;
    isExternal?: boolean;
}

// Navegación principal (Navbar)
export const MAIN_NAV: NavItem[] = [
    { id: "nav-trabajos", label: "[ PROYECTOS ]", href: "#proyectos" },
    { id: "nav-resultados", label: "[ SOBRE MI ]", href: "#sobre-mi" },
];

// Si tu Footer tiene links adicionales (ej: legales), los separas aquí:
export const FOOTER_NAV: NavItem[] = [
    ...MAIN_NAV,
    { id: "nav-github", label: "[ REPOSITORIO ]", href: "https://github.com/JeisiRosales/profile", isExternal: true },
];