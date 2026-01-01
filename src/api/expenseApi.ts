import axios from 'axios';
import { Expense, DailyExpense, MonthlyExpense, CategoryExpense,StatCardData } from '../types/expense';
import { mockData } from './mockData';
import { storage } from '../utils/storage';

const API_BASE_URL = 'https://fin.mumasir.com/api';

const getHeaders = () => {
  const token = storage.getToken();
  return token ? { 'x-token': token } : undefined;
};

export const expenseApi = {
  async getTodayExpenses(date?: string): Promise<{ total: number; expenses: Expense[]; lastDay: StatCardData }> {
    try {
      const response = await axios.get(`${API_BASE_URL}/daily`, {
        headers: getHeaders(),
        params: { date: date || new Date().toISOString().split('T')[0] }
      });
      return response.data;
    } catch {
      return mockData.todayExpenses;
    }
  },

  async addExpense(expense: Omit<Expense, 'id'>): Promise<Expense> {
    try {
      const response = await axios.post(`${API_BASE_URL}/record`, expense, {
        headers: getHeaders(),
      });
      return response.data;
    } catch {
      return mockData.addExpense(expense);
    }
  },

  async updateExpense(expense: Expense): Promise<Expense> {
    try {
      const response = await axios.put(`${API_BASE_URL}/record`, expense, {
        headers: getHeaders(),
      });
      return response.data;
    } catch {
      return mockData.updateExpense(expense);
    }
  },

  async deleteExpense(id: string): Promise<void> {
    try {
      await axios.delete(`${API_BASE_URL}/record/${id}`, {
        headers: getHeaders(),
      });
    } catch {
      mockData.deleteExpense(id);
    }
  },

  async getMonthlyStats(date?: string): Promise<{
    total: number;
    dailyExpenses: DailyExpense[];
    categoryExpenses: CategoryExpense[];
    lastMonth: StatCardData;
  }> {
    try {
      const response = await axios.get(`${API_BASE_URL}/monthly`, {
        headers: getHeaders(),
        params: { date: date || new Date().toISOString().split('T')[0] }
      });
      return response.data;
    } catch {
      return mockData.monthlyStats;
    }
  },

  async getYearlyStats(date?: string): Promise<{
    total: number;
    monthlyExpenses: MonthlyExpense[];
    categoryExpenses: CategoryExpense[];
    dailyCard: StatCardData;
    monthlyCard: StatCardData;
  }> {
    try {
      const response = await axios.get(`${API_BASE_URL}/yearly`, {
        headers: getHeaders(),
        params: { date: date || new Date().toISOString().split('T')[0] }
      });
      return response.data;
    } catch {
      return mockData.yearlyStats;
    }
  },
};