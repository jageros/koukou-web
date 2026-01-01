export interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  who: string;
  date: string;
}

export interface DailyExpense {
  date: string;
  totalAmount: number;
}

export interface MonthlyExpense {
  month: string;
  totalAmount: number;
}

export interface CategoryExpense {
  category: string;
  amount: number;
}

export interface StatCardData {
  value: number;
  passUnit: number;
  trend: number;
  positive: boolean;
}