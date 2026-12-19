import { getReadingStats, getSiteStats } from "./posts";

export const formatWordCount = (totalWords: number) => {
  return totalWords < 1000
    ? totalWords
    : Math.round(totalWords / 100) / 10 + "k";
};

export const wordCount = (content: string) => {
  return formatWordCount(getReadingStats(content).words);
};

const changeHourMinuteStr = (_str: string) => {
  if (_str !== "0" && _str !== "" && _str !== null) {
    const str = Number(_str);
    return (
      (Math.floor(str / 60).toString().length < 2
        ? "0" + Math.floor(str / 60).toString()
        : Math.floor(str / 60).toString()) +
      ":" +
      ((str % 60).toString().length < 2
        ? "0" + (str % 60).toString()
        : (str % 60).toString())
    );
  } else {
    return "";
  }
};

export const formatReadingTime = (totalMinutes: number) => {
  return changeHourMinuteStr(Math.round(totalMinutes) + "");
};

export const readingTime = (content: string) => {
  return Math.round(getReadingStats(content).minutes);
};

export const totalCount = async () => {
  const { words } = await getSiteStats();
  return formatWordCount(words);
};

export const totalReadingTime = async () => {
  const { minutes } = await getSiteStats();
  return formatReadingTime(minutes);
};
