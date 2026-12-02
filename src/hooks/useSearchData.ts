// src/hooks/useSearchData.ts
import { useEffect, useState } from "react";

import type { ProductItem } from "../types/product";
import type { CategoryItem } from "../types/category";
import { getProducts } from "../api/products";
import { getCategories } from "../api/categories";

export function useSearchData() {
    const [data, setData] = useState<{ products: ProductItem[]; categories: CategoryItem[] }>({
        products: [],
        categories: [],
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;

        Promise.all([getProducts(), getCategories()])
            .then(([products, categories]) => {
                if (!cancelled) setData({ products, categories });
            })
            .catch(console.error)
            .finally(() => {
                if (!cancelled) setLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, []);

    return { ...data, loading };
}