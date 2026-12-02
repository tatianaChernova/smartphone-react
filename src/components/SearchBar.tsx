// src/components/SearchBar.tsx
import React, { useRef, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

import { SearchIcon } from "../ui/icons/SearchIcon";

const SearchForm: React.FC<{ initialValue: string }> = ({ initialValue }) => {
    const navigate = useNavigate();
    const inputRef = useRef<HTMLInputElement>(null);
    const [value, setValue] = useState(initialValue);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const query = value.trim();
        if (!query) return;

        navigate(`/search?q=${encodeURIComponent(query)}`);
        inputRef.current?.blur();   // на телефоне убирает клавиатуру
    };

    return (
        <form
            role="search"
            onSubmit={handleSubmit}
            className="w-full h-10 flex flex-1 items-center bg-[#DEDEDE] rounded-lg overflow-hidden"
        >
            <button type="submit" aria-label="Найти" className="pl-4">
                <SearchIcon className="w-5 h-5 text-[#454545]" />
            </button>

            <input
                ref={inputRef}
                type="search"
                name="q"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Поиск товаров..."
                aria-label="Поиск товаров"
                autoComplete="off"
                enterKeyHint="search"
                className="flex-1 px-4 py-2 bg-[#DEDEDE] text-gray-900 outline-none"
            />
        </form>
    );
};

export const SearchBar: React.FC = () => {
    const { pathname } = useLocation();
    const [searchParams] = useSearchParams();

    const urlQuery = pathname === "/search" ? (searchParams.get("q") ?? "") : "";

    return <SearchForm key={urlQuery} initialValue={urlQuery} />;
};