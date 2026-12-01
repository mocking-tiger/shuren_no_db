"use client";

import Link from "next/link";
import Button from "@/app/components/ui/Button";
import LoadingComponent from "@/app/components/ui/Loading";
import ProgressBar from "@/app/dashboard/_components/ProgressBar";
import { useParams, useRouter } from "next/navigation";
import { useUserProgress } from "@/providers/UserProgressProvider";


const VictoryPage = () => {
  const router = useRouter();
  const { userProgress } = useUserProgress();
  const { grade, step } = useParams();

  const handleSetPromotionExam = async () => {
    if (!userProgress) return;

    router.push(`/dashboard/${grade}/3/exam-promotion`);
  }

  if (!userProgress) return <LoadingComponent />;

  return (
    <div className="flex flex-col justify-center items-center h-[calc(100vh-64px)]">
      <h1 className="text-[120px] md:text-[160px] font-bold font-yuji">勝利</h1>
      <div className="flex gap-4">
        {sessionStorage.getItem("isPromotion") === "false" && (
          <Link
            href={Number(step) === 3
              ? `/dashboard/${Number(grade) - 1}/1`
              : `/dashboard/${grade}/${Number(step) + 1}`}
          >
            <Button type="button" className="w-20! bg-white text-black!">
              다음단계
            </Button>
          </Link>
        )}
        <Link href="/dashboard">
          <Button type="button" className="w-20! bg-white text-black!">
            메인으로
          </Button>
        </Link>
      </div>
      {userProgress.exp !== 0 && <ProgressBar
        userProgress={userProgress}
        isPlayAnimation={true}
      />}
      {userProgress.exp === 0 &&
        userProgress.currentGrade === Number(grade) - 1 && (
          <>
            <h2 className="mt-4 text-2xl md:text-4xl font-bold">
              승급을 축하합니다!
            </h2>
            <h3 className="mt-2 text-xl md:text-2xl font-bold">
              {userProgress.isMaster
                ? "모든 단계를 클리어했고 축하하고 동사,명사편을 기대해달라는 메세지"
                : `${grade}급 => ${Number(grade) - 1}급`}
            </h3>
          </>
        )}
      {userProgress.currentGrade === Number(grade) &&
        userProgress.exp === 3 && (
          <Button
            type="button"
            className="w-20! mt-4"
            onClick={handleSetPromotionExam}
          >
            승급시험
          </Button>
        )}
    </div>
  );
};

export default VictoryPage;
