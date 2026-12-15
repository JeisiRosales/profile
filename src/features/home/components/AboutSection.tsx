"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import { Container } from "@/components/ui/Container";
import { TechBadge } from "@/components/ui/TechBadge";
import profilePicture from "@public/assets/about/about.webp";
import { getInfraData } from "../data/infra.data";
import { useLanguage } from "@/i18n/LanguageProvider";

function formatVetTime() {
    const formatted = new Intl.DateTimeFormat("es-VE", {
        timeZone: "America/Caracas",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    }).format(new Date());

    return `${formatted} VET`;
}

export function AboutSection() {
    const { locale, t } = useLanguage();
    const infraData = getInfraData(locale);

    const [activeTabIndex, setActiveTabIndex] = useState(0);
    const [vetTime, setVetTime] = useState("--:-- VET");

    useEffect(() => {
        const updateClock = () => setVetTime(formatVetTime());
        const rafId = window.requestAnimationFrame(updateClock);
        const intervalId = window.setInterval(updateClock, 30_000);
        return () => {
            window.cancelAnimationFrame(rafId);
            window.clearInterval(intervalId);
        };
    }, []);

    const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
        let nextIndex: number | null = null;

        if (event.key === "ArrowRight") {
            nextIndex = (index + 1) % infraData.length;
        } else if (event.key === "ArrowLeft") {
            nextIndex = (index - 1 + infraData.length) % infraData.length;
        } else if (event.key === "Home") {
            nextIndex = 0;
        } else if (event.key === "End") {
            nextIndex = infraData.length - 1;
        }

        if (nextIndex !== null) {
            event.preventDefault();
            setActiveTabIndex(nextIndex);
            document.getElementById(`stack-tab-${infraData[nextIndex].id}`)?.focus();
        }
    };

    const activeCategory = infraData[activeTabIndex];

    return (
        <section id="sobre-mi">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-12 bg-primary/50 p-px">
                    {/* 01 // SOBRE MÍ */}
                    <div className="lg:col-span-7 bg-cream text-primary p-6 md:p-8 flex flex-col justify-between gap-6">
                        <h2 className="text-display uppercase text-primary mb-2">
                            {t.about.title}
                        </h2>
                        <div className="flex flex-col gap-4">
                            <p className="text-body text-primary/80 leading-relaxed">
                                {t.about.bio}
                            </p>
                        </div>
                    </div>

                    {/* 02 // UBICACIÓN Y HORARIO */}
                    <div className="lg:col-span-5 bg-secundary text-cream p-6 md:p-8 flex flex-col justify-between gap-6">
                        <span className="font-mono text-tech-3 uppercase tracking-wider text-cream/70">
                            {t.about.locationHeader}
                        </span>
                        <dl className="grid grid-cols-1 gap-3 font-mono text-sm">
                            <div className="flex items-baseline justify-between gap-4 border-b border-primary/20 pb-2">
                                <dt className="shrink-0 text-tech-3 uppercase text-cream/70">
                                    {t.about.locationLabel}
                                </dt>
                                <dd className="text-right">{t.about.locationValue}</dd>
                            </div>
                            <div className="flex items-baseline justify-between gap-4 border-b border-primary/20 pb-2">
                                <dt className="shrink-0 text-tech-3 uppercase text-cream/70">
                                    {t.about.localTimeLabel}
                                </dt>
                                <dd className="text-right tabular-nums">{vetTime}</dd>
                            </div>
                            <div className="flex items-baseline justify-between gap-4 border-b border-primary/20 pb-2">
                                <dt className="shrink-0 text-tech-3 uppercase text-cream/70">
                                    {t.about.availabilityLabel}
                                </dt>
                                <dd className="flex items-center gap-2 text-right">
                                    <span className="inline-block w-2 h-2 bg-secundary" aria-hidden="true" />
                                    <span>{t.about.availabilityValue}</span>
                                </dd>
                            </div>
                            <div className="flex items-baseline justify-between gap-4">
                                <dt className="shrink-0 text-tech-3 uppercase text-cream/70">
                                    {t.about.focusLabel}
                                </dt>
                                <dd className="text-right">{t.about.focusValue}</dd>
                            </div>
                        </dl>
                    </div>

                    {/* 03 // JEISI ROSALES */}
                    <div className="lg:col-span-4 bg-secundary text-cream p-4 md:p-6 flex flex-col justify-between gap-4 border-t border-cream/20">
                        <span className="font-mono text-tech-3 uppercase tracking-wider text-cream/70">
                            03 // JEISI_ROSALES.PNG
                        </span>
                        <div className="relative overflow-hidden border border-primary/50 aspect-square">
                            <img
                                src={profilePicture.src}
                                alt="Jeisi Rosales"
                                className="w-full h-full object-cover grayscale contrast-115 hover:grayscale-0 active:grayscale-0 transition-all duration-100"
                            />
                        </div>
                    </div>

                    {/* 04 // STACK */}
                    <div className="lg:col-span-8 bg-primary text-cream p-6 md:p-8 flex flex-col justify-start gap-6">
                        <div className="flex items-center justify-between gap-4">
                            <span className="font-mono text-tech-3 uppercase tracking-wider text-cream/70">
                                04 // STACK
                            </span>
                            <span className="font-mono text-tech-3 text-accent" aria-hidden="true">
                                _<span className="inline-block animate-pulse">_</span>
                            </span>
                        </div>

                        <div
                            role="tablist"
                            aria-label={t.about.stackTablistAriaLabel}
                            className="flex flex-nowrap overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex-wrap gap-4 border-b border-cream/20 pb-3"
                        >
                            {infraData.map((item, index) => {
                                const isActive = index === activeTabIndex;
                                const tabId = `stack-tab-${item.id}`;
                                const panelId = `stack-panel-${item.id}`;

                                return (
                                    <button
                                        key={item.id}
                                        type="button"
                                        role="tab"
                                        id={tabId}
                                        aria-selected={isActive}
                                        aria-controls={panelId}
                                        tabIndex={isActive ? 0 : -1}
                                        onClick={() => setActiveTabIndex(index)}
                                        onKeyDown={(event) => handleTabKeyDown(event, index)}
                                        className={`shrink-0 whitespace-nowrap font-mono text-tech-3 uppercase pb-1 transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${isActive
                                            ? "text-accent border-b border-accent"
                                            : "text-cream/70 hover:text-cream"
                                            }`}
                                    >
                                        {item.title}
                                    </button>
                                );
                            })}
                        </div>

                        <div
                            role="tabpanel"
                            id={`stack-panel-${activeCategory.id}`}
                            aria-labelledby={`stack-tab-${activeCategory.id}`}
                            className="flex flex-col gap-5 text-sm leading-relaxed"
                        >
                            <p className="text-lead text-cream/90 leading-relaxed">
                                {activeCategory.description}
                            </p>
                            <div className="flex flex-wrap text-cream gap-2">
                                {activeCategory.techKeys.map((tech) => (
                                    <TechBadge key={tech} techKey={tech} variant="dark" />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
