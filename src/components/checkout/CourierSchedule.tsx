// src/components/checkout/CourierSchedule.tsx
import React, { useId, useState } from "react";
import { useController } from "react-hook-form";
import type { Control } from "react-hook-form";

import type { CheckoutFormValues } from "../../schemas/checkoutSchema";
import { formatDeliveryDate, formatDateForOrder, getCourierDeliveryDates } from "../../utils/dates";

import { TimeSlotModal } from "./TimeSlotModal";
import { BackIcon } from "../../ui/icons/BackIcon";

interface Props {
    control: Control<CheckoutFormValues>;
}

const chipClasses =
    "flex h-13 items-center rounded-lg border px-4";

export const CourierSchedule: React.FC<Props> = ({ control }) => {
    const { field: slot } = useController({ control, name: "deliveryTimeSlot" });
    const { field: comment } = useController({ control, name: "deliveryComment" });
    const { field: deliveryDate, fieldState: dateState } = useController({
        control,
        name: "deliveryDate",
    });
    const [availableDates] = useState(() =>
        getCourierDeliveryDates(new Date())
    );
    const [isSlotModalOpen, setIsSlotModalOpen] = useState(false);

    const commentId = useId();



    return (
        <div className="flex flex-col gap-4">
            <h2 className="text-center text-xl">Данные по доставке</h2>

            <div>
                <div className="mb-3">Дата доставки</div>

                <div className="flex flex-wrap gap-3">
                    {availableDates.map((date) => {
                        const value = formatDateForOrder(date);
                        const isSelected = deliveryDate.value === value;

                        return (
                            <button
                                key={value}
                                type="button"
                                onClick={() => deliveryDate.onChange(value)}
                                aria-pressed={isSelected}
                                className={`${chipClasses} justify-center ${isSelected
                                        ? "border-custom-accent bg-custom-accent"
                                        : "border-custom-dark-grey bg-transparent hover:border-custom-primary"
                                    }`}
                            >
                                {formatDeliveryDate(date)}
                            </button>
                        );
                    })}
                </div>

                {dateState.error && (
                    <p className="mt-2 text-sm text-red-500">
                        {dateState.error.message}
                    </p>
                )}
            </div>

            <div>
                <div className="mb-3">Время</div>
                <button
                    type="button"
                    onClick={() => setIsSlotModalOpen(true)}
                    aria-label={`Время доставки: ${slot.value}. Изменить`}
                    className={`${chipClasses} w-40 border-custom-accent bg-custom-accent justify-between text-left`}
                >
                    <span>{slot.value}</span>
                    <BackIcon className="h-5 w-3 rotate-180" />
                </button>
            </div>

            <div>
                <label htmlFor={commentId} className="mb-3 block">
                    Пожелания к доставке
                </label>
                <textarea
                    id={commentId}
                    name={comment.name}
                    value={comment.value}
                    onChange={comment.onChange}
                    onBlur={comment.onBlur}
                    maxLength={500}
                    placeholder="Сообщение"
                    className="h-36 w-full resize-none rounded-lg border border-custom-dark-grey bg-transparent p-4 outline-none placeholder:text-custom-grey focus:ring-1 focus:ring-black"
                />
            </div>

            <TimeSlotModal
                isOpen={isSlotModalOpen}
                value={slot.value}
                onClose={() => setIsSlotModalOpen(false)}
                onSelect={slot.onChange}
            />
        </div>
    );
};