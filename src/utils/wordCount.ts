export const formatWordCount = (totalWords: number) => {
  return totalWords < 1000
    ? totalWords
    : Math.round(totalWords / 100) / 10 + "k";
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
