import React from 'react';
import { RefreshCw } from 'lucide-react';

interface RefreshButtonProps {
  onRefresh: () => void;
}

export function RefreshButton({ onRefresh }: RefreshButtonProps) {
  return (
    <button
      onClick={onRefresh}
      className="p-2 text-gray-600 hover:text-blue-500 transition-colors rounded-full hover:bg-white/50"
      title="刷新数据"
    >
      <RefreshCw size={20} />
    </button>
  );
}