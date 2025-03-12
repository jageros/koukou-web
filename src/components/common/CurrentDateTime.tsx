import React, { useState, useEffect, useCallback } from 'react';
import { Clock } from 'lucide-react';
import { formatDateTime } from '../../utils/dateUtils';

export function CurrentDateTime() {
  const [currentTime, setCurrentTime] = useState(formatDateTime());

  const updateTime = useCallback(() => {
    setCurrentTime(formatDateTime());
  }, []);

  useEffect(() => {
    updateTime(); // Initial update
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, [updateTime]);

  return (
    <div className="flex items-center gap-2 text-white text-sm font-medium px-3 py-1.5 rounded-full">
      <Clock size={16} className="text-white/80" />
      <span>{currentTime}</span>
    </div>
  );
}