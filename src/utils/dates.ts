// src/utils/dates.ts
const READY_MIN_BUSINESS_DAYS = 1;
const READY_MAX_BUSINESS_DAYS = 3;

export function addBusinessDays(from: Date, days: number): Date {
    const result = new Date(from);
    let added = 0;

    while (added < days) {
        result.setDate(result.getDate() + 1);
        const weekday = result.getDay();   // 0 вс, 6 сб
        if (weekday !== 0 && weekday !== 6) added++;
    }

    return result;
}

export function getPickupReadyWindow(createdAt: Date) {
    return {
        from: addBusinessDays(createdAt, READY_MIN_BUSINESS_DAYS),
        to: addBusinessDays(createdAt, READY_MAX_BUSINESS_DAYS),
    };
}

const dayMonth = new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long" });

export const formatDateRange = (from: string, to: string) =>
    dayMonth.formatRange(new Date(from), new Date(to));