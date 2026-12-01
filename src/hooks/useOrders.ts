// src/hooks/useOrders.ts
import { useEffect, useState } from "react";
import type { Order } from "../types/order";
import { getOrders } from "../api/orders";

export function useOrders() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;

        getOrders().then((data) => {
            if (cancelled) return;
            setOrders(data);
            setLoading(false);
        });

        return () => {
            cancelled = true;
        };
    }, []);

    return { orders, loading };
}