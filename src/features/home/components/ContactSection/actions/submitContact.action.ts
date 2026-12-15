"use server";

import { contactSchema, type ContactFormValues } from "../schemas/contact.schema";
import { mailService } from "@/services/mail.service";

export type ContactErrorCode = "invalid_data" | "send_failed";

export type SubmitContactResult =
    | { success: true }
    | { success: false; errorCode: ContactErrorCode };

export async function submitContactAction(
    data: ContactFormValues
): Promise<SubmitContactResult> {
    const parsed = contactSchema.safeParse(data);

    if (!parsed.success) {
        return { success: false, errorCode: "invalid_data" };
    }

    const { name, email, message } = parsed.data;
    const safeSubjectName = name.replace(/[\r\n]+/g, " ").trim();

    const mailResult = await mailService.sendTextEmail({
        to: "jeisirosales2003@gmail.com",
        replyTo: email,
        subject: `[NUEVO LEAD] - ${safeSubjectName}`,
        text: `Nombre: ${name}\nEmail: ${email}\n\nMensaje:\n${message}`,
    });

    if (!mailResult.success) {
        return { success: false, errorCode: "send_failed" };
    }

    return { success: true };
}