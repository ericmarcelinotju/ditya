import * as dayjs from 'dayjs';
import * as customParseFormat from 'dayjs/plugin/customParseFormat';
import * as duration from 'dayjs/plugin/duration';
import * as relativeTime from 'dayjs/plugin/relativeTime';
import * as dayjsBusinessTime from 'dayjs-business-time';

dayjs.extend(customParseFormat);
dayjs.extend(duration);
dayjs.extend(relativeTime);
dayjs.extend(dayjsBusinessTime);

export const toDate = (value: string, format = 'YYYY-MM-DDThh:mm:ss'): Date => {
  return dayjs(value, format).toDate();
};

export const toString = (value: Date, format = 'DD MMMM YYYY'): string => {
  return dayjs(value).format(format);
};

export const formatDuration = (value: number): string => {
  const seconds = dayjs.duration(value, 'seconds');
  const hours = seconds.asHours().toFixed(0);
  const minutes = seconds.asMinutes() % 60;
  return `${hours} Hours ${minutes} Minutes`;
};

export const isWeekend = (value = new Date()): boolean => {
  return dayjs(value).day() === 6 || dayjs(value).day() === 0;
};

export const setHolidays = (holidays: string[]) => {
  return dayjs.setHolidays(holidays);
};

export const isHoliday = (value = new Date()): boolean => {
  return dayjs(value).isHoliday();
};
