
import React from "react";
import { Link, useParams } from "react-router-dom";

import { useOrder } from "../hooks/useOrder";

import { PageTransition } from "../components/PageTransition";
import { OrderDeliveryInfo } from "../components/order/OrderDeliveryInfo";
import { OrderSummary } from "../components/order/OrderSummary";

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
                <Link
                    to="/catalog"
                    className="block w-full max-w-72 py-3 rounded-lg text-center text-white font-medium transition-colors duration-300 bg-custom-primary hover:bg-custom-secondary"
                >
                    Перейти в каталог
                </Link>
                <Link
                    to="/profile/orders"
                    className="px-4 py-2.5 rounded-lg font-medium border border-custom-primary text-custom-primary transition-colors duration-300 hover:bg-custom-primary hover:text-white w-full sm:w-fit"
                >
                    Мои заказы
                </Link>
            </div>
        );
    }

    return (
        <PageTransition>
            <section>
                <div className="container">
                    <div className="flex flex-col items-center justify-center">
                        <h1 className="text-xl font-medium">
                            Заказ №{order.number} оформлен!
                        </h1>

                        <div className="mt-6 w-58 md:w-120 max-w-full">
                            <img
                                src="/images/order-success.webp"
                                alt=""
                                className="w-full h-full object-contain"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <OrderDeliveryInfo order={order} />
                            <OrderSummary order={order} />
                        </div>

                        <div className="mt-5 w-full flex gap-4 items-center justify-center flex-col sm:flex-row">
                            <Link
                                to="/catalog"
                                className="block w-full max-w-72 py-3 rounded-lg text-center text-white font-medium transition-colors duration-300 bg-custom-primary hover:bg-custom-secondary"
                            >
                                Перейти в каталог
                            </Link>
                            <Link
                                to="/profile/orders"
                                className="px-4 py-2.5 rounded-lg font-medium border border-custom-primary text-custom-primary transition-colors duration-300 hover:bg-custom-primary hover:text-white w-full sm:w-fit"
                            >
                                Мои заказы
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </PageTransition>
    );
};

export default OrderSuccessPage;