import React from 'react';
import { X } from 'lucide-react';
import { Expense } from '../../types/expense';
import { useModal } from '../../contexts/ModalContext';

interface DailyExpenseModalProps {
  date: string;
  expenses: Expense[];
  total: number;
}

export function DailyExpenseModal({ date, expenses, total }: DailyExpenseModalProps) {
  const { hideModal } = useModal();

  return (
    <div className="glass rounded-lg p-6 w-full relative">
      <button
        onClick={hideModal}
        className="absolute right-3 top-3 text-gray-600 hover:text-gray-800 transition-colors"
      >
        <X size={20} />
      </button>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-800">{date} 支出明细</h2>
        <p className="text-2xl font-bold text-blue-600 mt-2">¥{total.toFixed(2)}</p>
      </div>
      <div className="space-y-3 max-h-[60vh] overflow-y-auto modal-scroll-container">
        {expenses.map((expense) => (
          <div
            key={expense.id}
            className="expense-item flex justify-between items-center p-4 glass rounded-xl"
          >
            <div>
              <p className="font-medium text-gray-800">{expense.description}</p>
              <p className="text-sm text-gray-600">{expense.category}</p>
            </div>
            <p className="font-bold text-gray-800">¥{expense.amount.toFixed(2)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}