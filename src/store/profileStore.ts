// src/store/profileStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ProfileData {
    name: string;
    phone: string;
    email: string;
}

interface ProfileState extends ProfileData {
    setProfile: (data: ProfileData) => void;
}

export const useProfileStore = create<ProfileState>()(
    persist(
        (set) => ({
            name: "",
            phone: "",
            email: "",
            setProfile: (data) => set(data),
        }),
        { name: "profile-storage" }
    )
);