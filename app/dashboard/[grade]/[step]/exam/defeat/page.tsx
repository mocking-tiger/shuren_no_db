"use client";

import Link from "next/link";
import Button from "@/app/components/ui/Button";
import { useParams } from "next/navigation";

const DefeatPage = () => {
  const { grade, step } = useParams();

  return (
    <div className="flex flex-col justify-center items-center h-[calc(100vh-64px)]">
      <h1 className="text-[120px] md:text-[160px] font-bold font-yuji">敗北</h1>
      <div className="flex gap-4">
        <Button type="button" className="w-20! bg-white text-black!"
          onClick={() => window.location.href = `/dashboard/${grade}/${step}/exam`}>
          재도전
        </Button>
        <Button type="button" className="w-20! bg-white text-black!"
          onClick={() => window.location.href = "/dashboard"}>
          메인으로
        </Button>
      </div>
    </div>
  );
};

export default DefeatPage;
