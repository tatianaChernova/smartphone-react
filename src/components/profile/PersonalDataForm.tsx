// src/components/profile/PersonalDataForm.tsx
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { contactsSchema } from "../../schemas/contactsSchema";
import type { ContactsFormValues } from "../../schemas/contactsSchema";
import { useProfileStore } from "../../store/profileStore";
import { formatPhone } from "../../utils/formatPhone";

import { FormTextField } from "../checkout/FormTextField";

export const PersonalDataForm: React.FC = () => {
    const name = useProfileStore((s) => s.name);
    const phone = useProfileStore((s) => s.phone);
    const email = useProfileStore((s) => s.email);
    const setProfile = useProfileStore((s) => s.setProfile);

    const {
        control,
        handleSubmit,
        reset,
        formState: { isDirty, isValid, isSubmitSuccessful },
    } = useForm<ContactsFormValues>({
        resolver: zodResolver(contactsSchema),
        mode: "onChange",
        defaultValues: { name, phone, email },
    });

    const onSubmit = (values: ContactsFormValues) => {
        setProfile(values);
        // сохранённые значения становятся новыми «исходными», кнопка снова неактивна
        reset(values, { keepIsSubmitSuccessful: true });
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
            <FormTextField control={control} name="name" label="Имя" autoComplete="given-name" />
            <FormTextField
                control={control}
                name="phone"
                label="Телефон"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+7-(___)-___-__-__"
                format={formatPhone}
            />
            <FormTextField
                control={control}
                name="email"
                label="Email"
                type="email"
                inputMode="email"
                autoComplete="email"
            />

            <button
                type="submit"
                disabled={!isDirty || !isValid}
                className="block w-full max-w-72 mx-auto sm:mx-0 py-3 rounded-lg text-center font-medium text-white transition-colors duration-300 bg-custom-primary enabled:hover:bg-custom-secondary disabled:bg-custom-primary/30 disabled:text-custom-dark-grey disabled:cursor-not-allowed"
            >
                Сохранить
            </button>

            <p role="status" className="h-5 text-center text-sm text-[#169B00] sm:text-left">
                {isSubmitSuccessful && !isDirty ? "Данные сохранены" : ""}
            </p>
        </form>
    );
};