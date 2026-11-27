// src/hooks/useOrder.ts
import { useEffect, useState } from "react";
import type { Order } from "../types/order";
import { getOrder } from "../api/orders";

export function useOrder(id: string | undefined) {
    const [order, setOrder] = useState<Order | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;

        getOrder(id ?? "").then((data) => {
            if (cancelled) return;
            setOrder(data);
            setLoading(false);
        });

        return () => {
            cancelled = true;
        };
    }, [id]);

    return { order, loading };
}