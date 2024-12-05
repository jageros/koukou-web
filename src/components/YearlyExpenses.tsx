import React, { useState, useEffect } from 'react';
import { expenseApi } from '../api/expenseApi';
import { PieChart } from './PieChart';
import { BarChart } from './BarChart';
import { MonthlyExpense, CategoryExpense } from '../types/expense';
import {CategoryChart} from "./CategoryChart.tsx";

export function YearlyExpenses() {
  const [total, setTotal] = useState(0);
  const [monthlyExpenses, setMonthlyExpenses] = useState<MonthlyExpense[]>([]);
  const [categoryExpenses, setCategoryExpenses] = useState<CategoryExpense[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await expenseApi.getYearlyStats();
      setTotal(data.total);
      setMonthlyExpenses(data.monthlyExpenses);
      setCategoryExpenses(data.categoryExpenses);
    };
    fetchData();
  }, []);

  const barChartData = monthlyExpenses.map(monthly => ({
    name: monthly.month,
    amount: monthly.totalAmount
  }));

  return (
    <div className="glass rounded-lg p-4 shadow-lg">
      <h2 className="text-xl font-bold mb-2 text-gray-800">年度支出</h2>
      <p className="text-2xl font-bold text-purple-600 mb-6">¥{total.toFixed(2)}</p>

      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-3 text-gray-800">每月支出</h3>
          <BarChart data={barChartData} />
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3 text-gray-800">支出占比</h3>
          <CategoryChart categories={categoryExpenses} />
        </div>
      </div>
    </div>
  );
}