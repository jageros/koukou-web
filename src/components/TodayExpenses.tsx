import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { expenseApi } from '../api/expenseApi';
import { ExpenseForm } from './modals/ExpenseForm';
import { DeleteConfirmationModal } from './modals/DeleteConfirmationModal';
import { Expense } from '../types/expense';
import { useModal } from '../contexts/ModalContext';
import { storage } from '../utils/storage';
import { RefreshButton } from './common/RefreshButton';
import { getCurrentDate } from '../utils/dateUtils';
import { StatCard } from './StatCard';
import { StatCardData } from '../types/expense';

interface TodayExpensesProps {
  date: string;
}

export function TodayExpenses({ date }: TodayExpensesProps) {
  const { showModal } = useModal();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [total, setTotal] = useState(0);
  const [selectedDate, setSelectedDate] = useState(date || getCurrentDate());
  const hasAuth = Boolean(storage.getToken());
  const [loading, setLoading] = useState(false);
  const [lastStat, setLastStat] = useState<StatCardData>(); 

  const fetchExpenses = async () => {
    setLoading(true);
    const data = await expenseApi.getTodayExpenses(selectedDate);
    setExpenses(data.expenses);
    setTotal(data.total);
    setLastStat(data.lastDay);
    setLoading(false);
  };

  useEffect(() => {
    fetchExpenses();
  }, [selectedDate]);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedDate(e.target.value);
  };

  const handleAddClick = () => {
    showModal(
      <ExpenseForm
        onSubmit={async (data) => {
          await expenseApi.addExpense({
            ...data,
            date: selectedDate,
          });
          fetchExpenses();
        }}
      />
    );
  };

  const handleEditClick = (expense: Expense) => {
    const { amount, category, description, who, date } = expense;
    showModal(
      <ExpenseForm
        initialData={{ amount, category, description, who, date }}
        onSubmit={async (data) => {
          await expenseApi.updateExpense({
            ...expense,
            ...data,
          });
          fetchExpenses();
        }}
      />
    );
  };

  const handleDeleteClick = (id: string) => {
    showModal(
      <DeleteConfirmationModal
        onConfirm={async () => {
          await expenseApi.deleteExpense(id);
          fetchExpenses();
        }}
      />
    );
  };

  return (
    <div className="glass p-6">
      <div className="flex justify-between items-center mb-6">
        <div className="flex-1">
          <input
            type="date"
            value={selectedDate}
            onChange={handleDateChange}
            className="text-xl font-bold text-gray-800 bg-transparent border-none focus:outline-none focus:ring-0"
          />
          <p className="text-2xl font-bold text-blue-600 mt-1">¥{total.toFixed(2)}</p>
        </div>
        <RefreshButton onRefresh={fetchExpenses} />
      </div>

      <div className="grid grid-col-1 mb-3 p-3 pt-0">
        <StatCard
          title="相比于昨天支出"
          value={lastStat?.value!}
          trend={{ value: lastStat?.trend!, isPositive: lastStat?.positive! }}
          subtext=''
          // icon={<MonthlyIcon />}
          color={lastStat?.positive ? "red" : "green"}
          loading={loading}
          size="small"
        //  className="h-24 text-sm" // 通过className覆盖
        />
      </div>

      <div className="space-y-3">
        {(expenses || []).map((expense) => (
          <div
            key={expense.id}
            className="expense-item flex justify-between items-center p-4 glass rounded-xl"
          >
            <div>
              <p className="font-medium text-gray-800">{expense.description}</p>
              <div className="flex gap-2 text-sm text-gray-600">
                <span>{expense.category}</span>
              </div>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <p className="font-bold text-gray-800">¥{expense.amount.toFixed(2)}</p>
              <div className="flex gap-3">
                <button
                  onClick={() => handleEditClick(expense)}
                  disabled={!hasAuth}
                  className={`text-gray-600 transition-colors p-1.5 hover:bg-white rounded-full ${hasAuth ? 'hover:text-blue-500' : 'opacity-50 cursor-not-allowed'
                    }`}
                >
                  <Edit2 size={18} />
                </button>
                <button
                  onClick={() => handleDeleteClick(expense.id)}
                  disabled={!hasAuth}
                  className={`text-gray-600 transition-colors p-1.5 hover:bg-white rounded-full ${hasAuth ? 'hover:text-red-500' : 'opacity-50 cursor-not-allowed'
                    }`}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
        <div className="flex justify-center items-center mt-6">
          <button
            onClick={handleAddClick}
            disabled={!hasAuth}
            className={`bg-blue-500 text-white px-6 py-2.5 w-full rounded-full flex items-center justify-center transition-all hover:shadow-lg ${hasAuth ? 'hover:bg-blue-600' : 'opacity-50 cursor-not-allowed'
              }`}
          >
            <Plus size={20} className="mr-1" /> 添加支出
          </button>
        </div>
      </div>
    </div>
  );
}