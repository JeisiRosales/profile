"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Icon } from "@iconify/react";
import {
    contactSchema,
    isContactValidationErrorKey,
    type ContactFormValues,
} from "./schemas/contact.schema";
import {
    submitContactAction,
    type ContactErrorCode,
} from "./actions/submitContact.action";
import { Button } from "@/components/ui/Button";
import { SvgMascot } from "@/components/ui/mascot/SvgMascot";
import { useLanguage } from "@/i18n/LanguageProvider";

export function ContactForm() {
    const { t } = useLanguage();
    const [serverStatus, setServerStatus] = useState<
        "success" | ContactErrorCode | null
    >(null);

    const {
        register,
        handleSubmit,
        reset,
        watch,
        formState: { errors, isSubmitting },
    } = useForm<ContactFormValues>({
        resolver: zodResolver(contactSchema),
    });

    const watchedValues = watch();
    const hasContent = Object.values(watchedValues).some((v) => v && v.length > 0);

    const getFieldError = (message?: string) => {
        if (!message) return null;
        return isContactValidationErrorKey(message)
            ? t.contact.validation[message]
            : message;
    };

    const nameError = getFieldError(errors.name?.message);
    const emailError = getFieldError(errors.email?.message);
    const messageError = getFieldError(errors.message?.message);

    const onSubmit = async (data: ContactFormValues) => {
        setServerStatus(null);
        try {
            const response = await submitContactAction(data);
            if (!response.success) {
                setServerStatus(response.errorCode);
            } else {
                setServerStatus("success");
                reset();
            }
        } catch {
            setServerStatus("send_failed");
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Input Nombre */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="contact-name" className="text-tech-3 text-primary/80">
                        {t.contact.fields.name.label}
                    </label>
                    <input
                        id="contact-name"
                        {...register("name")}
                        placeholder={t.contact.fields.name.placeholder}
                        aria-invalid={Boolean(nameError)}
                        className={`bg-transparent border ${nameError ? "border-red-500" : "border-primary/50"} focus:border-primary p-4 outline-none text-primary transition-colors`}
                    />
                    {nameError && (
                        <span role="alert" className="text-sm text-red-500">
                            {nameError}
                        </span>
                    )}
                </div>

                {/* Input Email */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="contact-email" className="text-tech-3 text-primary/80">
                        {t.contact.fields.email.label}
                    </label>
                    <input
                        id="contact-email"
                        {...register("email")}
                        placeholder={t.contact.fields.email.placeholder}
                        aria-invalid={Boolean(emailError)}
                        className={`bg-transparent border ${emailError ? "border-red-500" : "border-primary/50"} focus:border-primary p-4 outline-none text-primary transition-colors`}
                    />
                    {emailError && (
                        <span role="alert" className="text-sm text-red-500">
                            {emailError}
                        </span>
                    )}
                </div>
            </div>

            {/* Textarea Mensaje */}
            <div className="flex flex-col gap-2">
                <label htmlFor="contact-message" className="text-tech-3 text-primary/80">
                    {t.contact.fields.message.label}
                </label>
                <textarea
                    id="contact-message"
                    {...register("message")}
                    placeholder={t.contact.fields.message.placeholder}
                    rows={5}
                    aria-invalid={Boolean(messageError)}
                    className={`bg-transparent border ${messageError ? "border-red-500" : "border-primary/50"} focus:border-primary p-4 outline-none text-primary transition-colors resize-none`}
                />
                {messageError && (
                    <span role="alert" className="text-sm text-red-500">
                        {messageError}
                    </span>
                )}
            </div>

            {/* Mensajes de Servidor */}
            {serverStatus && (
                <div
                    role={serverStatus === "success" ? "status" : "alert"}
                    className={`p-4 border ${serverStatus === "success" ? "bg-green-500/10 border-primary/50 text-primary" : "bg-red-500/10 border-primary/50 text-primary"}`}
                >
                    {t.contact.status[serverStatus]}
                </div>
            )}

            {/* Botones de Acción */}
            <div className="flex items-center justify-end gap-4 mt-4">
                <SvgMascot
                    size={60}
                    accessory="headset"
                    action="idle"
                    message={t.contact.mascotMessage}
                    bubbleAlign="left"
                />

                {/* Botón Limpiar (Icono estático) */}
                {hasContent && (
                    <Button
                        type="button"
                        variant="ghost"
                        onClick={() => {
                            reset();
                            setServerStatus(null);
                        }}
                        title={t.contact.clearLabel}
                        aria-label={t.contact.clearLabel}
                        className="border-transparent hover:border-primary text-primary/60 hover:text-primary"
                        icon={<Icon icon="ph:trash-bold" className="w-6 h-6" />}
                    />
                )}

                {/* Botón Enviar (Icono dinámico) */}
                <Button
                    type="submit"
                    variant="solid"
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                    className="w-[200px] h-[60px]"
                >
                    {isSubmitting ? t.contact.submitBusy : t.contact.submitIdle}
                </Button>
            </div>
        </form>
    );
}