
// src/components/checkout/CourierDetails.tsx
import React from "react";
import type { Control } from "react-hook-form";

import type { CheckoutFormValues } from "../../schemas/checkoutSchema";
import { FormTextField } from "./FormTextField";

interface Props {
    control: Control<CheckoutFormValues>;
}

export const CourierDetails: React.FC<Props> = ({ control }) => (
    <section className="flex flex-col gap-2 md:gap-4">
        <h2 className="text-center text-xl">Адрес доставки</h2>
        <div className="space-y-4">        
                <FormTextField
                    control={control}
                    name="city"
                    label="Город *"
                    autoComplete="address-level2"
                />

                <FormTextField
                    control={control}
                    name="street"
                    label="Улица *"
                    autoComplete="street-address"
                />
      
            <div className="grid grid-cols-2 gap-4">
                <FormTextField
                    control={control}
                    name="house"
                    label="Дом *"
                    autoComplete="address-line2"
                />

                <FormTextField
                    control={control}
                    name="apartment"
                    label="Квартира"
                />
            </div>
        </div>
    </section>

);
