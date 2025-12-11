import React from 'react';
import { StatCardProps } from './types';
import { getColorClasses } from './utils';

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtext,
  icon,
  color = 'purple',
  loading = false,
  trend,
  onClick,
  size = 'medium',  // 新增：默认中等尺寸
  className = '',   // 新增：外部类名
  compact = false,  // 新增：紧凑模式
}) => {
  const { bgClass, borderClass, textClass, iconBgClass } = getColorClasses(color);
  
  // 根据 size 和 compact 设置样式变量
  const sizeConfig = {
    small: {
      padding: 'p-2',
      title: 'text-xs',
      value: 'text-lg',
      subtext: 'text-xs',
      iconSize: 'w-4 h-4',
      iconPadding: 'p-1.5',
      spacing: 'mt-1',
      border: 'border-l-2',
    },
    medium: {
      padding: compact ? 'p-3' : 'p-4',
      title: compact ? 'text-xs' : 'text-sm',
      value: compact ? 'text-xl' : 'text-2xl',
      subtext: 'text-xs',
      iconSize: compact ? 'w-4 h-4' : 'w-5 h-5',
      iconPadding: compact ? 'p-1.5' : 'p-2',
      spacing: compact ? 'mt-1' : 'mt-2',
      border: compact ? 'border-l-3' : 'border-l-4',
    },
    large: {
      padding: 'p-5',
      title: 'text-base',
      value: 'text-3xl',
      subtext: 'text-sm',
      iconSize: 'w-6 h-6',
      iconPadding: 'p-3',
      spacing: 'mt-3',
      border: 'border-l-6',
    },
  };

  const config = sizeConfig[size];

  const renderValue = () => {
    if (loading) {
      return (
        <div className="flex items-center space-x-2">
          <div className={`h-6 w-20 bg-gray-200 animate-pulse rounded ${size === 'small' ? 'h-4 w-16' : ''}`} />
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600" />
        </div>
      );
    }
    
    return typeof value === 'number' 
      ? <span className={`${config.value} font-bold ${textClass}`}>¥{value.toFixed(2)}</span>
      : <span className={`${config.value} font-bold ${textClass}`}>{value}</span>;
  };

  const renderTrend = () => {
    if (!trend) return null;
    
    const trendText = trend.isPositive ? '上升' : '下降';
    const trendIcon = trend.isPositive ? '↑' : '↓';
    const trendColorClass = trend.isPositive ? 'text-green-600' : 'text-red-600';
    
    return (
      <span className={`text-xs font-medium ml-2 ${trendColorClass}`}>
        {trendIcon} {Math.abs(trend.value)}% {trendText}
      </span>
    );
  };

  return (
    <div
      className={`
        rounded-lg ${config.border} ${borderClass} ${bgClass} ${config.padding}
        shadow-sm transition-all duration-200
        ${onClick ? 'cursor-pointer hover:shadow-md active:scale-[0.98]' : ''}
        ${loading ? 'opacity-70' : ''}
        ${className}
      `}
      onClick={onClick}
      role={onClick ? 'button' : 'article'}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <p className={`${config.title} font-medium text-gray-600 truncate`}>{title}</p>
            {renderTrend()}
          </div>
          
          <div className={`${config.spacing} flex items-baseline`}>
            {renderValue()}
          </div>
          
          {subtext && (
            <p className={`${config.spacing} ${config.subtext} text-gray-500 line-clamp-2`}>{subtext}</p>
          )}
        </div>

        {icon && (
          <div className={`ml-3 flex-shrink-0 rounded-full ${iconBgClass} ${config.iconPadding}`}>
            <div className={`${config.iconSize} flex items-center justify-center`}>
              {icon}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

StatCard.displayName = 'StatCard';