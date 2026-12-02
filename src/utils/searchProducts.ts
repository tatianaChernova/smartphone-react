// src/utils/searchProducts.ts
import type { ProductItem } from "../types/product";
import type { CategoryItem } from "../types/category";

// как люди пишут бренды по-русски; список можно дополнять
const SYNONYMS: Record<string, string> = {
    айфон: "iphone",
    айфоны: "iphone",
    эпл: "apple",
    самсунг: "samsung",
    хуавей: "huawei",
    хуавэй: "huawei",
    сяоми: "xiaomi",
    макбук: "macbook",
};

const normalize = (value: string) => value.toLowerCase().replace(/ё/g, "е");

const toWords = (value: string) =>
    normalize(value)
        .split(/[^\p{L}\p{N}]+/u)
        .filter(Boolean);

export function searchProducts(
    products: ProductItem[],
    categories: CategoryItem[],
    query: string
): ProductItem[] {
    const tokens = toWords(query).map((word) => SYNONYMS[word] ?? word);
    if (!tokens.length) return [];

    const categoryNames = new Map(categories.map((c) => [Number(c.id), c.name]));

    return products
        .map((product) => {
            const nameWords = toWords(product.name);
            const extraWords = toWords(
                [
                    product.attributes?.brand,
                    product.attributes?.storage && `${product.attributes.storage} гб`,
                    product.attributes?.ram && `${product.attributes.ram} гб`,
                    categoryNames.get(product.categoryId),
                ]
                    .filter(Boolean)
                    .join(" ")
            );

            let score = 0;

            for (const token of tokens) {
                if (nameWords.some((word) => word.startsWith(token))) score += 2;
                else if (extraWords.some((word) => word.startsWith(token))) score += 1;
                else return { product, score: 0 };   // одно из слов запроса не найдено
            }

            return { product, score };
        })
        .filter((item) => item.score > 0)
        .sort((a, b) => b.score - a.score)
        .map((item) => item.product);
}