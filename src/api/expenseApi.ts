import axios from 'axios';
import { Expense, DailyExpense, MonthlyExpense, CategoryExpense } from '../types/expense';
import { mockData } from './mockData';

const API_BASE_URL = 'https://fin.hawtech.cn/api';

export const expenseApi = {
  // 今日支出相关接口
  async getTodayExpenses(): Promise<{ total: number; expenses: Expense[] }> {
    try {
      const response = await axios.get(`${API_BASE_URL}/daily`);
      return response.data;
    } catch {
      return mockData.todayExpenses;
    }
  },

  async addExpense(expense: Omit<Expense, 'id'>): Promise<Expense> {
    try {
      const response = await axios.post(`${API_BASE_URL}/daily`, expense);
      return response.data;
    } catch {
      return mockData.addExpense(expense);
    }
  },

  async updateExpense(expense: Expense): Promise<Expense> {
    try {
      const response = await axios.put(`${API_BASE_URL}/daily/${expense.id}`, expense);
      return response.data;
    } catch {
      return mockData.updateExpense(expense);
    }
  },

  async deleteExpense(id: string): Promise<void> {
    try {
      await axios.delete(`${API_BASE_URL}/daily/${id}`);
    } catch {
      mockData.deleteExpense(id);
    }
  },

  // 月度支出相关接口
  async getMonthlyStats(): Promise<{
    total: number;
    dailyExpenses: DailyExpense[];
    categoryExpenses: CategoryExpense[];
  }> {
    try {
      const response = await axios.get(`${API_BASE_URL}/monthly`);
      return response.data;
    } catch {
      return mockData.monthlyStats;
    }
  },

  // 年度支出相关接口
  async getYearlyStats(): Promise<{
    total: number;
    monthlyExpenses: MonthlyExpense[];
    categoryExpenses: CategoryExpense[];
  }> {
    try {
      const response = await axios.get(`${API_BASE_URL}/yearly`);
      return response.data;
    } catch {
      return mockData.yearlyStats;
    }
  },
};