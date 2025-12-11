// src/components/StatCard/index.tsx
import React from 'react';
import { StatCard } from './StatCard';
import { StatCardProps, StatCardColor } from './types';

// 先声明 getDefaultIcon 函数，或者创建一个单独的图标组件
const MonthlyIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const DailyIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const TotalIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

// 导出组件和类型
export { StatCard };
export type { StatCardProps, StatCardColor };

// 预配置的组件
export const MonthlyStatCard: React.FC<Omit<StatCardProps, 'icon' | 'color'>> = (props) => (
  <StatCard color="blue" icon={<MonthlyIcon />} {...props} />
);

export const DailyStatCard: React.FC<Omit<StatCardProps, 'icon' | 'color'>> = (props) => (
  <StatCard color="green" icon={<DailyIcon />} {...props} />
);

export const TotalStatCard: React.FC<Omit<StatCardProps, 'icon' | 'color'>> = (props) => (
  <StatCard color="purple" icon={<TotalIcon />} {...props} />
);

// 可选：导出图标组件
export { MonthlyIcon, DailyIcon, TotalIcon };