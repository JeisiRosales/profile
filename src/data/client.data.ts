export interface Client {
    id: string;
    name: string;
    logoPath: string | null;
    testimonial?: string;
}

export const CLIENTS: Client[] = [
    {
        id: "quinta-esencia",
        name: "Carlin, Dueña de Quinta Esencia",
        logoPath: "/assets/clients/quinta-esencia.webp",
        testimonial: '"Jeisi no entregó una simple tienda, creó un santuario digital para nuestra marca. La integración del carrito directo a nuestro WhatsApp simplificó y multiplicó nuestras ventas."',
    },
    {
        id: "ncn-gimnasios",
        name: "Ana, co-fundadora de ncn gimnasios",
        logoPath: "/assets/clients/ncn-gimnasio.webp",
        testimonial: '"Dejar atrás los registros en Excel cambió nuestra operación diaria. Gracias a este sistema tenemos control absoluto y automatizado de nuestras membresías e inventario."',
    },
];