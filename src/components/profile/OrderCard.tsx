// src/components/profile/OrderCard.tsx
import React from "react";

import type { Order } from "../../types/order";
import { PAYMENT_LABELS } from "../../api/paymentMethods";
import { formatDateRange, formatLongDate } from "../../utils/dates";
import { formatPrice } from "../../utils/formatPrice";

import { BackIcon } from "../../ui/icons/BackIcon";

interface Props {
    order: Order;
}

export const OrderCard: React.FC<Props> = ({ order }) => {
    const { delivery } = order;
    const dates = formatDateRange(order.dateFrom, order.dateTo);

    return (
        <details className="group rounded-lg border border-custom-accent">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 [&::-webkit-details-marker]:hidden">
                <div className="min-w-0">
                    <div className="font-medium">Заказ №{order.number}</div>
                    <div className="text-sm text-custom-dark-grey">{formatLongDate(order.createdAt)}</div>
                </div>

                <div className="flex items-center gap-3">
                    <span className="font-medium whitespace-nowrap">{formatPrice(order.total)} ₽</span>
                    <BackIcon className="h-4 w-2.5 -rotate-90 transition-transform group-open:rotate-90" />
                </div>
            </summary>

            <div className="flex flex-col gap-4 border-t border-custom-accent p-4 text-sm">
                <ul className="flex flex-col gap-2">
                    {order.items.map((item, index) => (
                        <li key={`${item.productId}-${index}`} className="flex justify-between gap-4">
                            <span>
                                {item.name}
                                {item.colorName && `, ${item.colorName}`} × {item.quantity}
                            </span>
                            <span className="whitespace-nowrap">
                                {formatPrice(item.price * item.quantity)} ₽
                            </span>
                        </li>
                    ))}
                </ul>

                {delivery.type === "pickup" ? (
                    <div className="flex flex-col gap-1">
                        <div className="font-medium">Самовывоз</div>
                        <div>{delivery.point.address}</div>
                        <div className="text-custom-dark-grey">Время работы: {delivery.point.workingHours}</div>
                        <div className="text-custom-dark-grey">Будет готов: {dates}</div>
                    </div>
                ) : (
                    <div className="flex flex-col gap-1">
                        <div className="font-medium">Курьер</div>
                        <div>{delivery.address}</div>
                        <div className="text-custom-dark-grey">
                            Доставка: {dates}, {delivery.timeSlot}
                        </div>
                        {delivery.comment && (
                            <div className="text-custom-dark-grey">Пожелания: {delivery.comment}</div>
                        )}
                    </div>
                )}

                <div className="text-custom-dark-grey">Оплата: {PAYMENT_LABELS[order.paymentMethod]}</div>
            </div>
        </details>
    );
};