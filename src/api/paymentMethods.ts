// src/api/paymentMethods.ts
import type { PaymentMethod } from "../schemas/checkoutSchema";
export interface SavedCard {
    last4: string;
    color: string;
    logo?: string;
}

export const SAVED_CARD: SavedCard = {
    last4: "1122",
    color: "#EDB91C",
};



export const PAYMENT_LABELS: Record<PaymentMethod, string> = {
    "saved-card": "Банковская карта",
    sbp: "СБП",
    "new-card": "Новая карта",
};