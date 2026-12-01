export const fetchMeanings = async () => {
    const response = await fetch("/words.csv");
    const csvData = await response.text();
    const lines = csvData.split("\n");
    const allMeanings = lines
        .slice(1)
        .map((line) => line.split(",")[2]?.trim())
        .filter((meaning): meaning is string => Boolean(meaning));// 一行目はヘッダーなので除外
    const uniqueMeanings = Array.from(new Set(allMeanings)); // 重複を除外
    return uniqueMeanings;
};