"use client"

import { useUserProgress } from "@/hooks/use-user-progress";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
    const router = useRouter();
    const { grade, step } = useParams();
    const { userProgress } = useUserProgress();

    useEffect(() => {
        if (!userProgress) return;

        if (userProgress.currentGrade > Number(grade)) {
            console.log("case1")
            router.push(`/dashboard/`);
            alert("접근할 수 없는 단계입니다.");
        }

        if (
            userProgress.currentGrade === Number(grade) &&
            userProgress.exp < Number(step) - 1
        ) {
            console.log("case2");
            router.push(`/dashboard/${grade}`);
            alert("접근할 수 없는 단계입니다.");
        }

        const regex = /^[1-9]$/;
        if (!regex.test(String(grade))) {
            console.log("case3")
            router.push(`/dashboard/`);
            alert("잘못된 접근입니다.");
        }
    }, [userProgress, grade, step]);

    console.log("userProgress", userProgress)
    return (
        <div>
            {children}
        </div>
    );
};

export default Layout;
