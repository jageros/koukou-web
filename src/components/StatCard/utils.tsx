import { StatCardColor } from './types';

export const getColorClasses = (color: StatCardColor) => {
  const classes = {
    purple: {
      bgClass: 'bg-purple-50 dark:bg-purple-900/20',
      borderClass: 'border-l-purple-500',
      textClass: 'text-purple-700 dark:text-purple-300',
      iconBgClass: 'bg-purple-100 dark:bg-purple-800',
    },
    blue: {
      bgClass: 'bg-blue-50 dark:bg-blue-900/20',
      borderClass: 'border-l-blue-500',
      textClass: 'text-blue-700 dark:text-blue-300',
      iconBgClass: 'bg-blue-100 dark:bg-blue-800',
    },
    green: {
      bgClass: 'bg-green-50 dark:bg-green-900/20',
      borderClass: 'border-l-green-500',
      textClass: 'text-green-700 dark:text-green-300',
      iconBgClass: 'bg-green-100 dark:bg-green-800',
    },
    orange: {
      bgClass: 'bg-orange-50 dark:bg-orange-900/20',
      borderClass: 'border-l-orange-500',
      textClass: 'text-orange-700 dark:text-orange-300',
      iconBgClass: 'bg-orange-100 dark:bg-orange-800',
    },
    red: {
      bgClass: 'bg-red-50 dark:bg-red-900/20',
      borderClass: 'border-l-red-500',
      textClass: 'text-red-700 dark:text-red-300',
      iconBgClass: 'bg-red-100 dark:bg-red-800',
    },
    indigo: {
      bgClass: 'bg-indigo-50 dark:bg-indigo-900/20',
      borderClass: 'border-l-indigo-500',
      textClass: 'text-indigo-700 dark:text-indigo-300',
      iconBgClass: 'bg-indigo-100 dark:bg-indigo-800',
    },
    teal: {
      bgClass: 'bg-teal-50 dark:bg-teal-900/20',
      borderClass: 'border-l-teal-500',
      textClass: 'text-teal-700 dark:text-teal-300',
      iconBgClass: 'bg-teal-100 dark:bg-teal-800',
    },
  };

  return classes[color];
};

// 预定义的图标组件
export const getDefaultIcon = (iconType: string) => {
  const icons = {
    monthly: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    daily: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    total: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    users: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
          d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  };

  return icons[iconType as keyof typeof icons] || null;
};