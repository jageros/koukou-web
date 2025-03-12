import React from 'react';
import { DailyExpense } from '../../types/expense';
import { getDaysInMonth, getFirstDayOfMonth } from '../../utils/dateUtils';

interface CalendarProps {
  month: string; // YYYY-MM format
  dailyExpenses: DailyExpense[];
  onDayClick: (date: string) => void;
}

export function Calendar({ month, dailyExpenses = [], onDayClick }: CalendarProps) {
  const daysInMonth = getDaysInMonth(month);
  const firstDayOfWeek = getFirstDayOfMonth(month);
  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];
  
  const expenseMap = new Map(
    (dailyExpenses || []).map(expense => [expense.date, expense.totalAmount])
  );

  const days = [];
  const totalDays = 42;
  
  for (let i = 0; i < firstDayOfWeek; i++) {
    days.push(null);
  }
  
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(day);
  }
  
  while (days.length < totalDays) {
    days.push(null);
  }

  const weeks = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  return (
    <div className="bg-white bg-opacity-80 rounded-lg p-4">
      <div className="grid grid-cols-7 mb-2">
        {weekDays.map(day => (
          <div key={day} className="text-center text-sm font-medium text-gray-600 py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="space-y-1">
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="grid grid-cols-7 gap-1">
            {week.map((day, dayIndex) => {
              if (day === null) {
                return (
                  <div
                    key={`empty-${weekIndex}-${dayIndex}`}
                    className="aspect-square p-1 bg-gray-50 bg-opacity-50 rounded"
                  />
                );
              }

              const date = `${month}-${String(day).padStart(2, '0')}`;
              const hasExpense = expenseMap.has(date);
              const amount = expenseMap.get(date);

              return (
                <button
                  key={date}
                  onClick={() => hasExpense && onDayClick(date)}
                  disabled={!hasExpense}
                  className={`
                    aspect-square p-1 rounded transition-all
                    ${hasExpense 
                      ? 'hover:bg-blue-50 cursor-pointer' 
                      : 'bg-gray-50 bg-opacity-50 cursor-default'
                    }
                  `}
                >
                  <div className="h-full flex flex-col justify-between">
                    <span className="text-sm text-gray-600">{day}</span>
                    {hasExpense && (
                      <div className="bg-blue-50 rounded-full flex justify-center items-center">
                        <span className="text-[9px] font-medium text-blue-600">
                          ¥{amount?.toFixed(2)}
                        </span>
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}