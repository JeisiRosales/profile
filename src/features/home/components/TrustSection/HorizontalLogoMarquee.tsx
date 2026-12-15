import { TRUSTED_CLIENTS } from "@/features/home/data/trust.data";

const MarqueeItem = ({ client }: { client: (typeof TRUSTED_CLIENTS)[0] }) => {
    return (
        <div className="flex-shrink-0 flex items-center gap-6 px-3 opacity-75 hover:opacity-100 transition-opacity duration-100">
            <div className="flex items-center justify-center w-[180px]">
                {client.logoPath ? (
                    <div
                        className="w-full h-12 bg-primary"
                        style={{
                            WebkitMaskImage: `url(${client.logoPath})`,
                            maskImage: `url(${client.logoPath})`,
                            WebkitMaskSize: "contain",
                            maskSize: "contain",
                            WebkitMaskPosition: "center",
                            maskPosition: "center",
                            WebkitMaskRepeat: "no-repeat",
                            maskRepeat: "no-repeat",
                        }}
                        title={client.name}
                    />
                ) : (
                    <span className="text-h3 uppercase tracking-widest text-primary text-center break-words leading-none">
                        {client.name}
                    </span>
                )}
            </div>
            <span className="text-tech-2 text-primary/40 select-none" aria-hidden="true">
                {"//"}
            </span>
        </div>
    );
};

export function HorizontalLogoMarquee({ clients }: { clients: typeof TRUSTED_CLIENTS }) {
    if (!clients || clients.length === 0) return null;

    const duplicatedClients = [...clients, ...clients, ...clients, ...clients];

    return (
        <div className="relative h-[100px] w-full flex items-center overflow-hidden">
            <div className="flex items-center w-max animate-marquee-ticker">
                {duplicatedClients.map((client, idx) => (
                    <MarqueeItem key={`${client.id}-${idx}`} client={client} />
                ))}
            </div>
        </div>
    );
}
