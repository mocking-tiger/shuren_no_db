"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";
import { UserProgress } from "@/types/types";

type UserProgressContextValue = {
    userProgress: UserProgress | null;
    updateUserProgress: (progress: UserProgress) => void;
};

const UserProgressContext =
    createContext<UserProgressContextValue | undefined>(undefined);

export function UserProgressProvider({ children }: { children: ReactNode }) {
    const [userProgress, setUserProgress] = useState<UserProgress | null>(null);

    useEffect(() => {
        const savedProgress = localStorage.getItem("userProgress");

        if (savedProgress) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setUserProgress(JSON.parse(savedProgress));
            return;
        }

        const initialProgress: UserProgress = {
            currentGrade: 9,
            exp: 0,
            isMaster: false,
        };

        setUserProgress(initialProgress);
        localStorage.setItem("userProgress", JSON.stringify(initialProgress));
    }, []);

    const updateUserProgress = (progress: UserProgress) => {
        setUserProgress(progress);
        localStorage.setItem("userProgress", JSON.stringify(progress));
    };

    return (
        <UserProgressContext.Provider value={{ userProgress, updateUserProgress }}>
            {children}
        </UserProgressContext.Provider>
    );
}

export function useUserProgress() {
    const context = useContext(UserProgressContext);

    if (!context) {
        throw new Error("useUserProgress must be used within UserProgressProvider");
    }

    return context;
}