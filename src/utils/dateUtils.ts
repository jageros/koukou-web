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

// utils/dateUtils.ts

// 检查是否为当前年份
export function isCurrentYear(year: number): boolean {
  return year === new Date().getFullYear();
}

// 获取当前年份已过去的完整月份数
export function getMonthsPassedInCurrentYear(): number {
  const now = new Date();
  const currentMonth = now.getMonth(); // 0-11 (0表示1月)
  const currentDay = now.getDate();
  
  // 如果当前月份不是1月，但今天日期小于等于1号，说明上个月还没完全结束
  // 更精确的做法是：如果今天日期小于当月1号（即今天还是1号），则减去1
  if (currentDay === 1) {
    return currentMonth; // 当前月份为1时返回0，表示还没有完整的月份
  }
  
  return currentMonth; // 例如：3月（索引2）表示已过去1月、2月，共2个月
}

// 获取当前年份已过去的天数（不包括今天）
export function getDaysPassedInCurrentYear(): number {
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 1); // 1月1日
  const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  
  // 计算两个日期之间的天数差
  const diffTime = Math.abs(yesterday.getTime() - startOfYear.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return diffDays + 1; // +1 因为从1月1日开始算第1天
}

// 获取闰年判断
export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

// 获取年份天数
export function getDaysInYear(year: number): number {
  return isLeapYear(year) ? 366 : 365;
}