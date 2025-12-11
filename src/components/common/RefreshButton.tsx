import { RefreshCw, Check, X } from 'lucide-react';
import { useState, useEffect } from 'react';

interface RefreshButtonProps {
  onRefresh: () => Promise<void> | void;
  disabled?: boolean;
  autoRefresh?: boolean;
  autoRefreshInterval?: number; // 毫秒
  showStatus?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'outline' | 'ghost';
}

export function RefreshButton({
  onRefresh,
  disabled = false,
  autoRefresh = false,
  autoRefreshInterval = 30000, // 30秒
  showStatus = false,
  className = '',
  size = 'md',
  variant = 'default'
}: RefreshButtonProps) {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [lastRefresh, setLastRefresh] = useState<Date | null>(null);

  const sizeClasses = {
    sm: 'p-1.5',
    md: 'p-2',
    lg: 'p-3'
  };

  const variantClasses = {
    default: 'bg-white shadow-sm',
    outline: 'border border-gray-300 bg-transparent',
    ghost: 'bg-transparent'
  };

  const handleRefresh = async () => {
    if (disabled || loading) return;
    
    setLoading(true);
    setStatus('idle');
    
    try {
      await onRefresh();
      setStatus('success');
      setLastRefresh(new Date());
      
      // 成功状态显示3秒后恢复
      setTimeout(() => {
        if (status === 'success') setStatus('idle');
      }, 3000);
    } catch (error) {
      setStatus('error');
      console.error('Refresh failed:', error);
    } finally {
      setLoading(false);
    }
  };

  // 自动刷新功能
  useEffect(() => {
    if (!autoRefresh || disabled) return;
    
    const interval = setInterval(() => {
      handleRefresh();
    }, autoRefreshInterval);
    
    return () => clearInterval(interval);
  }, [autoRefresh, disabled, autoRefreshInterval]);

  const getStatusIcon = () => {
    switch (status) {
      case 'success':
        return <Check size={16} className="text-green-500" />;
      case 'error':
        return <X size={16} className="text-red-500" />;
      default:
        return null;
    }
  };

  const getButtonText = () => {
    if (loading) return "刷新中...";
    if (status === 'success') return "已刷新";
    if (status === 'error') return "刷新失败";
    return "刷新";
  };

  return (
    <div className="flex items-center space-x-2">
      <button
        onClick={handleRefresh}
        disabled={disabled || loading}
        className={`
          ${sizeClasses[size]}
          ${variantClasses[variant]}
          rounded-full transition-all duration-200 
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
          ${disabled 
            ? 'opacity-50 cursor-not-allowed text-gray-400' 
            : 'hover:scale-105 active:scale-95 cursor-pointer text-gray-700 hover:text-blue-600'
          }
          ${loading ? 'animate-pulse' : ''}
          ${className}
        `}
        aria-label={getButtonText()}
        aria-busy={loading}
      >
        <div className="relative">
          <RefreshCw 
            size={size === 'sm' ? 16 : size === 'lg' ? 24 : 20}
            className={`${loading ? 'animate-spin' : ''}`}
          />
          
          {status !== 'idle' && !loading && (
            <div className="absolute -top-1 -right-1">
              {getStatusIcon()}
            </div>
          )}
        </div>
      </button>
      
      {showStatus && (
        <div className="text-xs text-gray-500">
          {lastRefresh && (
            <span>
              上次更新: {lastRefresh.toLocaleTimeString([], { 
                hour: '2-digit', 
                minute: '2-digit' 
              })}
            </span>
          )}
        </div>
      )}
    </div>
  );
}