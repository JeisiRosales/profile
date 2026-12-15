import Image from "next/image";
import pixelIcon from "@public/assets/logos/pixel-icon.webp";
import { MAIN_NAV } from "@/data/navigation.data";
import { SOCIALS } from "@/data/social.data";
import { SvgMascot } from "../ui/mascot/SvgMascot";

const FOOTER_SOCIALS = SOCIALS.filter(
    (social) => (social.name === "LinkedIn" || social.name === "GitHub") && social.url
);

export function Footer() {
    return (
        <footer className="bg-secundary text-cream pt-20 pb-10 px-6 md:px-12 overflow-hidden border-t border-primary/50">
            <div className="max-w-[1400px] mx-auto flex flex-col gap-12">
                <div className="w-full">
                    <h2 className="text-display leading-none tracking-tighter uppercase text-background/30 select-none text-center pr-[0.05em]">
                        JEISI ROSALES
                    </h2>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center gap-y-8 font-mono w-full">

                    <div className="flex items-center gap-4 shrink-0">
                        <div className="relative w-12 h-12 shrink-0 border border-primary/50">
                            <Image
                                src={pixelIcon}
                                alt="Jeisi Rosales Logo"
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                        <div className="flex flex-col text-left text-tech-3 md:text-subtitle">
                            <span>Nueva Esparta,</span>
                            <span>Venezuela</span>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-6 md:gap-12 items-center md:items-start text-tech-3">
                        <nav aria-label="Navegación de página" className="flex flex-col gap-2 items-center md:items-start">
                            {MAIN_NAV.map((link) => (
                                <a
                                    key={link.id}
                                    href={link.href}
                                    className="hover:text-accent transition-transform active:scale-95 duration-100 whitespace-nowrap"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </nav>

                        <nav aria-label="Redes sociales" className="flex flex-col gap-2 items-center md:items-start uppercase">
                            {FOOTER_SOCIALS.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-accent transition-transform active:scale-95 duration-100 whitespace-nowrap"
                                >
                                    [ {social.name} ]
                                </a>
                            ))}
                        </nav>
                    </div>

                    <div className="text-center md:text-right text-subtitle whitespace-pre-line gap-4 shrink-0 flex flex-row items-center">
                        <p>
                            Hecho con amor, insomnio<br />
                            y demasiadas horas frente a la pc.
                        </p>
                        <SvgMascot
                            action="work"
                            size={50}
                            message="Si llegaste hasta aquí significa que te gustó mi trabajo ;)"
                            bubbleAlign="right"
                        />
                    </div>
                </div>
                <span className="text-cream text-subtitle font-mono text-center">
                    © {new Date().getFullYear()} Jeisi Rosales. Todos los derechos reservados.
                </span>
            </div>
        </footer>
    );
}