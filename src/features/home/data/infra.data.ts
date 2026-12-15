import type { TechKey } from "@/data/tech.data";
import type { Locale } from "@/i18n/config";

export interface InfraCategory {
    id: string;
    title: string;
    description: string;
    techKeys: TechKey[];
}

interface InfraRecord {
    id: string;
    techKeys: TechKey[];
    copy: Record<Locale, { title: string; description: string }>;
}

const INFRA_RECORDS: InfraRecord[] = [
    {
        id: "frontend",
        techKeys: ["nextjs", "react", "tailwind", "framer", "zustand", "iconify"],
        copy: {
            es: {
                title: "Frontend",
                description:
                    "Interfaces rápidas, claras y adaptadas a cualquier pantalla para que tus usuarios encuentren todo sin esfuerzo.",
            },
            en: {
                title: "Frontend",
                description:
                    "Fast, clear interfaces tailored to every screen so your users find what they need effortlessly.",
            },
        },
    },
    {
        id: "datos",
        techKeys: ["nodejs", "nestjs", "supabase", "postgres", "prisma", "sanity", "auth", "rls"],
        copy: {
            es: {
                title: "Datos y lógica",
                description:
                    "Bases de datos seguras y reglas de negocio ordenadas para que tu información esté siempre protegida y disponible.",
            },
            en: {
                title: "Data & Logic",
                description:
                    "Secure databases and well-structured business rules so your data stays protected and always available.",
            },
        },
    },
    {
        id: "infra",
        techKeys: ["vercel", "cloudflare", "render", "docker", "cicd", "githubActions"],
        copy: {
            es: {
                title: "Infraestructura",
                description:
                    "Servidores globales con protección automática para que tu proyecto esté en línea todo el tiempo y cargue rápido.",
            },
            en: {
                title: "Infrastructure",
                description:
                    "Global servers with automated protection so your project stays online around the clock and loads fast.",
            },
        },
    },
    {
        id: "workflows",
        techKeys: [
            "typescript",
            "cleanarchitecture",
            "seo",
            "lighthouse",
            "git",
            "github",
            "openapi",
            "Postman",
            "figma",
            "gemini",
            "antigravity",
        ],
        copy: {
            es: {
                title: "Calidad y flujo",
                description:
                    "Pruebas, orden en el código y entregas continuas para que cada mejora salga rápido y sin romper nada.",
            },
            en: {
                title: "Quality & Workflow",
                description:
                    "Testing, clean code discipline, and continuous delivery so every improvement ships fast without breaking a thing.",
            },
        },
    },
];

export function getInfraData(locale: Locale): InfraCategory[] {
    return INFRA_RECORDS.map(({ id, techKeys, copy }) => ({
        id,
        techKeys,
        ...copy[locale],
    }));
}

export const INFRA_DATA: InfraCategory[] = getInfraData("es");
