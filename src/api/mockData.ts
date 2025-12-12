import dayjs from 'dayjs';
import { Expense } from '../types/expense';

let mockExpenses: Expense[] = [
  {
    id: '1',
    amount: 25.5,
    category: '餐饮',
    description: '午餐',
    who:'张三',
    date: dayjs().format('YYYY-MM-DD HH:mm:ss'),
  },
  {
    id: '2',
    amount: 100,
    category: '交通',
    description: '打车',
    who:'李四',
    date: dayjs().format('YYYY-MM-DD HH:mm:ss'),
  },
];

export const mockData = {
  todayExpenses: {
    total: 125.5,
    expenses: mockExpenses,
    lastDay: {
      value :100,
      passUnit: 10,
      trend: 10,
      positive: true,
    },
  },

  monthlyStats: {
    total: 3250,
    dailyExpenses: Array.from({ length: 10 }, (_, i) => ({
      date: dayjs().subtract(i, 'day').format('YYYY-MM-DD'),
      totalAmount: Math.random() * 200 + 50,
    })),
    categoryExpenses: [
      { category: '餐饮', amount: 1200 },
      { category: '交通', amount: 800 },
      { category: '购物', amount: 750 },
      { category: '娱乐', amount: 500 },
    ],
    lastMonth: {
      value :100,
      passUnit: 10,
      trend: 10,
      positive: true,
    },
  },

  yearlyStats: {
    total: 38600,
    monthlyExpenses: Array.from({ length: 12 }, (_, i) => ({
      month: dayjs().subtract(i, 'month').format('YYYY-MM'),
      totalAmount: Math.random() * 4000 + 2000,
    })),
    categoryExpenses: [
      { category: '餐饮', amount: 12000 },
      { category: '交通', amount: 8000 },
      { category: '购物', amount: 7500 },
      { category: '娱乐', amount: 5000 },
      { category: '其他', amount: 6100 },
    ],
    dailyCard: {
      value :100,
      passUnit: 10,
      trend: 10,
      positive: true,
    },
    monthlyCard: {
      value :100,
      passUnit: 10,
      trend: 10,
      positive: true,
    },
  },

  addExpense(expense: Omit<Expense, 'id'>): Expense {
    const newExpense = { ...expense, id: String(Date.now()) };
    mockExpenses.push(newExpense);
    return newExpense;
  },

  updateExpense(expense: Expense): Expense {
    mockExpenses = mockExpenses.map(e => e.id === expense.id ? expense : e);
    return expense;
  },

  deleteExpense(id: string): void {
    mockExpenses = mockExpenses.filter(e => e.id !== id);
  },
};