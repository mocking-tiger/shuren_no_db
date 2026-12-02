"use client"

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useUserProgress } from "@/providers/UserProgressProvider";

const Layout = ({ children }: { children: React.ReactNode }) => {
    const router = useRouter();
    const { grade, step } = useParams();
    const { userProgress } = useUserProgress();

    useEffect(() => {
        if (!userProgress) return;

        if (userProgress.currentGrade > Number(grade)) {
            router.push(`/dashboard/`);
            alert("접근할 수 없는 단계입니다.");
        }

        if (
            userProgress.currentGrade === Number(grade) &&
            userProgress.exp < Number(step) - 1
        ) {
            router.push(`/dashboard/${grade}`);
            alert("접근할 수 없는 단계입니다.");
        }

        const regex = /^[1-9]$/;
        if (!regex.test(String(grade))) {
            router.push(`/dashboard/`);
            alert("잘못된 접근입니다.");
        }
    }, [userProgress, grade, step, router]);

    return (
        <div>
            {children}
        </div>
    );
};

export default Layout;
