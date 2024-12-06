import React, { useState, useEffect } from 'react';
import { expenseApi } from '../api/expenseApi';
import { PieChart } from './PieChart';
import { DailyExpense, CategoryExpense } from '../types/expense';
import {CategoryChart} from "./CategoryChart.tsx";

export function MonthlyExpenses() {
  const [total, setTotal] = useState(0);
  const [dailyExpenses, setDailyExpenses] = useState<DailyExpense[]>([]);
  const [categoryExpenses, setCategoryExpenses] = useState<CategoryExpense[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await expenseApi.getMonthlyStats();
      setTotal(data.total);
      setDailyExpenses(data.dailyExpenses);
      setCategoryExpenses(data.categoryExpenses);
    };
    fetchData();
  }, []);

  return (
    <div className="glass rounded-lg p-4 shadow-lg">
      <h2 className="text-xl font-bold mb-2 text-gray-800">月度支出</h2>
      <p className="text-2xl font-bold text-green-600 mb-6">¥{total.toFixed(2)}</p>

      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-3 text-gray-800">每日支出</h3>
          <div className="space-y-2">
            {(dailyExpenses||[]).map((daily) => (
              <div
                key={daily.date}
                className="flex justify-between items-center p-3 glass rounded-lg text-sm"
              >
                <span className="text-gray-800">{daily.date}</span>
                <span className="font-medium text-gray-800">¥{daily.totalAmount.toFixed(2)}</span>
              </div>
            ))}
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