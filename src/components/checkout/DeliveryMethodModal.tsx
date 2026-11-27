// src/components/checkout/DeliveryMethodModal.tsx
import React, { useEffect, useRef, useState } from "react";
import type { DeliveryMethod } from "../../schemas/checkoutSchema";

const OPTIONS: { value: DeliveryMethod; label: string }[] = [
    { value: "pickup", label: "Самовывоз" },
    { value: "courier", label: "Курьер" },
];

interface ChoiceProps {
    initial: DeliveryMethod;
    onConfirm: (method: DeliveryMethod) => void;
}

// монтируется при каждом открытии, поэтому черновик всегда стартует с текущего значения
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
                                className={`h-3 w-3 shrink-0 rounded-full transition-colors ${
                                    draft === value ? "bg-custom-secondary" : "bg-custom-grey"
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

export const DeliveryMethodModal: React.FC<Props> = ({ isOpen, value, onClose, onSelect }) => {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (isOpen && !dialog.open) dialog.showModal();
        if (!isOpen && dialog.open) dialog.close();
    }, [isOpen]);

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="delivery-modal-title"
            onClose={onClose}   // срабатывает и по Esc
            onClick={(e) => {
                if (e.target === dialogRef.current) onClose();   // клик по затемнённому фону
            }}
            className="m-0 mt-38 w-full max-w-none rounded-lg bg-custom-bg p-0 backdrop:bg-black/25 md:m-auto md:max-w-md"
        >
            {isOpen && (
                <DeliveryMethodChoice
                    initial={value}
                    onConfirm={(method) => {
                        onSelect(method);
                        onClose();
                    }}
                />
            )}
        </dialog>
    );
};