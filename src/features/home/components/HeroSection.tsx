"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { SmartLink } from "@/components/ui/SmartLink";
import { Icon } from "@iconify/react";
import background from "@public/assets/hero/bg-hero.webp";
import { SOCIALS } from "@/data/social.data";
import { Button } from "@/components/ui/Button";
import { SvgMascot } from "@/components/ui/mascot/SvgMascot";
import { useLanguage } from "@/i18n/LanguageProvider";

const CHAR_DELAY_MS = 40;

export function HeroSection() {
    const { t } = useLanguage();
    const fullText = t.hero.typewriterText;

    const [visibleCount, setVisibleCount] = useState(0);
    const [hasCompletedEntrance, setHasCompletedEntrance] = useState(false);

    const isComplete = hasCompletedEntrance || visibleCount >= fullText.length;
    const effectiveVisibleCount = hasCompletedEntrance
        ? fullText.length
        : Math.min(visibleCount, fullText.length);

    useEffect(() => {
        if (hasCompletedEntrance) return;

        const timer = window.setTimeout(() => {
            if (visibleCount + 1 >= fullText.length) {
                setVisibleCount(fullText.length);
                setHasCompletedEntrance(true);
            } else {
                setVisibleCount((prev) => prev + 1);
            }
        }, CHAR_DELAY_MS);

        return () => window.clearTimeout(timer);
    }, [hasCompletedEntrance, visibleCount, fullText.length]);

    function renderTypewriterText() {
        const chars: React.ReactNode[] = [];

        const cursor = (
            <span
                key="cursor"
                className="inline-block w-[6px] h-[0.85em] bg-accent align-baseline translate-y-[0.1em] ml-[4px]"
                style={{ animation: "blink-caret 0.8s step-end infinite" }}
                aria-hidden="true"
            />
        );

        // Si no hay caracteres visibles aún, cursor al inicio
        if (effectiveVisibleCount === 0) {
            chars.push(cursor);
        }

        for (let i = 0; i < fullText.length; i++) {
            // Both ES and EN headlines share the 14-character "Jeisi Rosales," prefix.
            if (i === 14) {
                chars.push(<br key="br" className="hidden md:block" />);
            }

            const isVisible = i < effectiveVisibleCount;
            chars.push(
                <span
                    key={i}
                    style={{ opacity: isVisible ? 1 : 0 }}
                >
                    {fullText[i]}
                </span>
            );

            // Cursor justo después del último carácter escrito
            if (i === effectiveVisibleCount - 1) {
                chars.push(cursor);
            }
        }

        return chars;
    }

    // Clases compartidas para las animaciones de entrada post-typewriter
    const revealBase = "transition-all duration-500 ease-out";
    const revealHidden = "opacity-0 -translate-x-8";
    const revealVisible = "opacity-100 translate-x-0";

    return (
        <section id="hero" className="relative w-full pt-48 pb-10 overflow-hidden">

            {/* IMAGEN DE FONDO */}
            <Image
                src={background}
                alt={t.hero.bgAlt}
                fill
                sizes="100vw"
                className="object-top object-cover z-[-1] opacity-90"
                priority
            />

            {/* OVERLAY DE LECTURA (Degradado crema desde abajo/izquierda) */}
            <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-t md:bg-gradient-to-tr from-background via-background/20 to-transparent md:via-background/20" />

            <div className="max-w-[1400px] w-full mx-auto px-6 md:px-16 lg:px-32 relative z-10">
                {/* BLOQUE PRINCIPAL */}
                <div className="flex flex-col">

                    {/* Textos y Mascota */}
                    <div className="flex flex-col max-w-4xl">
                        <h1 className="sr-only">
                            {t.hero.srTitle}
                        </h1>

                        <div
                            aria-hidden="true"
                            className="text-h1 uppercase text-primary leading-[1.1] mb-6"
                        >
                            {renderTypewriterText()}
                        </div>

                        {/* Párrafo — aparece primero (delay 0ms) */}
                        <p
                            className={`text-lead text-primary/80 mb-10 max-w-xl leading-relaxed ${revealBase}
                    ${isComplete ? revealVisible : revealHidden}`}
                        >
                            {t.hero.lead}
                        </p>
                    </div>

                    {/* FILA INFERIOR: Botón a la izquierda / Redes apiladas a la derecha */}
                    <div className="w-full flex flex-row items-center gap-4">

                        {/* CTA — aparece segundo (delay 150ms) */}
                        <div
                            className={`flex items-center shrink-0 ${revealBase} [transition-delay:150ms]
                    ${isComplete ? revealVisible : revealHidden}`}
                        >
                            <SmartLink href="#contacto">
                                <Button
                                    variant="solid"
                                    size="md"
                                    className="whitespace-nowrap"
                                    label={t.hero.cta}
                                />
                            </SmartLink>
                        </div>

                        {/* Redes sociales apiladas (GitHub arriba, LinkedIn abajo) — aparecen tercero (delay 300ms) */}
                        <div
                            className={`flex flex-col gap-1 text-tech-2 text-primary ${revealBase} [transition-delay:300ms]
                ${isComplete ? revealVisible : revealHidden}`}
                        >
                            <a
                                href={SOCIALS[0].url!}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={t.hero.githubAriaLabel}
                                className="flex items-center gap-2 sm:gap-4 hover:text-accent transition-colors active:scale-95 [-webkit-tap-highlight-color:transparent]"
                            >
                                <span>[</span>
                                <Icon icon="ph:github-logo-fill" className="w-6 h-6" />
                                <span>]</span>
                            </a>

                            <a
                                href={SOCIALS[1].url!}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={t.hero.linkedinAriaLabel}
                                className="flex items-center gap-2 sm:gap-4 hover:text-accent transition-colors active:scale-95 [-webkit-tap-highlight-color:transparent]"
                            >
                                <span>[</span>
                                <Icon icon="ph:linkedin-logo-fill" className="w-6 h-6" />
                                <span>]</span>
                            </a>
                        </div>

                        {/* Mascota — aparece cuarto (delay 450ms) */}
                        <div
                            className={`relative w-full h-[50px] ${revealBase} [transition-delay:450ms]
        ${isComplete ? revealVisible : revealHidden}`}
                        >
                            <div className="absolute top-0 animate-mascot-move">
                                <SvgMascot
                                    action="walk"
                                    accessory="cap"
                                    size={55}
                                    message={t.hero.mascotMessage}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}