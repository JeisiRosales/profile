"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SmartLink } from "@/components/ui/SmartLink";
import { getProjects } from "../data/projects.data";
import { ProjectCard } from "./ProjectCard";
import { SvgMascot } from "@/components/ui/mascot/SvgMascot";
import { useLanguage } from "@/i18n/LanguageProvider";

const INITIAL_VISIBLE_COUNT = 3;

export function ProjectsSection() {
    const { locale, t } = useLanguage();
    const [showAll, setShowAll] = useState(false);

    const sortedProjects = [...getProjects(locale)].sort((a, b) =>
        b.deploymentDate.localeCompare(a.deploymentDate)
    );
    // Accordion: only one project card can be expanded at a time.
    const [expandedId, setExpandedId] = useState<string | null>(
        sortedProjects[0]?.id ?? null
    );
    const visibleProjects = showAll
        ? sortedProjects
        : sortedProjects.slice(0, INITIAL_VISIBLE_COUNT);
    const hasMoreProjects = sortedProjects.length > INITIAL_VISIBLE_COUNT;

    return (
        <section id="proyectos" className="w-full border border-primary/50 bg-primary">
            <Container>
                <div className="flex flex-col mb-12 md:mb-16">
                    <h2 className="text-h2 uppercase text-cream mb-2">
                        {t.projects.title}
                    </h2>
                    <p className="text-tech-3 text-cream/80">
                        {t.projects.recordCounterPrefix} +{sortedProjects.length}
                    </p>
                </div>

                <div className="flex flex-col gap-8 md:gap-12">
                    {visibleProjects.length > 0 ? (
                        visibleProjects.map((project) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                isExpanded={expandedId === project.id}
                                onToggle={() =>
                                    setExpandedId((prev) =>
                                        prev === project.id ? null : project.id
                                    )
                                }
                            />
                        ))
                    ) : (
                        <div className="p-12 border border-dashed border-primary/50 flex items-center justify-center bg-primary/5">
                            <p className="text-primary/60 font-mono italic text-center">
                                {t.projects.emptyState}
                            </p>
                        </div>
                    )}
                </div>

                {hasMoreProjects && (
                    <div className="mt-8 flex justify-center">
                        <Button
                            type="button"
                            variant="ghost"
                            size="md"
                            aria-expanded={showAll}
                            onClick={() => setShowAll((prev) => !prev)}
                            className="!text-cream hover:!text-accent"
                            icon={
                                <Icon
                                    icon="ph:caret-down-bold"
                                    className={`w-4 h-4 transition-transform duration-150 ${showAll ? "rotate-180" : ""}`}
                                    aria-hidden="true"
                                />
                            }
                        >
                            {showAll ? t.projects.showLess : t.projects.showMore}
                        </Button>
                    </div>
                )}

                <div className="mt-16 md:mt-24 flex flex-col gap-6 w-full">
                    <p className="text-cream text-base md:text-lg max-w-2xl">
                        {t.projects.bottomPrompt}
                    </p>
                    <div className="flex items-center gap-4 md:gap-6 w-full">
                        <SmartLink href="#contacto" className="shrink-0 z-10">
                            <Button variant="accent" size="md" label={t.projects.bottomCta}>
                            </Button>
                        </SmartLink>
                        <div className="flex-1 relative h-[60px]">
                            <div className="absolute top-0 animate-mascot-move">
                                <SvgMascot
                                    action="loop"
                                    accessory="headset"
                                    size={60}
                                    message={t.projects.mascotMessage}
                                    bubbleAlign="right"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
