import type { StaticImageData } from "next/image";
import type { TechKey } from "@/data/tech.data";
import kairosImg1 from "@public/assets/projects/kairos/{0A3152B3-C66A-46A7-BDF5-00186C74F949}.png";
import kairosImg2 from "@public/assets/projects/kairos/{278A761B-D1E3-4A03-ABE5-E81C6423FA55}.png";
import kairosImg3 from "@public/assets/projects/kairos/{3308926E-2B43-4871-81D9-DA5243893634}.png";
import kairosImg4 from "@public/assets/projects/kairos/{49E58F25-7095-4896-B3DF-A39B20C1B149}.png";
import kairosImg5 from "@public/assets/projects/kairos/{AA410FE7-4092-40E6-AF4D-24C55172F0CE}.png";
import kairosImg6 from "@public/assets/projects/kairos/{CAFCECFE-89CC-4E54-9751-1AB7D1DCD0C1}.png";
import quintaEsenciaImg1 from "@public/assets/projects/quinta-esencia/{BAAC29AA-0CAE-479D-8D9A-8D357A3CA28F}.png";
import quintaEsenciaImg2 from "@public/assets/projects/quinta-esencia/{14F93EF5-DEF3-4885-A30B-D3202B6FDC36}.png";
import quintaEsenciaImg3 from "@public/assets/projects/quinta-esencia/{B07A02C5-0B35-4382-83AA-D9EBF21A4FEB}.png";
import quintaEsenciaImg4 from "@public/assets/projects/quinta-esencia/{BE49FB0D-6C00-468B-87CA-1533E720DAB8}.png";
import quintaEsenciaImg5 from "@public/assets/projects/quinta-esencia/{CA605838-D60F-4CCA-B4B4-E7E230E1039F}.png";

export type ProjectCategory = "Tiendas Oline" | "Custom" | "Web";

export interface ProjectStory {
    challenge: string;
    satisfaction: string;
    lessonsLearned: string;
}

export interface Project {
    id: string;
    slug: string;
    title: string;
    category: ProjectCategory;
    description: string;
    mainStack: TechKey[];
    fullStack: TechKey[];
    highlights: string[];
    imagePath?: string;
    images?: StaticImageData[];
    deploymentDate: string;
    liveUrl: string;
    githubUrl?: string;
    gallery?: string[];
    story?: ProjectStory;
    clientId?: string;
}

export const PROJECTS: Project[] = [
    {
        id: "kairos-center",
        slug: "kairos-center-saas",
        title: "Kairos Center",
        category: "Custom",
        description: "Plataforma multi-tenant diseñada para la gestión centralizada de centros deportivos. Permite el control detallado de membresías, recepción, alertas de vencimiento, distribución de planes y análisis financiero, respaldado por logs de actividad y un sistema robusto de importación masiva de datos.",
        mainStack: ["react", "supabase", "nestjs"],
        fullStack: ["react", "typescript", "tailwind", "supabase", "auth", "rls", "cleanarchitecture", "zustand", "prisma", "render", "cicd", "githubActions", "docker", "figma", "gemini", "lighthouse", "seo", "antigravity"],
        highlights: ["Arquitectura Multi-Tenant", "Motor de Importación de Datos", "Control de Membresías", "Reportes Financieros"],
        images: [
            kairosImg2,
            kairosImg1,
            kairosImg3,
            kairosImg4,
            kairosImg5,
            kairosImg6,
        ],
        deploymentDate: "2026-08-11",
        liveUrl: "https://kairos-ejig.onrender.com/",
        story: {
            challenge: "Diseñar toda la lógica del backend para gestionar los estados de las membresías, las alertas de vencimiento y desarrollar el motor de importación de datos masivos sin impactar el rendimiento.",
            satisfaction: "Lograr desplegar la plataforma a producción y conseguir mi primer cliente oficial respaldado por el software.",
            lessonsLearned: "Comprendí mediante la práctica que aplicar Clean Architecture es estrictamente necesario en proyectos de esta magnitud para asegurar que el código pueda escalar eficientemente."
        }
    },
    {
        id: "quinta-esencia",
        slug: "quinta-esencia-botica",
        title: "Quinta Esencia",
        category: "Tiendas Oline",
        description: "Desarrollo de un e-commerce headless enfocado en la experiencia del usuario y la narrativa de la marca. Se implementó un flujo de compra sin fricción que compila el carrito y redirige al cliente a WhatsApp para cerrar la venta directamente con los dueños, humanizando el proceso comercial.",
        mainStack: ["react", "sanity", "tailwind"],
        fullStack: ["react", "sanity", "typescript", "tailwind", "framer", "seo", "cloudflare", "figma", "gemini", "lighthouse", "antigravity"],
        highlights: ["Headless E-commerce", "Checkout vía WhatsApp API", "Gestión de Contenido Dinámico"],
        images: [
            quintaEsenciaImg1,
            quintaEsenciaImg2,
            quintaEsenciaImg3,
            quintaEsenciaImg4,
            quintaEsenciaImg5,
        ],
        deploymentDate: "2026-08-29",
        liveUrl: "https://quintaesencia.pages.dev/",
        githubUrl: "https://github.com/JeisiRosales/QuintaEsencia",
        clientId: "quinta-esencia",
        story: {
            challenge: "Diseñar una tienda que no solo venda, sino que eduque sobre los beneficios de cada producto antes del checkout.",
            satisfaction: "Lograr un embudo de ventas hiper-personalizado a través de WhatsApp.",
            lessonsLearned: "Aprendí a optimizar estrictamente el renderizado de imágenes dinámicas y a implementar configuraciones avanzadas de SEO técnico para garantizar un rendimiento óptimo y mayor visibilidad orgánica."
        }
    },
    {
        id: "jeisi-rosales-portfolio",
        slug: "portafolio-arquitectura-b2b",
        title: "Mi Portafolio",
        category: "Web",
        description: "Construcción de este portafolio interactivo utilizando Domain-Driven Design (DDD). Cuenta con un sistema de enrutamiento inteligente, animaciones delegadas a la GPU mediante Framer Motion y una base de datos relacional interna para modularizar proyectos y clientes. [ Me quedó espectacular :) ]",
        mainStack: ["nextjs", "tailwind", "framer", "cloudflare", "typescript"],
        fullStack: ["nextjs", "typescript", "tailwind", "framer", "iconify", "cleanarchitecture"],
        highlights: ["Domain-Driven Design", "Animaciones a 60fps (GPU)", "Enrutamiento Inteligente (Smart Links)", "Diseño Brutalista"],
        deploymentDate: "2026-08-18",
        liveUrl: "/",
        githubUrl: "https://github.com/JeisiRosales/profile"
    }
];
