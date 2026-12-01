// src/pages/ProfilePage.tsx
import React from "react";
import { NavLink, Outlet } from "react-router-dom";

import { useProfileStore } from "../store/profileStore";
import { getInitials } from "../utils/getInitials";

import { PageTransition } from "../components/PageTransition";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { PageHeader } from "../components/PageHeader";
import { ProfileIcon } from "../ui/icons/ProfileIcon";

const tabClasses = ({ isActive }: { isActive: boolean }) =>
    `px-4 py-3 border-b-2 -mb-px transition-colors ${
        isActive
            ? "border-custom-secondary text-black"
            : "border-transparent text-custom-dark-grey hover:text-black"
    }`;

const ProfileSummary: React.FC = () => {
    const name = useProfileStore((s) => s.name);
    const phone = useProfileStore((s) => s.phone);
    const email = useProfileStore((s) => s.email);

    const isEmpty = !name && !phone && !email;
    const initials = getInitials(name);

    return (
        <div className="mb-6 flex items-center gap-4 rounded-lg bg-custom-bg p-4 shadow-[1px_1px_20px_0_rgba(0,0,0,0.1)]">
            <div
                aria-hidden="true"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-custom-secondary text-xl text-white"
            >
                {initials || <ProfileIcon className="h-6 w-6" />}
            </div>

            <div className="min-w-0">
                {isEmpty ? (
                    <>
                        <div className="font-medium">Добро пожаловать!</div>
                        <div className="text-sm text-custom-dark-grey">
                            Заполните личные данные, и оформлять заказы станет быстрее
                        </div>
                    </>
                ) : (
                    <>
                        <div className="truncate text-lg font-medium">{name || "Без имени"}</div>
                        <div className="truncate text-sm text-custom-dark-grey">
                            {[phone, email].filter(Boolean).join(" · ")}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

const ProfilePage: React.FC = () => (
    <PageTransition>
        <section>
            <div className="container">
                <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "Личный кабинет" }]} />
                <PageHeader title="Личный кабинет" showBack={false} />

                <div className="max-w-3xl">
                    <ProfileSummary />

                    <nav
                        aria-label="Разделы личного кабинета"
                        className="mb-6 flex border-b border-custom-accent"
                    >
                        <NavLink to="/profile/orders" className={tabClasses}>
                            Заказы
                        </NavLink>
                        <NavLink to="/profile/data" className={tabClasses}>
                            Личные данные
                        </NavLink>
                    </nav>

                    <Outlet />
                </div>
            </div>
        </section>
    </PageTransition>
);

export default ProfilePage;