export type StatCardColor = 'purple' | 'blue' | 'green' | 'orange' | 'red' | 'indigo' | 'teal';

export interface StatCardProps {
  title: string;
  value: string | number;
  subtext?: string;
  icon?: React.ReactNode;
  color?: StatCardColor;
  size?: 'small' | 'medium' | 'large';  // 新增：控制整体尺寸
  className?: string;  // 新增：允许外部自定义类名
  compact?: boolean;   // 新增：紧凑模式
  loading?: boolean;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  onClick?: () => void;
}