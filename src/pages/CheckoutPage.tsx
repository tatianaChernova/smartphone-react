// src/pages/CheckoutPage.tsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { useForm, useWatch } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { checkoutSchema } from "../schemas/checkoutSchema";
import type { CheckoutFormValues } from "../schemas/checkoutSchema";

import { useCartDetails } from "../hooks/useCartDetails";
import { useSelectedPickupPoint } from "../hooks/useSelectedPickupPoint";

import { PageTransition } from "../components/PageTransition";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { PageHeader } from "../components/PageHeader";
import { DeliverySection } from "../components/checkout/DeliverySection";
import { ContactsSection } from "../components/checkout/ContactsSection";
import { PaymentSection } from "../components/checkout/PaymentSection";
import { CheckoutSummary } from "../components/checkout/CheckoutSummary";
import { CourierDetails } from "../components/checkout/CourierDetails";
import { CourierSchedule } from "../components/checkout/CourierSchedule";

import { createOrder } from "../api/orders";
import { useCartStore } from "../store/cartStore";
import { useProfileStore } from "../store/profileStore";
import { formatPickupAddress } from "../utils/formatPickupAddress";
import { DEFAULT_COURIER_TIME_SLOT } from "../utils/dates";
import type { OrderDelivery } from "../types/order";

const CheckoutPage: React.FC = () => {
    const profileName = useProfileStore((s) => s.name);
    const profilePhone = useProfileStore((s) => s.phone);
    const profileEmail = useProfileStore((s) => s.email);
    const setProfile = useProfileStore((s) => s.setProfile);
    const {
        control,
        handleSubmit,
        formState: { isSubmitting },
    } = useForm<CheckoutFormValues>({
        resolver: zodResolver(checkoutSchema),
        mode: "onSubmit",
        reValidateMode: "onChange",
        defaultValues: {
            name: profileName,
            phone: profilePhone,
            email: profileEmail,
            paymentMethod: "saved-card",
            deliveryMethod: "pickup",
            deliveryDate: "",
            deliveryTimeSlot: DEFAULT_COURIER_TIME_SLOT,
            deliveryComment: "",
            city: "",
            street: "",
            house: "",
            apartment: "",
        },
    });

    const deliveryMethod = useWatch({ control, name: "deliveryMethod" });

    const { lines, total, oldTotal } = useCartDetails();
    const { selected: pickupPoint } = useSelectedPickupPoint();

    const navigate = useNavigate();
    const clear = useCartStore((s) => s.clear);

    const hasDeliveryTarget = deliveryMethod === "courier" || !!pickupPoint;
    const canPay = !isSubmitting && hasDeliveryTarget && lines.length > 0;

    const onSubmit = async (values: CheckoutFormValues) => {
        let delivery: OrderDelivery;

        if (values.deliveryMethod === "courier") {
            const address = [
                values.city,
                values.street,
                `д. ${values.house}`,
                values.apartment && `кв. ${values.apartment}`,
            ]
                .filter(Boolean)
                .join(", ");
            delivery = {
                type: "courier", address, date: values.deliveryDate, timeSlot: values.deliveryTimeSlot,
                comment: values.deliveryComment || undefined,
            };
        } else {
            if (!pickupPoint) return;
            delivery = {
                type: "pickup",
                point: {
                    id: pickupPoint.id,
                    name: pickupPoint.name,
                    address: formatPickupAddress(pickupPoint),
                    workingHours: pickupPoint.workingHours,
                },
            };
        }

        const order = await createOrder({
            items: lines.map(({ product, color, quantity }) => ({
                productId: product.id,
                name: product.name,
                price: product.price,
                quantity,
                colorName: color?.name,
            })),
            total,
            contacts: { name: values.name, phone: values.phone, email: values.email },
            paymentMethod: values.paymentMethod,
            delivery,
        });

        clear();
        if (!profileName && !profilePhone && !profileEmail) {
            setProfile({ name: values.name, phone: values.phone, email: values.email });
        }
        navigate(`/order-success/${order.id}`, { replace: true });
    };

    return (
        <PageTransition>
            <section>
                <div className="container">
                    <Breadcrumbs
                        items={[
                            { label: "Главная", to: "/" },
                            { label: "Корзина", to: "/cart" },
                            { label: "Оформление заказа" },
                        ]}
                    />
                    <PageHeader title="Оформление заказа" />

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        noValidate
                        className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10"
                    >
                        <div className="flex w-full flex-1 flex-col gap-6 md:gap-8">
                            <DeliverySection control={control} />
                            <ContactsSection control={control} />
                            {deliveryMethod === "courier" && (
                                <>
                                    <CourierDetails control={control} />
                                    <CourierSchedule control={control} />
                                </>
                            )}
                            <PaymentSection control={control} />
                        </div>

                        <CheckoutSummary total={total} oldTotal={oldTotal} disabled={!canPay} />
                    </form>
                </div>
            </section>
        </PageTransition>
    );
};

export default CheckoutPage;