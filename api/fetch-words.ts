import { Word } from "@/types/types";

export const fetchWords = async (grade: number, step: number, isPromotion: boolean) => {
    const response = await fetch("/words.csv");
    const csvData = await response.text();
    const lines = csvData.split("\n");
    const allWords: Word[] = lines.map((line, index) => {
        const [word, wordKana, wordMeaning, example, exampleKana, exampleMeaning, level] = line.split(",");
        return {
            id: index,
            word: word.trim(),
            wordKana: wordKana.trim(),
            wordMeaning: wordMeaning.trim(),
            example: example.trim(),
            exampleKana: exampleKana.trim(),
            exampleMeaning: exampleMeaning.trim(),
            level: Number(level.trim()),
        };
    }).slice(1);// 一行目はヘッダーなので除外
    const startIndex = ((9 - grade) * 3 + (step - 1)) * 9;

    return isPromotion
        ? allWords.slice((9 - grade) * 27, (9 - grade) * 27 + 27)
        : allWords.slice(startIndex, startIndex + 9);
};