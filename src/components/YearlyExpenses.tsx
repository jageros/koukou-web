import React, { useState, useEffect } from 'react';
import { expenseApi } from '../api/expenseApi';
import { CategoryChart } from './CategoryChart';
import { BarChart } from './BarChart';
import { MonthlyExpense, CategoryExpense } from '../types/expense';
import { RefreshButton } from './common/RefreshButton';
import { getCurrentYear } from '../utils/dateUtils';
import YearPicker from 'react-year-picker';

interface YearlyExpensesProps {
  date: string;
}

export function YearlyExpenses({ date }: YearlyExpensesProps) {
  const [total, setTotal] = useState(0);
  const [monthlyExpenses, setMonthlyExpenses] = useState<MonthlyExpense[]>([]);
  const [categoryExpenses, setCategoryExpenses] = useState<CategoryExpense[]>([]);
  const [selectedYear, setSelectedYear] = useState(date.substring(0, 4) || getCurrentYear());
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 2020 + 1 }, (_, i) => 2020 + i);

  const fetchData = async () => {
    const data = await expenseApi.getYearlyStats(selectedYear + '-01-01');
    setTotal(data.total);
    setMonthlyExpenses(data.monthlyExpenses);
    setCategoryExpenses(data.categoryExpenses);
  };

  useEffect(() => {
    fetchData();
  }, [selectedYear]);

  const handleYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedYear(e.target.value);
  };

  const barChartData = monthlyExpenses.map(monthly => ({
    name: monthly.month,
    amount: monthly.totalAmount
  }));

  return (
    <div className="glass p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <select
            id='year'
            value={selectedYear}
            onChange={handleYearChange}
            className="text-xl font-bold text-gray-800 bg-transparent border-none focus:outline-none focus:ring-0 w-24"
          >
             {years.map((year) => (
          <option key={year} value={year}>
            {year} 年
          </option>
        ))}
      </select>
          <p className="text-2xl font-bold text-purple-600">¥{total.toFixed(2)}</p>
        </div>
        <RefreshButton onRefresh={fetchData} />
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-3 text-gray-800">每月支出</h3>
          <div className="chart-container w-full">
            <BarChart data={barChartData} />
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3 text-gray-800">支出占比</h3>
          <CategoryChart categories={categoryExpenses} />
        </div>
      </div>
    </div>
  );
}