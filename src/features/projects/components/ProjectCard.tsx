"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { Project } from "../data/projects.data";
import { TechBadge } from "@/components/ui/TechBadge";
import { useLanguage } from "@/i18n/LanguageProvider";

/** Must match the `scroll-my-20` class (5rem) on the card. */
const SCROLL_MARGIN_PX = 80;

interface ProjectCardProps {
    project: Project;
    isExpanded: boolean;
    onToggle: () => void;
}

export function ProjectCard({ project, isExpanded, onToggle }: ProjectCardProps) {
    const { t } = useLanguage();
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const detailsId = useId();
    const articleRef = useRef<HTMLElement>(null);
    const prevExpandedRef = useRef(isExpanded);

    // After the accordion swap finishes (animation is 250ms), re-center this card
    // only on a false -> true transition so initial/Strict-Mode mounts never steal scroll.
    useEffect(() => {
        const wasExpanded = prevExpandedRef.current;
        prevExpandedRef.current = isExpanded;
        if (!isExpanded || wasExpanded) return;

        const timer = window.setTimeout(() => {
            const el = articleRef.current;
            if (!el) return;
            const fitsViewport = el.getBoundingClientRect().height + SCROLL_MARGIN_PX * 2 <= window.innerHeight;
            const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            el.scrollIntoView({
                behavior: reduceMotion ? "auto" : "smooth",
                block: fitsViewport ? "center" : "start",
            });
        }, 300);

        return () => window.clearTimeout(timer);
    }, [isExpanded]);

    const images = project.images ?? [];
    const hasImages = images.length > 0;
    const hasMultipleImages = images.length > 1;
    const showLiveUrl = Boolean(
        project.liveUrl && project.id !== "jeisi-rosales-portfolio"
    );

    const handlePrevImage = () => {
        setCurrentImageIndex((prev) =>
            prev === 0 ? images.length - 1 : prev - 1
        );
    };

    const handleNextImage = () => {
        setCurrentImageIndex((prev) =>
            prev === images.length - 1 ? 0 : prev + 1
        );
    };

    return (
        <article ref={articleRef} className="scroll-my-20 border border-primary/50 bg-background flex flex-col shadow-[6px_6px_0_0_var(--color-accent)]">
            <button
                type="button"
                onClick={onToggle}
                aria-expanded={isExpanded}
                aria-controls={detailsId}
                className="w-full text-left cursor-pointer bg-primary/5 hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset transition-colors flex flex-col"
            >
                <div className="p-4 md:p-6 flex items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2 md:gap-4">
                        <h3 className="text-h3 text-primary uppercase">{project.title}</h3>
                        <span className="text-tech-3 text-primary/70 border-l border-primary/50 pl-3">
                            {project.deploymentDate}
                        </span>
                    </div>
                    <Icon
                        icon="ph:caret-down-bold"
                        className={`w-4 h-4 shrink-0 transition-transform duration-150 ${isExpanded ? "rotate-180" : ""
                            }`}
                        aria-hidden="true"
                    />
                </div>

                <div className="w-full border-b border-primary/50 px-4 pb-3 md:px-6">
                    <div className="flex items-center gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden whitespace-nowrap max-w-full">
                        {project.highlights.map((highlight, idx) => (
                            <span
                                key={idx}
                                className="shrink-0 text-tech-3 text-primary/80"
                            >
                                [ • {highlight} ]
                            </span>
                        ))}
                    </div>
                </div>
            </button>

            <AnimatePresence initial={false}>
                {isExpanded && (
                    <motion.div
                        id={detailsId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden border-b border-primary/50"
                    >
                        <div className="p-4 md:p-6 flex flex-col gap-6">
                            <p className="text-primary/90 leading-relaxed text-base">
                                {project.description}
                            </p>

                            <div className="flex flex-col gap-2">
                                <span className="text-tech-3 text-primary/70 uppercase">
                                    {t.projects.stackHeading}
                                </span>
                                <div className="flex flex-wrap items-center gap-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-2 max-w-full">
                                    {project.fullStack.map((techKey) => (
                                        <div key={techKey} className="shrink-0">
                                            <TechBadge techKey={techKey} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {hasImages && (
                            <div className="relative w-full h-56 sm:h-72 md:h-96 p-4 sm:p-6 pb-10 sm:pb-12 bg-background overflow-hidden">
                                <div className="flex items-center justify-center w-full h-full">
                                    <Image
                                        src={images[currentImageIndex]}
                                        alt={`${project.title} - ${t.projects.screenshotWord} ${currentImageIndex + 1}`}
                                        className="max-h-full max-w-full w-auto h-auto object-contain border border-primary/50"
                                        sizes="(max-width: 768px) 100vw, 1200px"
                                    />
                                </div>

                                {hasMultipleImages && (
                                    <>
                                        <button
                                            type="button"
                                            onClick={handlePrevImage}
                                            aria-label={t.projects.prevImageAriaLabel}
                                            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center border border-primary/50 bg-background/90 text-primary hover:bg-primary hover:text-background transition-colors cursor-pointer"
                                        >
                                            <Icon icon="lucide:chevron-left" className="w-5 h-5" />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleNextImage}
                                            aria-label={t.projects.nextImageAriaLabel}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center border border-primary/50 bg-background/90 text-primary hover:bg-primary hover:text-background transition-colors cursor-pointer"
                                        >
                                            <Icon icon="lucide:chevron-right" className="w-5 h-5" />
                                        </button>

                                        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2">
                                            {images.map((_, idx) => (
                                                <button
                                                    key={idx}
                                                    type="button"
                                                    onClick={() => setCurrentImageIndex(idx)}
                                                    aria-label={`${t.projects.goToImageAriaPrefix} ${idx + 1}`}
                                                    aria-current={
                                                        idx === currentImageIndex ? "true" : undefined
                                                    }
                                                    className={`w-3 h-3 border border-primary transition-colors cursor-pointer ${idx === currentImageIndex
                                                        ? "bg-accent"
                                                        : "bg-background/80 hover:bg-primary/40"
                                                        }`}
                                                />
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>
                        )}

                        {project.story && (
                            <div className="p-4 md:p-6">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-primary/30 pt-6">
                                    <div className="flex flex-col gap-1">
                                        <span className="text-tech-3 text-primary/70 uppercase">
                                            {t.projects.storyLabels.challenge}
                                        </span>
                                        <p className="text-sm text-primary/85 leading-relaxed">
                                            {project.story.challenge}
                                        </p>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <span className="text-tech-3 text-primary/70 uppercase">
                                            {t.projects.storyLabels.satisfaction}
                                        </span>
                                        <p className="text-sm text-primary/85 leading-relaxed">
                                            {project.story.satisfaction}
                                        </p>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <span className="text-tech-3 text-primary/70 uppercase">
                                            {t.projects.storyLabels.lessonsLearned}
                                        </span>
                                        <p className="text-sm text-primary/85 leading-relaxed">
                                            {project.story.lessonsLearned}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="p-4 md:px-6 flex flex-wrap items-center text-subtitle md:text-tech-3 gap-3 bg-primary/5">
                {project.githubUrl && (
                    <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3 py-1.5 border border-primary/50 text-primary hover:bg-accent transition-colors"
                    >
                        <Icon icon="lucide:github" className="w-4 h-4" />
                        <span>{t.projects.viewRepo}</span>
                    </a>
                )}
                {showLiveUrl && (
                    <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3 py-1.5 border border-primary/50 text-primary hover:bg-accent transition-colors"
                    >
                        <Icon icon="lucide:external-link" className="w-4 h-4" />
                        <span>{t.projects.viewLive}</span>
                    </a>
                )}
            </div>
        </article>
    );
}
