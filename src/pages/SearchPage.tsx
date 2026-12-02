// src/pages/SearchPage.tsx
import React, { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { useSearchData } from "../hooks/useSearchData";
import { searchProducts } from "../utils/searchProducts";
import { pluralize } from "../utils/pluralize";

import { PageTransition } from "../components/PageTransition";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { PageHeader } from "../components/PageHeader";
import { ProductGrid } from "../components/catalog/ProductGrid";
import { RecommendedProducts } from "../components/product/RecommendedProducts";

const catalogLinkClasses =
    "px-4 py-2.5 rounded-lg font-medium text-white transition-colors duration-300 bg-custom-primary hover:bg-custom-secondary";

const SearchPage: React.FC = () => {
    const [searchParams] = useSearchParams();
    const query = (searchParams.get("q") ?? "").trim();

    const { products, categories, loading } = useSearchData();
    const results = useMemo(
        () => searchProducts(products, categories, query),
        [products, categories, query]
    );

    let content: React.ReactNode;

    if (loading) {
        content = <p>Загрузка...</p>;
    } else if (!query) {
        content = (
            <div className="flex flex-col items-center gap-3 py-6 text-center">
                <p>Введите название товара в строку поиска</p>
                <Link to="/catalog" className={catalogLinkClasses}>
                    Перейти в каталог
                </Link>
            </div>
        );
    } else if (!results.length) {
        content = (
            <>
                <div className="flex flex-col items-center gap-3 py-6 text-center">
                    <p className="text-lg">По запросу «{query}» ничего не найдено</p>
                    <p className="text-custom-dark-grey">
                        Проверьте написание или поищите по бренду или модели
                    </p>
                    <Link to="/catalog" className={catalogLinkClasses}>
                        Перейти в каталог
                    </Link>
                </div>

                <RecommendedProducts className="mt-6 -mx-4 md:mx-0" />
            </>
        );
    } else {
        content = (
            <>
                <p className="mb-6 text-custom-dark-grey">
                    По запросу «{query}»: {results.length}{" "}
                    {pluralize(results.length, ["товар", "товара", "товаров"])}
                </p>
                <ProductGrid products={results} view="grid" />
            </>
        );
    }

    return (
        <PageTransition>
            <section>
                <div className="container">
                    <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "Поиск" }]} />
                    <PageHeader title="Поиск" />
                    {content}
                </div>
            </section>
        </PageTransition>
    );
};

export default SearchPage;