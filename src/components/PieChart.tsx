import React from 'react';
import { PieChart as RechartsPieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { CategoryExpense } from '../types/expense';

interface PieChartProps {
  data: CategoryExpense[];
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042','#717d7e', '#e59866', '#7fb3d5', '#bfc9ca'];

export function PieChart({ data }: PieChartProps) {
  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsPieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={true}
            outerRadius={80}
            fill="#8884d8"
            dataKey="amount"
            nameKey="category"
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(2)}%`}
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value: number) => `¥${value.toFixed(2)}`} />
          <Legend />
        </RechartsPieChart>
      </ResponsiveContainer>
    </div>
  );
}