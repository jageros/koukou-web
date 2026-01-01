import React from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { useModal } from '../../contexts/ModalContext';

interface DeleteConfirmationModalProps {
  onConfirm: () => void;
}

export function DeleteConfirmationModal({ onConfirm }: DeleteConfirmationModalProps) {
  const { hideModal } = useModal();

  const handleConfirm = () => {
    onConfirm();
    hideModal();
  };

  return (
    <div className="glass rounded-lg p-6 w-full relative">
      <button
        onClick={hideModal}
        className="absolute right-3 top-3 text-gray-600 hover:text-gray-800 transition-colors"
      >
        <X size={20} />
      </button>
      <div className="flex flex-col items-center text-center">
        <AlertTriangle size={48} className="text-red-500 mb-4" />
        <h2 className="text-xl font-bold mb-2 text-gray-800">确认删除</h2>
        <p className="text-gray-600 mb-6">确定要删除这条支出记录吗？此操作无法撤销。</p>
        <div className="flex gap-4 w-full">
          <button
            onClick={hideModal}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            取消
          </button>
          <button
            onClick={handleConfirm}
            className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            删除
          </button>
        </div>
      </div>
    </div>
  );
}