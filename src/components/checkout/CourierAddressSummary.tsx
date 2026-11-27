// src/components/checkout/CourierAddressSummary.tsx

import React from "react";
import { useWatch } from "react-hook-form";
import type { Control } from "react-hook-form";

import type { CheckoutFormValues } from "../../schemas/checkoutSchema";

interface Props {
    control: Control<CheckoutFormValues>;
}

export const CourierAddressSummary: React.FC<Props> = ({
    control,
}) => {
    const values = useWatch({ control });

    const address = [
        values.city && `г. ${values.city}`,
        values.street,
        values.house && `д. ${values.house}`,
        values.apartment && `кв. ${values.apartment}`,
    ]
        .filter(Boolean)
        .join(", ");

    const recipient = [values.name, values.phone, values.email]
        .filter(Boolean)
        .join(", ");

    return (
        <div className="flex justify-between items-center gap-4 border-t border-custom-secondary p-4">
            <div className="pr-10 space-y-1">
                <p className="text-sm font-semibold">Адрес доставки:</p>
                <p className="text-sm text-gray-600">{address}</p>

                <p className="text-sm font-semibold">Получатель:</p>
                <p className="text-sm text-gray-600">{recipient}</p>
            </div>

           
        </div>
    );
};
