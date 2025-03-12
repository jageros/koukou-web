import dayjs from 'dayjs';

export const formatDateTime = (date: Date = new Date()): string => {
  return dayjs(date).format('YYYY-MM-DD HH:mm:ss');
};

export const getCurrentDate = (): string => {
  return dayjs().format('YYYY-MM-DD');
};

export const getCurrentMonth = (): string => {
  return dayjs().format('YYYY-MM');
};

export const getCurrentYear = (): string => {
  return dayjs().format('YYYY');
};

// Add timezone support
export const formatDateTimeWithZone = (date: Date = new Date()): string => {
  return dayjs(date).format('YYYY-MM-DD HH:mm:ss Z');
};

// Format for different locales
export const formatDateTimeLocale = (date: Date = new Date(), locale: string = 'zh-CN'): string => {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date);
};

// Get the number of days in a month
export const getDaysInMonth = (month: string): number => {
  return dayjs(month).daysInMonth();
};

// Get the first day of the month (0 = Sunday, 1 = Monday, etc.)
export const getFirstDayOfMonth = (month: string): number => {
  return dayjs(month).startOf('month').day();
};