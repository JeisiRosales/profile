"use client";

import { useState, useEffect } from "react";
import { TRUSTED_TESTIMONIALS } from "@/features/home/data/trust.data";

export function TestimonialGlitch({ TRUSTED_TESTIMONIALS_LIST }: { TRUSTED_TESTIMONIALS_LIST: typeof TRUSTED_TESTIMONIALS }) {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (!TRUSTED_TESTIMONIALS_LIST || TRUSTED_TESTIMONIALS_LIST.length === 0) return;

        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % TRUSTED_TESTIMONIALS_LIST.length);
        }, 6000);
        return () => clearInterval(timer);
    }, [TRUSTED_TESTIMONIALS_LIST]);

    if (!TRUSTED_TESTIMONIALS_LIST || TRUSTED_TESTIMONIALS_LIST.length === 0) {
        return (
            <div className="flex flex-col min-h-[120px] justify-center text-primary/50">
                <p className="text-lead italic">
                    [ Esperando datos del servidor... ]
                </p>
            </div>
        );
    }

    const current = String(index + 1).padStart(2, "0");
    const total = String(TRUSTED_TESTIMONIALS_LIST.length).padStart(2, "0");

    return (
        <div className="flex flex-col min-h-[120px] justify-between">
            <div key={index} className="flex flex-col gap-6 animate-glitch-reveal">
                <p className="text-lead max-w-4xl">
                    {TRUSTED_TESTIMONIALS_LIST[index].text}
                </p>
                <div className="flex items-center justify-between gap-4">
                    <span className="text-subtitle uppercase">
                        {">_"} {TRUSTED_TESTIMONIALS_LIST[index].client}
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
