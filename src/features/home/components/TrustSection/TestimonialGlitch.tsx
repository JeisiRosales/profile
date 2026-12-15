"use client";

import { useState, useEffect } from "react";
import type { TrustedTestimonial } from "@/features/home/data/trust.data";

interface TestimonialGlitchProps {
    TRUSTED_TESTIMONIALS_LIST: TrustedTestimonial[];
    emptyLabel?: string;
}

export function TestimonialGlitch({
    TRUSTED_TESTIMONIALS_LIST,
    emptyLabel = "[ Esperando datos del servidor... ]",
}: TestimonialGlitchProps) {
    const [index, setIndex] = useState(0);
    const itemCount = TRUSTED_TESTIMONIALS_LIST?.length ?? 0;

    useEffect(() => {
        if (itemCount === 0) return;

        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % itemCount);
        }, 6000);
        return () => clearInterval(timer);
    }, [itemCount]);

    if (itemCount === 0) {
        return (
            <div className="flex flex-col min-h-[120px] justify-center text-primary/50">
                <p className="text-lead italic">
                    {emptyLabel}
                </p>
            </div>
        );
    }

    const safeIndex = index % itemCount;
    const activeItem = TRUSTED_TESTIMONIALS_LIST[safeIndex];
    const current = String(safeIndex + 1).padStart(2, "0");
    const total = String(itemCount).padStart(2, "0");

    return (
        <div className="flex flex-col min-h-[120px] justify-between">
            <div key={safeIndex} className="flex flex-col gap-6 animate-glitch-reveal">
                <p className="text-lead max-w-4xl">
                    {activeItem.text}
                </p>
                <div className="flex items-center justify-between gap-4">
                    <span className="text-subtitle uppercase">
                        {">_"} {activeItem.client}
                        <span
                            className="inline-block ml-0.5"
                            style={{ animation: "blink-caret 1s step-end infinite" }}
                            aria-hidden="true"
                        >
                            _
                        </span>
                    </span>
                    <span className="text-subtitle text-primary/60 tabular-nums">
                        [ {current} / {total} ]
                    </span>
                </div>
            </div>
        </div>
    );
}
