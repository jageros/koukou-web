import React, { useState, useEffect, useMemo } from 'react';
import { expenseApi } from '../api/expenseApi';
import { CategoryChart } from './CategoryChart';
import { BarChart } from './BarChart';
import { StatCard, MonthlyIcon, DailyIcon } from './StatCard';
import { MonthlyExpense, CategoryExpense, StatCardData } from '../types/expense';
import { RefreshButton } from './common/RefreshButton';
import { getCurrentYear, getDaysInYear } from '../utils/dateUtils';

interface YearlyExpensesProps {
  date: string;
}

export function YearlyExpenses({ date }: YearlyExpensesProps) {
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [monthlyExpenses, setMonthlyExpenses] = useState<MonthlyExpense[]>([]);
  const [categoryExpenses, setCategoryExpenses] = useState<CategoryExpense[]>([]);
  const [ dailyCardExpenses, setDailyCardExpenses ] = useState<StatCardData>();
  const [monthlyCardExpenses, setMonthlyCardExpenses] = useState<StatCardData>();
  const [selectedYear, setSelectedYear] = useState(date.substring(0, 4) || getCurrentYear());
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 2020 + 1 }, (_, i) => 2020 + i);


  const fetchData = async () => {
    setLoading(true);
    const data = await expenseApi.getYearlyStats(selectedYear + '-01-01');
    setTotal(data.total);
    setMonthlyExpenses(data.monthlyExpenses);
    setCategoryExpenses(data.categoryExpenses);
    setDailyCardExpenses(data.dailyCard)
    setMonthlyCardExpenses(data.monthlyCard)
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [selectedYear]);

  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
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

      <div className="grid grid-col-1 md:grid-col-2 gap-3 mb-3">
        <div className="transform transition-all duration-200 hover:scale-[1.02] hover:shadow-md">
          <StatCard
            title="平均每月支出"
            value={monthlyCardExpenses?.value!}
            trend={{ value: monthlyCardExpenses?.trend!, isPositive: monthlyCardExpenses?.positive! }}
            subtext={selectedYear === currentYear.toString()
              ? `基于 ${selectedYear} 年已过去的 ${monthlyCardExpenses?.passUnit} 个月计算`
              : `基于 ${selectedYear} 年 12 个月计算`}
            // icon={<MonthlyIcon />}
            color={monthlyCardExpenses?.positive ? "red": "green"}
            loading={loading}
            size="small"
          //  compact={true}
          // className="h-24 text-sm" // 通过className覆盖
          />
        </div>

        <div className="transform transition-all duration-200 hover:scale-[1.02] hover:shadow-md">
          <StatCard
            title="平均每日支出"
            value={dailyCardExpenses?.value!}
            trend={{ value: dailyCardExpenses?.trend!, isPositive: dailyCardExpenses?.positive! }}
            subtext={selectedYear === currentYear.toString()
              ? `基于 ${selectedYear} 年已过去的 ${dailyCardExpenses?.passUnit} 天计算`
              : `基于 ${selectedYear} 年 ${getDaysInYear(parseInt(selectedYear))} 天计算`}
            // icon={<DailyIcon />}
            color={dailyCardExpenses?.positive ? "red": "green"}
            loading={loading}
            size="small"
          //  className="h-24 text-sm" // 通过className覆盖
          />
        </div>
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