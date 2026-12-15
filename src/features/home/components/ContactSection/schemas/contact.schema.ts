import { z } from "zod";

export const CONTACT_VALIDATION_KEYS = [
    "name_min",
    "email_invalid",
    "message_min",
] as const;

export type ContactValidationErrorKey = (typeof CONTACT_VALIDATION_KEYS)[number];

export function isContactValidationErrorKey(
    value: unknown
): value is ContactValidationErrorKey {
    return (
        typeof value === "string" &&
        (CONTACT_VALIDATION_KEYS as readonly string[]).includes(value)
    );
}

export const contactSchema = z.object({
    name: z.string().trim().min(2, "name_min"),
    email: z.string().trim().email("email_invalid"),
    message: z.string().trim().min(10, "message_min"),
});

export type ContactFormValues = z.infer<typeof contactSchema>;