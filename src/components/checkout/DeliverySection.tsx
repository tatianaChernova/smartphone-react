// src/components/checkout/DeliverySection.tsx
import React, { useState } from "react";
import { useController, useWatch } from "react-hook-form";
import type { Control } from "react-hook-form";

import type { CheckoutFormValues } from "../../schemas/checkoutSchema";

import { DeliveryMethodModal } from "./DeliveryMethodModal";
import { PickupDetails } from "./PickupDetails";
import { CourierAddressSummary } from "./CourierAddressSummary";

import { BackIcon } from "../../ui/icons/BackIcon";

const TITLES = { pickup: "Самовывоз", courier: "Курьер" } as const;

interface Props {
    control: Control<CheckoutFormValues>;
}

export const DeliverySection: React.FC<Props> = ({ control }) => {
    const { field } = useController({ control, name: "deliveryMethod" });
    const [isModalOpen, setIsModalOpen] = useState(true);   // открывается сразу при входе на страницу

    const fields = useWatch({
        control,
        name: ["city", "street", "house", "apartment", "name", "phone"],
    });

    const hasAnyData = fields.some((value) => Boolean(value?.trim()));

    return (
        <div className="rounded-lg border border-custom-secondary">
            <div className="flex items-center justify-between  px-4 py-3">
                <h2 className="text-xl">{TITLES[field.value]}</h2>
                <button
                    type="button"
                    aria-label="Изменить способ доставки"
                    onClick={() => setIsModalOpen(true)}
                    className="-m-2 p-2"
                >
                    <BackIcon className="h-6 w-4 rotate-180" />
                </button>
            </div>

            {field.value === "pickup" ? (<PickupDetails />) : (hasAnyData && <CourierAddressSummary control={control} />)}

            <DeliveryMethodModal
                isOpen={isModalOpen}
                value={field.value}
                onClose={() => setIsModalOpen(false)}
                onSelect={field.onChange}
            />
        </div>
    );
};