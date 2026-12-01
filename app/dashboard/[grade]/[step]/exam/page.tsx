"use client";

import LoadingComponent from "@/app/components/ui/Loading";
import WordListForExam from "../_components/WordListForExam";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { WordWithChoice } from "@/types/types";
import { fetchExamWords } from "@/utils/fetch-exam-words";
import { useUserProgress } from "@/providers/UserProgressProvider";

const ExamPage = () => {
  const { grade, step } = useParams();
  const { userProgress } = useUserProgress();
  const [examWords, setExamWords] = useState<WordWithChoice[]>([]);

  // 시험용 배열로 가공
  useEffect(() => {
    if (!userProgress) return;

    let isCurrent = true;

    fetchExamWords({
      grade: Number(grade),
      step: Number(step),
      isPromotion: false,
    })
      .then((words) => {
        if (isCurrent) setExamWords(words);
      })
      .catch((error) => {
        if (isCurrent) {
          console.error("시험 단어를 불러오지 못했습니다.", error);
        }
      });

    return () => {
      isCurrent = false;
    };
  }, [grade, step, userProgress]);

  if (!examWords.length || !userProgress) return <LoadingComponent />;

  return (
    <div className="h-[calc(100vh-64px)] flex justify-center items-center">
      <WordListForExam
        words={examWords}
        isPromotion={false}
      />
    </div>
  );
};

export default ExamPage;
