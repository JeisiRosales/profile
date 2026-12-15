import type { Locale } from "@/i18n/config";
import { getProjects, PROJECTS } from "@/features/projects/data/projects.data";
import { getClients, CLIENTS, type Client } from "@/data/client.data";

export interface TrustedTestimonial {
    client: string;
    text: string;
}

export function getTrustData(locale: Locale): {
    totalProjects: number;
    trustedClients: Client[];
    trustedTestimonials: TrustedTestimonial[];
} {
    const projects = getProjects(locale);
    const clients = getClients(locale);

    return {
        totalProjects: projects.length,
        trustedClients: clients,
        trustedTestimonials: clients
            .filter((client): client is Client & { testimonial: string } =>
                client.testimonial !== undefined
            )
            .map((client) => ({
                client: client.name,
                text: client.testimonial,
            })),
    };
}

const defaultTrustData = getTrustData("es");

export const TRUST_METRICS = {
    totalProjects: defaultTrustData.totalProjects,
};

export const TRUSTED_CLIENTS: Client[] = CLIENTS;

export const TRUSTED_TESTIMONIALS: TrustedTestimonial[] =
    defaultTrustData.trustedTestimonials;

export const LATEST_PROJECT = [...PROJECTS].sort(
    (a, b) => new Date(b.deploymentDate).getTime() - new Date(a.deploymentDate).getTime()
)[0];