const _isValidDate = (d: any) => {
  return !isNaN(d) && d instanceof Date;
};

export const isValidDate = (d: any) => {
  if (!_isValidDate(d)) return undefined;
  return d as Date;
};

export const getMonthName = (date: Date) => {
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  return monthNames[date.getMonth()];
};

export const getNumberTime = (date: Date) => {
  let hour = date.getHours() * 100;

  let time = date.getMinutes();

  return hour + time;
};

export const setNumberTime = (_date: Date, number: number) => {
  if (number > 24 * 100 + 59) return toMidnight(_date);

  let date = new Date(_date);
  number = number / 100;

  let [hours, minutes]: (string | undefined)[] = number.toString().split(".");

  if (!hours || hours.length <= 0) hours = "0";

  if (!minutes || minutes.length <= 0) minutes = "0";

  date.setHours(parseInt(hours), parseInt(minutes), 0, 0);

  return date;
};

export const isEarlyMorning = (date: Date) => {
  let hour = date.getHours();

  if (hour < 6) return true;

  return false;
};

export const isSameDay = (date1: Date, date2: Date) => {
  if (
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate() &&
    date1.getFullYear() === date2.getFullYear()
  )
    return true;

  return false;
};

/**
 * Returns a new instance of the same date just set to midnight
 */
export const toMidnight = (_date: Date) => {
  const date = new Date(_date);

  date.setHours(0, 0, 0);

  return date;
};

export const minusDay = (_date: Date, days: number = 1) => {
  const date = new Date(_date);

  date.setDate(date.getDate() - days);

  return date;
};

export const addDay = (_date: Date, days: number = 1) => {
  const date = new Date(_date);

  date.setDate(date.getDate() + days);

  return date;
};

export const toShortString = (_date: Date) => {
  let month = _date.getMonth() + 1;
  let date = _date.getDate();
  let year = _date.getFullYear();

  let string = `${month}/${date}/${year}`;

  return string;
};

export const toTimeString = (_date: Date) => {
  let hours = _date.getHours();
  let minutes = _date.getMinutes();

  const isAm = hours < 12;
  const ending = isAm ? "AM" : "PM";

  if (!isAm) hours -= 12;

  if (hours === 0) hours = 12;

  let string = `${hours}:${minutes.toString().padStart(2, "0")} ${ending}`;

  return string;
};
