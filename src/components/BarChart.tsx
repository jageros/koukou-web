import React from 'react';
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface BarChartProps {
  data: Array<{
    name: string;
    amount: number;
  }>;
}

const formatYAxis = (value: number) => {
  return `${(value / 1000).toFixed(1)}k`;
};

const formatTooltip = (value: number) => {
  return `¥${value.toFixed(2)}`;
};

export function BarChart({ data }: BarChartProps) {
  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsBarChart data={data} margin={{ top: 20, right: 10, left: -13, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis tickFormatter={formatYAxis} />
          <Tooltip formatter={formatTooltip} />
          <Bar dataKey="amount" name="支出金额" fill="#8884d8"/>
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  );
}