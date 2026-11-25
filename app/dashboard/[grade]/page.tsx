"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import Button from "@/app/components/ui/Button";
import LoadingComponent from "@/app/components/ui/Loading";
import { useParams, useRouter } from "next/navigation";
import { useUserProgress } from "@/hooks/use-user-progress";

const DashboardGradePage = () => {
  const router = useRouter();
  const { grade } = useParams();
  const { userProgress } = useUserProgress();

  if (!userProgress) return <LoadingComponent />;

  return (
    <div>
      <div className="px-4 md:px-32 2xl:w-[80%] 2xl:mx-auto py-4 md:py-16 flex flex-col gap-4 overflow-y-auto">
        {Array.from({ length: 3 }).map((_, index) => {
          const isLocked =
            userProgress.currentGrade >= Number(grade) &&
            userProgress.exp < index;
          return (
            <Link
              href={`/dashboard/${grade}/${index + 1}`}
              key={index}
              className={`${isLocked ? "pointer-events-none" : ""}`}
            >
              <div
                className={`w-full p-4 md:p-10 rounded-lg bg-white shadow-md md:hover:translate-x-[-15px] transition-transform duration-300 relative ${isLocked ? "opacity-60" : "opacity-100"
                  }`}
              >
                <h1 className="text-2xl md:text-4xl font-bold relative z-10 font-yuji">
                  第{index + 1}歩
                </h1>
                {(userProgress.currentGrade < Number(grade) ||
                  userProgress.currentGrade === Number(grade) && userProgress.exp >= index + 1) && (
                    <img
                      src={`/images/icon/sumi.svg`}
                      alt="sumi-icon"
                      className="w-10 h-10 absolute top-2 right-2"
                    />
                  )}
              </div>
            </Link>
          );
        })}
        {Number(grade) === userProgress.currentGrade && userProgress.exp === 3 && (
          <Button
            type="button"
            className="bg-blue-500 hover:bg-blue-600 text-white"
            onClick={() => { router.push(`/dashboard/${grade}/3/exam-promotion`) }}
          >승급시험
          </Button>
        )}
      </div>
    </div>
  );
};

export default DashboardGradePage;
