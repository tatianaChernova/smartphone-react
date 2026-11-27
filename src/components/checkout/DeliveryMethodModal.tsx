
import React, { useState } from "react";
import type { DeliveryMethod } from "../../schemas/checkoutSchema";

import { Modal } from "../Modal";

const OPTIONS: { value: DeliveryMethod; label: string }[] = [
    { value: "pickup", label: "Самовывоз" },
    { value: "courier", label: "Курьер" },
];

interface ChoiceProps {
    initial: DeliveryMethod;
    onConfirm: (method: DeliveryMethod) => void;
}

const DeliveryMethodChoice: React.FC<ChoiceProps> = ({ initial, onConfirm }) => {
    const [draft, setDraft] = useState<DeliveryMethod>(initial);

    return (
        <div className="p-4 md:p-6">
            <h2 id="delivery-modal-title" className="mb-6 text-center text-xl">
                Способы доставки
            </h2>

            <div
                role="radiogroup"
                aria-labelledby="delivery-modal-title"
                className="mb-6 grid grid-cols-2 gap-3"
            >
                {OPTIONS.map(({ value, label }) => (
                    <label key={value} className="cursor-pointer">
                        <input
                            type="radio"
                            name="deliveryMethodChoice"
                            value={value}
                            checked={draft === value}
                            onChange={() => setDraft(value)}
                            className="peer sr-only"
                        />

                        <span className="flex h-13 items-center justify-between gap-3 rounded-lg border border-custom-dark-grey px-4 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-custom-primary">
                            {label}

                            <span
                                aria-hidden="true"
                                className={`h-3 w-3 shrink-0 rounded-full transition-colors ${draft === value
                                        ? "bg-custom-secondary"
                                        : "bg-custom-grey"
                                    }`}
                            />
                        </span>
                    </label>
                ))}
            </div>

            <button
                type="button"
                onClick={() => onConfirm(draft)}
                className="mx-auto block min-w-32 rounded-lg bg-custom-primary px-6 py-3 font-medium text-white transition-colors duration-300 hover:bg-custom-secondary"
            >
                Выбрать
            </button>
        </div>
    );
};

interface Props {
    isOpen: boolean;
    value: DeliveryMethod;
    onClose: () => void;
    onSelect: (method: DeliveryMethod) => void;
}

export const DeliveryMethodModal: React.FC<Props> = ({
    isOpen,
    value,
    onClose,
    onSelect,
}) => {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            labelledBy="delivery-modal-title"
            className="m-0 mt-38 w-full max-w-none rounded-lg bg-custom-bg p-0 backdrop:bg-black/25 md:m-auto md:max-w-md"
        >

            <DeliveryMethodChoice
                initial={value}
                onConfirm={(method) => {
                    onSelect(method);
                    onClose();
                }}
            />

        </Modal>
    );
};
