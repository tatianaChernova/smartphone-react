// src/api/orders.ts
import type { NewOrder, Order } from "../types/order";
import { getPickupReadyWindow } from "../utils/dates";

const STORAGE_KEY = "orders";
const FIRST_ORDER_NUMBER = 1001;

const generateId = (): string =>
    globalThis.crypto?.randomUUID?.() ??
    `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;

function readOrders(): Order[] {
    try {
        const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
        return Array.isArray(parsed) ? (parsed as Order[]) : [];
    } catch {
        return [];
    }
}

const getNextOrderNumber = (orders: Order[]): number =>
    orders.reduce((max, order) => Math.max(max, order.number), FIRST_ORDER_NUMBER - 1) + 1;

export async function createOrder(draft: NewOrder): Promise<Order> {
    const orders = readOrders();
    const createdAt = new Date();

    let from: Date;
    let to: Date;

    if (draft.delivery.type === "courier") {
        from = new Date(`${draft.delivery.date}T00:00:00`);
        to = from;
    } else {
        const window = getPickupReadyWindow(createdAt);
        from = window.from;
        to = window.to;
    }

    const order: Order = {
        ...draft,
        id: generateId(),
        number: getNextOrderNumber(orders),
        createdAt: createdAt.toISOString(),
        dateFrom: from.toISOString(),
        dateTo: to.toISOString(),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify([...orders, order]));
    return order;
}

export async function getOrder(id: string): Promise<Order | null> {
    return readOrders().find((order) => order.id === id) ?? null;
}

export async function getOrders(): Promise<Order[]> {
    return [...readOrders()].sort((a, b) => b.number - a.number);
}