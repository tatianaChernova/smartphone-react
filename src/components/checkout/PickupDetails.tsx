// src/components/checkout/PickupDetails.tsx
import React, { useState } from "react";

import { useSelectedPickupPoint } from "../../hooks/useSelectedPickupPoint";
import { useCheckoutStore } from "../../store/checkoutStore";
import { formatPickupAddress } from "../../utils/formatPickupAddress";

import { PickupPointModal } from "./PickupPointModal";
import { EditIcon } from "../../ui/icons/EditIcon";

export const PickupDetails: React.FC = () => {
    const { points, loading, selected } = useSelectedPickupPoint();
    const setPickupPoint = useCheckoutStore((s) => s.setPickupPoint);
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <div className="p-4 flex items-start justify-between gap-4 border-t border-custom-secondary">
                <div>
                    <div className="mb-2 text-sm font-medium">Адрес пункта выдачи:</div>
                    <div className="text-sm text-custom-dark-grey">
                        {selected
                            ? formatPickupAddress(selected)
                            : loading
                                ? "Загрузка..."
                                : "Пункт не выбран"}
                    </div>
                    {selected && (
                        <div className="mt-1 text-xs text-custom-grey">{selected.workingHours}</div>
                    )}
                </div>

                <button
                    type="button"
                    aria-label="Выбрать пункт выдачи"
                    onClick={() => setIsModalOpen(true)}
                    className="shrink-0 text-custom-dark-grey hover:text-custom-secondary transition-colors"
                >
                    <EditIcon className="w-9 h-9" />
                </button>
            </div>

            <PickupPointModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                points={points}
                selectedId={selected?.id ?? null}
                onSelect={setPickupPoint}
            />
        </>
    );
};