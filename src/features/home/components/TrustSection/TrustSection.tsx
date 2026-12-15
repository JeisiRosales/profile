"use client";

import { Container } from "@/components/ui/Container";
import { getTrustData } from "@/features/home/data/trust.data";
import { useLanguage } from "@/i18n/LanguageProvider";
import { AnimatedCounter } from "./AnimatedCounter";
import { HorizontalLogoMarquee } from "./HorizontalLogoMarquee";
import { TestimonialGlitch } from "./TestimonialGlitch";

export function TrustSection() {
    const { locale, t } = useLanguage();
    const { totalProjects, trustedClients, trustedTestimonials } = getTrustData(locale);
    const boxMinHeight = "min-h-[280px] md:min-h-[300px]";

    return (
        <section id="trust" className="border-t border-primary/50">
            <Container>
                {/* HEADER DE LA SECCIÓN */}
                <div className="flex flex-col mb-12">
                    <h2 className="text-h2 uppercase text-primary mb-2">
                        {t.trust.title}
                    </h2>
                    <p className="text-tech-3 text-primary/80">
                        {t.trust.subtitle}
                    </p>
                </div>

                {/* CONTENEDOR BRUTALISTA CON GRID FIJO */}
                <div className="flex flex-col w-full border border-primary/50">
                    <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-primary">

                        {/* COL 1: Contador */}
                        <div className={`flex flex-col items-end justify-end p-6 md:p-8 text-right ${boxMinHeight}`}>
                            <span className="text-display text-primary leading-none">
                                +<AnimatedCounter value={totalProjects} />
                            </span>
                            <span className="text-h3 uppercase mt-4">
                                {t.trust.col1Title}
                            </span>
                            <span className="text-tech-3 text-primary/70 mt-2">
                                {t.trust.col1Subtext}
                            </span>
                        </div>

                        {/* COL 2: Marquee Horizontal */}
                        <div className={`flex flex-col justify-between p-6 overflow-hidden ${boxMinHeight}`}>
                            <span className="text-h3 uppercase text-left">
                                {t.trust.col2Header}
                            </span>

                            <div className="flex-1 flex items-center justify-center -mx-6">
                                <HorizontalLogoMarquee clients={trustedClients} />
                            </div>

                            <span className="text-subtitle text-left uppercase">
                                {t.trust.col2Footer}
                            </span>
                        </div>

                        {/* COL 3: Testimonios */}
                        <div className={`flex flex-col justify-between p-6 bg-primary text-cream overflow-hidden ${boxMinHeight}`}>
                            <span className="text-h3 uppercase">
                                {t.trust.col3Header}
                            </span>
                            <TestimonialGlitch
                                TRUSTED_TESTIMONIALS_LIST={trustedTestimonials}
                                emptyLabel={t.trust.emptyTestimonials}
                            />
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}