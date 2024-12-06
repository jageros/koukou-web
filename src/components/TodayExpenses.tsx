import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { expenseApi } from '../api/expenseApi';
import { ExpenseForm } from './ExpenseForm';
import { Expense } from '../types/expense';

export function TodayExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [total, setTotal] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  const fetchExpenses = async () => {
    const data = await expenseApi.getTodayExpenses();
    setExpenses(data.expenses);
    setTotal(data.total);
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleAddExpense = async (data: { amount: number; category: string; description: string }) => {
    await expenseApi.addExpense({
      ...data,
      date: new Date().toISOString(),
    });
    fetchExpenses();
  };

  const handleUpdateExpense = async (data: { amount: number; category: string; description: string }) => {
    if (editingExpense) {
      await expenseApi.updateExpense({
        ...editingExpense,
        ...data,
      });
      setEditingExpense(null);
      fetchExpenses();
    }
  };

  const handleDeleteExpense = async (id: string) => {
    await expenseApi.deleteExpense(id);
    fetchExpenses();
  };

  return (
    <div className="glass rounded-lg p-4 shadow-lg">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold mb-2 text-gray-800">今日支出</h2>
          <p className="text-2xl font-bold text-blue-600 mt-1">¥{total.toFixed(2)}</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"
        >
          <Plus size={20} className="mr-1" /> 添加支出
        </button>
      </div>

      <div className="space-y-3">
        {(expenses || []).map((expense) => (
          <div
            key={expense.id}
            className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-3 glass rounded-lg gap-2"
          >
            <div>
              <p className="font-medium mb-2text-gray-800">{expense.description}</p>
              <p className="text-sm text-gray-400"> {expense.category}</p>
            </div>
            <div className="flex items-center justify-between sm:justify-end gap-4">
              <p className="font-bold text-gray-900">¥{expense.amount.toFixed(2)}</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setEditingExpense(expense)}
                  className="text-blue-500 hover:text-blue-500 transition-colors"
                >
                  <Edit2 size={18} />
                </button>
                <button
                  onClick={() => handleDeleteExpense(expense.id)}
                  className="text-red-600 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {(showForm || editingExpense) && (
        <ExpenseForm
          onSubmit={editingExpense ? handleUpdateExpense : handleAddExpense}
          onClose={() => {
            setShowForm(false);
            setEditingExpense(null);
          }}
        />
      )}
    </div>
  );
}