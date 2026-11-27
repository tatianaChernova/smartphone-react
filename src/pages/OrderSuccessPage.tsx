// src/pages/OrderSuccessPage.tsx
import React from "react";
import { Link, useParams } from "react-router-dom";

import { useOrder } from "../hooks/useOrder";
import { formatDateRange } from "../utils/dates";
import { formatPrice } from "../utils/formatPrice";

import { PageTransition } from "../components/PageTransition";

const catalogLinkClasses =
    "px-4 py-2.5 rounded-lg font-medium text-white transition-colors duration-300 bg-custom-primary hover:bg-custom-secondary w-full sm:w-fit";

const OrderSuccessPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { order, loading } = useOrder(id);

    if (loading) {
        return <div className="container py-10">Загрузка...</div>;
    }

    if (!order) {
        return (
            <div className="container py-10 flex flex-col items-center gap-4 text-center">
                <p>Заказ не найден</p>
                <Link to="/catalog" className={catalogLinkClasses}>
                    Перейти в каталог
                </Link>
            </div>
        );
    }

    return (
        <PageTransition>
            <section>
                <div className="container">
                    <div className="flex flex-col items-center justify-center text-center">
                        <h1 className="text-xl font-medium">Заказ №{order.number} оформлен!</h1>

                        <div className="w-68 md:w-120 max-w-full">
                            <img
                                src="/images/order-success.webp"
                                alt=""
                                className="w-full h-full object-contain"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <p>
                                Заказ будет готов:{" "}
                                <span className="font-medium text-custom-secondary">
                                    {formatDateRange(order.readyFrom, order.readyTo)}
                                </span>
                            </p>
                            <p>Пункт выдачи: {order.pickupPoint.address}</p>
                            <p>Время работы: {order.pickupPoint.workingHours}</p>
                            <p>Сумма заказа: {formatPrice(order.total)} ₽</p>
                            <p className="text-custom-dark-grey">
                                Уведомление придёт на {order.contacts.email}
                            </p>
                        </div>

                        <div className="mt-5 w-full flex gap-4 items-center justify-center flex-col sm:flex-row">
                            <Link to="/catalog" className={catalogLinkClasses}>
                                Перейти в каталог
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </PageTransition>
    );
};

export default OrderSuccessPage;