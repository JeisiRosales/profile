"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Icon } from "@iconify/react";
import pixelPortail from "@public/assets/logos/pixel-portail.webp";
import { MAIN_NAV } from "@/data/navigation.data";
import { SmartLink } from "../ui/SmartLink";

/** Time without scroll events before the navbar reappears. */
const SCROLL_IDLE_MS = 300;

export function NavBar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Lógica de scroll: fondo naranja al bajar + ocultar/mostrar según dirección
    useEffect(() => {
        let lastScrollY = window.scrollY;
        setIsScrolled(lastScrollY > 50);
        let idleTimer: number | undefined;

        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY < 0) return;

            setIsScrolled(currentScrollY > 50);

            if (!isMenuOpen) {
                if (currentScrollY > lastScrollY && currentScrollY > 100) {
                    setIsVisible(false);
                } else if (currentScrollY < lastScrollY || currentScrollY <= 50) {
                    setIsVisible(true);
                }
            }

            lastScrollY = currentScrollY;

            // Reveal the bar again once scrolling stops.
            window.clearTimeout(idleTimer);
            idleTimer = window.setTimeout(() => setIsVisible(true), SCROLL_IDLE_MS);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => {
            window.clearTimeout(idleTimer);
            window.removeEventListener("scroll", handleScroll);
        };
    }, [isMenuOpen]);

    // Bloquear el scroll del body cuando el menú móvil está abierto
    useEffect(() => {
        if (isMenuOpen) {
            setIsVisible(true);
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isMenuOpen]);

    const isSolid = isScrolled || isMenuOpen;

    return (
        <>
            {/* Capa externa: margen flotante y animación de ocultar/mostrar */}
            <header
                className={`fixed top-0 left-0 w-full z-50 px-4 md:px-6 pt-3 md:pt-4 pointer-events-none transition-transform duration-300 ${isVisible ? "translate-y-0" : "-translate-y-full"
                    }`}
            >
                {/* Capa interna: marco con borde delgado y fondo bg-accent al hacer scroll */}
                <div
                    className={`pointer-events-auto max-w-[1400px] mx-auto flex items-stretch justify-between border border-primary text-primary overflow-hidden transition-all duration-300 ${isSolid ? "bg-cream backdrop-blur-sm" : "bg-transparent"
                        }`}
                >
                    {/* Izquierda: Logo */}
                    <div className="flex items-center px-4 md:px-6 py-2.5 md:py-3 shrink-0">
                        <SmartLink
                            href="/"
                            className="flex items-center gap-3 group"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            <span className="relative w-9 h-9 md:w-10 md:h-10 block shrink-0">
                                <Image
                                    src={pixelPortail}
                                    alt="Jeisi Rosales Logo"
                                    fill
                                    className="object-contain"
                                    priority
                                />
                            </span>
                            <span className="font-mono font-semibold tracking-wider text-sm">
                                Jeisi Rosales
                            </span>
                        </SmartLink>
                    </div>

                    {/* Derecha: Enlaces Desktop */}
                    <nav className="hidden md:flex items-center gap-6 px-6 ml-auto">
                        {MAIN_NAV.map((link) => (
                            <SmartLink
                                key={link.id}
                                href={link.href}
                                className="transition-colors duration-150 tracking-widest text-tech-3 active:scale-95 hover:text-accent"
                            >
                                {link.label}
                            </SmartLink>
                        ))}
                    </nav>

                    {/* Derecha: Bloque CTA dividido (Desktop) -> /#contacto */}
                    <SmartLink
                        href="#contacto"
                        className="group hidden md:flex items-stretch shrink-0 border-l border-primary bg-accent hover:bg-primary hover:text-cream transition-colors duration-150"
                    >
                        <span className="flex items-center px-4 lg:px-6 font-mono font-medium tracking-widest text-tech-3">
                            CONTACTO
                        </span>
                        <span className="flex items-center justify-center pr-4">
                            <Icon
                                icon="ph:arrow-up-right-bold"
                                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                        </span>
                    </SmartLink>

                    {/* Derecha: Botón Menú (Móvil) */}
                    <button
                        className="md:hidden flex items-center justify-center px-4 border-l border-primary cursor-pointer transition-colors hover:bg-primary hover:text-cream"
                        onClick={() => setIsMenuOpen((prev) => !prev)}
                        aria-expanded={isMenuOpen}
                        aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
                    >
                        <Icon icon={isMenuOpen ? "ph:x-bold" : "pixel:bars"} className="w-6 h-6" />
                    </button>
                </div>

                {/* Dropdown Mobile */}
                <div
                    className={`pointer-events-auto md:hidden max-w-[1400px] mx-auto grid transition-[grid-template-rows,opacity] duration-200 ease-out ${isMenuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
                        }`}
                >
                    <div className="overflow-hidden">
                        <div className="bg-cream text-primary border-x border-b border-primary">
                            <nav className="flex flex-col font-mono">
                                {MAIN_NAV.map((link) => (
                                    <SmartLink
                                        key={link.id}
                                        href={link.href}
                                        className="block py-3.5 px-4 hover:text-accent transition-colors duration-150 tracking-widest text-tech-3"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        {link.label}
                                    </SmartLink>
                                ))}
                            </nav>
                            <SmartLink
                                href="#contacto"
                                onClick={() => setIsMenuOpen(false)}
                                className="group flex items-center justify-center gap-2 border-t border-primary bg-accent text-primary font-mono font-medium tracking-widest text-tech-3 py-3.5 px-4 transition-colors duration-150 hover:bg-primary/90"
                            >
                                <span>CONTACTO</span>
                                <Icon
                                    icon="ph:arrow-up-right-bold"
                                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                />
                            </SmartLink>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
}