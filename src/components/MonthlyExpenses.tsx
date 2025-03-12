import React, { useState, useEffect } from 'react';
import { expenseApi } from '../api/expenseApi';
import { CategoryChart } from './CategoryChart';
import { DailyExpenseModal } from './modals/DailyExpenseModal';
import { DailyExpense, CategoryExpense } from '../types/expense';
import { useModal } from '../contexts/ModalContext';
import { RefreshButton } from './common/RefreshButton';
import { getCurrentMonth } from '../utils/dateUtils';
import { Calendar } from './Calendar/Calendar';

interface MonthlyExpensesProps {
  date: string;
}

export function MonthlyExpenses({ date }: MonthlyExpensesProps) {
  const { showModal } = useModal();
  const [total, setTotal] = useState(0);
  const [dailyExpenses, setDailyExpenses] = useState<DailyExpense[]>([]);
  const [categoryExpenses, setCategoryExpenses] = useState<CategoryExpense[]>([]);
  const [selectedMonth, setSelectedMonth] = useState(date.substring(0, 7) || getCurrentMonth());

  const fetchData = async () => {
    const data = await expenseApi.getMonthlyStats(selectedMonth + '-01');
    setTotal(data.total);
    setDailyExpenses(data.dailyExpenses);
    setCategoryExpenses(data.categoryExpenses);
  };

  useEffect(() => {
    fetchData();
  }, [selectedMonth]);

  const handleMonthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedMonth(e.target.value);
  };

  const handleDayClick = async (selectedDate: string) => {
    const data = await expenseApi.getTodayExpenses(selectedDate);
    showModal(
      <DailyExpenseModal
        date={selectedDate}
        expenses={data.expenses}
        total={data.total}
      />
    );
  };

  return (
    <div className="glass p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <input
            type="month"
            value={selectedMonth}
            onChange={handleMonthChange}
            className="text-xl font-bold text-gray-800 bg-transparent border-none focus:outline-none focus:ring-0"
          />
          <p className="text-2xl font-bold text-green-600">¥{total.toFixed(2)}</p>
        </div>
        <RefreshButton onRefresh={fetchData} />
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-3 text-gray-800">每日支出</h3>
          <Calendar
            month={selectedMonth}
            dailyExpenses={dailyExpenses}
            onDayClick={handleDayClick}
          />
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3 text-gray-800">支出占比</h3>
          <CategoryChart categories={categoryExpenses} />
        </div>
      </div>
    </div>
  );
}