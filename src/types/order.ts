// src/types/order.ts
import type { PaymentMethod } from "../schemas/checkoutSchema";

export interface OrderItem {
    productId: number;
    name: string;
    price: number;
    quantity: number;
    colorName?: string;
}
export type OrderDelivery =
    | {
        type: "pickup";
        point: { id: number; name: string; address: string; workingHours: string };
    }
    | { type: "courier"; address: string; date: string; timeSlot: string; comment?: string  };

export interface Order {
    id: string;
    number: number;          // номер для пользователя
    createdAt: string;       // ISO
    items: OrderItem[];
    total: number;
    contacts: { name: string; phone: string; email: string };
    paymentMethod: PaymentMethod;
    delivery: OrderDelivery;
    dateFrom: string;
    dateTo: string;
}

export type NewOrder = Omit<Order, "id" | "number" | "createdAt" | "dateFrom" | "dateTo">;