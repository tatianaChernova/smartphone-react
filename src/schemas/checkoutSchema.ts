// src/schemas/checkoutSchema.ts
import { z } from "zod";
import { contactsSchema } from "./contactsSchema";

export const PAYMENT_METHODS = ["saved-card", "sbp", "new-card"] as const;
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];

export const DELIVERY_METHODS = ["pickup", "courier"] as const;
export type DeliveryMethod = (typeof DELIVERY_METHODS)[number];

export const checkoutSchema = contactsSchema
    .extend({
        paymentMethod: z.enum(PAYMENT_METHODS),
        deliveryMethod: z.enum(DELIVERY_METHODS),
        deliveryDate: z.string(),
        deliveryTimeSlot: z.string(),
        deliveryComment: z.string().trim().max(500),
        city: z.string().trim(),
        street: z.string().trim(),
        house: z.string().trim(),
        apartment: z.string().trim(),
    })
    .superRefine((values, ctx) => {
        if (values.deliveryMethod === "courier") {
            if (!values.city) {
                ctx.addIssue({
                    code: "custom",
                    path: ["city"],
                    message: "Укажите город",
                });
            }

            if (!values.street) {
                ctx.addIssue({
                    code: "custom",
                    path: ["street"],
                    message: "Укажите улицу",
                });
            }

            if (!values.house) {
                ctx.addIssue({
                    code: "custom",
                    path: ["house"],
                    message: "Укажите дом",
                });
            }

        }
        if (values.deliveryMethod === "courier" && !values.deliveryDate) {
            ctx.addIssue({
                code: "custom",
                path: ["deliveryDate"],
                message: "Выберите дату доставки",
            });
        }
    });

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;