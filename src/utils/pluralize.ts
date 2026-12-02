// src/utils/pluralize.ts
const rules = new Intl.PluralRules("ru");

// pluralize(1, ["товар", "товара", "товаров"]) -> "товар"
export function pluralize(count: number, forms: [string, string, string]): string {
    const rule = rules.select(count);
    return rule === "one" ? forms[0] : rule === "few" ? forms[1] : forms[2];
}