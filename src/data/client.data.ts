import type { Locale } from "@/i18n/config";

export interface Client {
    id: string;
    name: string;
    logoPath: string | null;
    testimonial?: string;
}

interface ClientRecord {
    id: string;
    logoPath: string | null;
    copy: Record<Locale, { name: string; testimonial?: string }>;
}

const CLIENT_RECORDS: ClientRecord[] = [
    {
        id: "quinta-esencia",
        logoPath: "/assets/clients/quinta-esencia.webp",
        copy: {
            es: {
                name: "Carlin, Dueña de Quinta Esencia",
                testimonial:
                    '"Jeisi no entregó una simple tienda, creó un santuario digital para nuestra marca. La integración del carrito directo a nuestro WhatsApp simplificó y multiplicó nuestras ventas."',
            },
            en: {
                name: "Carlin, Owner of Quinta Esencia",
                testimonial:
                    '"Jeisi didn\'t just deliver a store—he created a digital sanctuary for our brand. Direct cart-to-WhatsApp integration simplified and multiplied our sales."',
            },
        },
    },
    {
        id: "ncn-gimnasios",
        logoPath: "/assets/clients/ncn-gimnasio.webp",
        copy: {
            es: {
                name: "Ana, co-fundadora de ncn gimnasios",
                testimonial:
                    '"Dejar atrás los registros en Excel cambió nuestra operación diaria. Gracias a este sistema tenemos control absoluto y automatizado de nuestras membresías e inventario."',
            },
            en: {
                name: "Ana, Co-founder of ncn gimnasios",
                testimonial:
                    '"Leaving Excel spreadsheets behind transformed our daily operations. Thanks to this system, we have complete, automated control over our memberships and inventory."',
            },
        },
    },
];

export function getClients(locale: Locale): Client[] {
    return CLIENT_RECORDS.map(({ id, logoPath, copy }) => ({
        id,
        logoPath,
        ...copy[locale],
    }));
}

export const CLIENTS: Client[] = getClients("es");