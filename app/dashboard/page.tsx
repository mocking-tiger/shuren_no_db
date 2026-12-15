"use client";

import GradeBox from "./_components/GradeBox";
import LoadingComponent from "../components/ui/Loading";
import { useUserProgress } from "@/providers/UserProgressProvider";

const bgConfigs = [
    { url: "/images/bg/sprout.webp", positionClass: "bg-center" },
    { url: "/images/bg/bamboo.webp", positionClass: "bg-center" },
    { url: "/images/bg/sakura.webp", positionClass: "bg-center" },
    { url: "/images/bg/momiji.webp", positionClass: "bg-center" },
    { url: "/images/bg/susuki.webp", positionClass: "bg-[left_0%_top_50%]" },
    { url: "/images/bg/ume.webp", positionClass: "bg-center" },
    { url: "/images/bg/pine.webp", positionClass: "bg-center" },
    { url: "/images/bg/stone.webp", positionClass: "bg-center" },
    { url: "/images/bg/mountain.webp", positionClass: "bg-[left_0%_top_30%]" },
];

const DashboardPage = () => {
    const { userProgress } = useUserProgress();

    if (!userProgress) return <LoadingComponent />;

    return (
        <div className="px-4 md:px-32  2xl:w-[80%] 2xl:mx-auto py-4 md:py-16 flex flex-col gap-4 overflow-y-auto">
            {Array.from({ length: 9 }).map((_, index) => (
                <GradeBox
                    key={index}
                    grade={9 - index}
                    bg={bgConfigs[index].url}
                    positionClass={bgConfigs[index].positionClass}
                    isLocked={9 - index < userProgress.currentGrade}
                />
            ))}
        </div>
    )
}

export default DashboardPage
