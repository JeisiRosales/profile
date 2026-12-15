import type { Locale } from "./config";
import { en } from "./locales/en";
import { es } from "./locales/es";

export interface Dictionary {
    meta: {
        title: string;
        description: string;
        ogLocale: string;
        ogTitle: string;
        ogImageAlt: string;
        twitterTitle: string;
        jobTitle: string;
        schemaDescription: string;
        keywords: readonly string[];
    };
    nav: {
        mainAriaLabel: string;
        cta: string;
        toggleAriaLabel: string;
        openMenuAriaLabel: string;
        closeMenuAriaLabel: string;
        logoAlt: string;
    };
    hero: {
        bgAlt: string;
        srTitle: string;
        typewriterText: string;
        lead: string;
        cta: string;
        githubAriaLabel: string;
        linkedinAriaLabel: string;
        mascotMessage: string;
    };
    trust: {
        title: string;
        subtitle: string;
        col1Title: string;
        col1Subtext: string;
        col2Header: string;
        col2Footer: string;
        col3Header: string;
        emptyTestimonials: string;
    };
    about: {
        title: string;
        bio: string;
        locationHeader: string;
        locationLabel: string;
        locationValue: string;
        localTimeLabel: string;
        availabilityLabel: string;
        availabilityValue: string;
        focusLabel: string;
        focusValue: string;
        stackTablistAriaLabel: string;
    };
    projects: {
        title: string;
        recordCounterPrefix: string;
        emptyState: string;
        showMore: string;
        showLess: string;
        bottomPrompt: string;
        bottomCta: string;
        mascotMessage: string;
        stackHeading: string;
        screenshotWord: string;
        prevImageAriaLabel: string;
        nextImageAriaLabel: string;
        goToImageAriaPrefix: string;
        storyLabels: {
            challenge: string;
            satisfaction: string;
            lessonsLearned: string;
        };
        viewRepo: string;
        viewLive: string;
    };
    contact: {
        title: string;
        findMeOn: string;
        fields: {
            name: { label: string; placeholder: string };
            email: { label: string; placeholder: string };
            message: { label: string; placeholder: string };
        };
        mascotMessage: string;
        clearLabel: string;
        submitIdle: string;
        submitBusy: string;
        validation: Record<"name_min" | "email_invalid" | "message_min", string>;
        status: Record<"success" | "invalid_data" | "send_failed", string>;
    };
    footer: {
        pageNavAriaLabel: string;
        socialNavAriaLabel: string;
        tagline: string;
        mascotMessage: string;
        copyrightRights: string;
    };
    notFound: {
        title: string;
        description: string;
        cta: string;
    };
}

export const DICTIONARIES: Record<Locale, Dictionary> = { es, en };

export function getDictionary(locale: Locale): Dictionary {
    return DICTIONARIES[locale];
}
