
import React from "react";

import type { Order } from "../../types/order";
import { formatDateRange } from "../../utils/dates";

interface Props {
    order: Order;
}

export const OrderDeliveryInfo: React.FC<Props> = ({ order }) => {
    if (order.delivery.type === "pickup") {
        return (
            <>
                <p>
                    Заказ будет готов:{" "}
                    <span className="font-medium text-custom-secondary">
                        {formatDateRange(order.dateFrom, order.dateTo)}
                    </span>
                </p>
                <p>Пункт выдачи: {order.delivery.point.address}</p>
                <p>Время работы: {order.delivery.point.workingHours}</p>
            </>
        );
    }

    return (
        <>
            <p>
                Доставка ожидается:{" "}
                <span className="font-medium text-custom-secondary">
                    {formatDateRange(order.dateFrom, order.dateTo)}
                </span>
            </p>
            <p>
                Время доставки:{" "}
                <span className="font-medium text-custom-secondary">
                    {order.delivery.timeSlot}
                </span>
            </p>
            <p>Адрес: {order.delivery.address}</p>

            {order.delivery.comment && (
                <p>Пожелания: {order.delivery.comment}</p>
            )}

            <p>Курьер позвонит вам за час до доставки</p>
        </>
    );
};
