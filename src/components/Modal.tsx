// src/components/Modal.tsx
import React, { useEffect, useRef } from "react";

interface Props {
    isOpen: boolean;
    onClose: () => void;
    labelledBy?: string;   // id заголовка внутри модалки
    className?: string;
    children: React.ReactNode;
}

export const Modal: React.FC<Props> = ({ isOpen, onClose, labelledBy, className = "", children }) => {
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
            aria-labelledby={labelledBy}
            onClose={onClose}   // срабатывает и по Esc
            onClick={(e) => {
                if (e.target === dialogRef.current) onClose();   // клик по затемнённому фону
            }}
            className={className}
        >
            {/* содержимое монтируется только пока окно открыто */}
            {isOpen && children}
        </dialog>
    );
};