// src/components/profile/OrdersList.tsx
import React from "react";
import { Link } from "react-router-dom";

import { useOrders } from "../../hooks/useOrders";
import { OrderCard } from "./OrderCard";

export const OrdersList: React.FC = () => {
    const { orders, loading } = useOrders();

    if (loading) {
        return <p>Загрузка...</p>;
    }

    if (!orders.length) {
        return (
            <div className="flex flex-col items-center gap-3 py-6 text-center">
                <p>У вас пока нет заказов</p>
                <Link
                    to="/catalog"
                    className="px-4 py-2.5 rounded-lg font-medium text-white transition-colors duration-300 bg-custom-primary hover:bg-custom-secondary"
                >
                    Перейти в каталог
                </Link>
            </div>
        );
    }

    return (
        <ul className="flex flex-col gap-4">
            {orders.map((order) => (
                <li key={order.id}>
                    <OrderCard order={order} />
                </li>
            ))}
        </ul>
    );
};