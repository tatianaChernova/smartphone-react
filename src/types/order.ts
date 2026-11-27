// src/types/order.ts
import type { PaymentMethod } from "../schemas/checkoutSchema";

export interface OrderItem {
    productId: number;
    name: string;
    price: number;
    quantity: number;
    colorName?: string;
}

export interface Order {
    id: string;
    number: number;          // номер для пользователя
    createdAt: string;       // ISO
    items: OrderItem[];
    total: number;
    contacts: { name: string; phone: string; email: string };
    paymentMethod: PaymentMethod;
    pickupPoint: { id: number; name: string; address: string; workingHours: string };
    readyFrom: string;       // ISO, начало окна готовности заказа
    readyTo: string;         // ISO, конец окна
}

// то, что передаёт страница оформления; остальное проставляет createOrder
export type NewOrder = Omit<Order, "id" | "number" | "createdAt" | "readyFrom" | "readyTo">;