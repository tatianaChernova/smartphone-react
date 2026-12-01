// src/utils/dates.ts
const READY_MIN_BUSINESS_DAYS = 1;
const READY_MAX_BUSINESS_DAYS = 3;
const COURIER_MIN_BUSINESS_DAYS = 2;
const COURIER_MAX_BUSINESS_DAYS = 5;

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

export const formatDateRange = (from: string, to: string) => {
    const format = new Intl.DateTimeFormat("ru-RU", {
        day: "2-digit",
        month: "2-digit",
    });

    const fromDate = new Date(from);
    const toDate = new Date(to);

    if (fromDate.toDateString() === toDate.toDateString()) {
        return format.format(fromDate);
    }

    return `${format.format(fromDate)} - ${format.format(toDate)}`;
};

export const COURIER_TIME_SLOTS = [
    "10:00 - 13:00",
    "13:00 - 16:00",
    "16:00 - 19:00",
    "19:00 - 22:00",
] as const;

export const DEFAULT_COURIER_TIME_SLOT = COURIER_TIME_SLOTS[1];

export function getCourierDeliveryWindow(createdAt: Date) {
    return {
        from: addBusinessDays(createdAt, COURIER_MIN_BUSINESS_DAYS),
        to: addBusinessDays(createdAt, COURIER_MAX_BUSINESS_DAYS),
    };
}

const dayMonthNumeric = new Intl.DateTimeFormat("ru-RU", { day: "2-digit", month: "2-digit" });
const weekdayShort = new Intl.DateTimeFormat("ru-RU", { weekday: "short" });

export const formatDeliveryDate = (date: Date) =>
    `${dayMonthNumeric.format(date)}, ${weekdayShort.format(date)}`;

export function getCourierDeliveryDates(createdAt: Date): Date[] {
    const { from, to } = getCourierDeliveryWindow(createdAt);
    const dates: Date[] = [];

    const current = new Date(from);

    while (current <= to) {
        dates.push(new Date(current));
        current.setDate(current.getDate() + 1);
    }

    return dates;
}

export const formatDateForOrder = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

const longDate = new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", year: "numeric" });

export const formatLongDate = (iso: string) => longDate.format(new Date(iso));