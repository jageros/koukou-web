import React from 'react';
import {CategoryExpense, CategoryTotal} from '../types/expense';
import { PieChart } from 'lucide-react';

interface CategoryChartProps {
  categories: CategoryExpense[];
}

export const CategoryChart: React.FC<CategoryChartProps> = ({ categories }) => {
  const total = (categories || []).reduce((sum, cat) => sum + cat.amount, 0);

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <div className="space-y-3">
        {(categories||[]).map((category) => (
          <div key={category.category} className="space-y-1">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">{category.category}</span>
              <span className="text-sm font-semibold text-gray-600">¥{category.amount.toFixed(2)} [{((category.amount / total) * 100).toFixed(2)}%]</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-400 h-2 rounded-full"
                style={{ width: `${(category.amount / total) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};