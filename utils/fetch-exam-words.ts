import { shuffle } from "./shuffle";
import { fetchWords } from "@/api/fetch-words";
import { WordWithChoice } from "@/types/types";
import { fetchMeanings } from "@/api/fetch-meanings";

export const fetchExamWords = async ({
    grade,
    step,
    isPromotion,
}: {
    grade: number;
    step: number;
    isPromotion: boolean;
}) => {
    let newExamWords: WordWithChoice[] = [];
    const [meanings, words] = await Promise.all([
        fetchMeanings(),
        fetchWords(grade, step, isPromotion),
    ]);
    newExamWords = words
        .map((word) => ({
            ...word,
            choice: shuffle([
                word.wordMeaning,
                ...shuffle(meanings)
                    .filter((meaning) => meaning !== word.wordMeaning)
                    .slice(0, 3),
            ]),
        }))

    return shuffle(newExamWords);
}