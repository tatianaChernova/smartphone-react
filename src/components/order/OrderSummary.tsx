
import React from "react";

import type { Order } from "../../types/order";
import { formatPrice } from "../../utils/formatPrice";

interface Props {
    order: Order;
}

export const OrderSummary: React.FC<Props> = ({ order }) => {
    return (
        <>
            <p>Сумма заказа: {formatPrice(order.total)} ₽</p>
            <p className="text-custom-dark-grey">
                Уведомление придёт на {order.contacts.email}
            </p>
        </>
    );
};
