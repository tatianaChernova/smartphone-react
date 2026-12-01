// src/components/checkout/TimeSlotModal.tsx
import React from "react";
import { Modal } from "../Modal";
import { COURIER_TIME_SLOTS } from "../../utils/dates";

interface Props {
    isOpen: boolean;
    value: string;
    onClose: () => void;
    onSelect: (slot: string) => void;
}

export const TimeSlotModal: React.FC<Props> = ({ isOpen, value, onClose, onSelect }) => (
    <Modal
        isOpen={isOpen}
        onClose={onClose}
        labelledBy="time-slot-title"
        className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-lg bg-custom-bg p-0 backdrop:bg-black/25"
    >
        <div className="p-4 md:p-6">
            <h2 id="time-slot-title" className="text-center text-xl">
                Время доставки
            </h2>

            <ul className="mt-4 flex flex-col gap-3">
                {COURIER_TIME_SLOTS.map((slot) => {
                    const isSelected = slot === value;

                    return (
                        <li key={slot}>
                            <button
                                type="button"
                                aria-pressed={isSelected}
                                onClick={() => {
                                    onSelect(slot);
                                    onClose();
                                }}
                                className={`w-full rounded-lg border border-custom-dark-grey p-4 text-left transition-colors ${
                                    isSelected
                                        ? "border-custom-accent bg-custom-accent"
                                        : "border-custom-dark-grey bg-transparent hover:border-custom-primary"
                                }`}
                            >
                                {slot}
                            </button>
                        </li>
                    );
                })}
            </ul>
        </div>
    </Modal>
);