import React, { useState } from 'react';
import { X } from 'lucide-react';

interface ExpenseFormProps {
  onSubmit: (data: { amount: number; category: string; description: string }) => void;
  onClose: () => void;
}

const categories = ['日常', '购物', '出行', '房租', '话费', '健康', '育儿', '纸尿裤', '奶粉', '娱乐', '礼金', '父母', '其他'];

export function ExpenseForm({ onSubmit, onClose }: ExpenseFormProps) {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      amount: Number(amount),
      category,
      description,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="glass rounded-lg p-6 w-full max-w-xl relative">
        <button
          onClick={onClose}
          className="absolute right-3 top-3 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <X size={20} />
        </button>
        <h2 className="text-lg font-bold mb-4 text-gray-800">添加支出</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="block text-sm font-medium mb-1 text-gray-700">金额</label>
            <input
              type="number"
              step="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full border rounded p-2 text-base bg-white bg-opacity-80"
              placeholder="请输入金额"
            />
          </div>
          <div className="mb-3">
            <label className="block text-sm font-medium mb-1 text-gray-700">分类</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border rounded p-2 text-base bg-white bg-opacity-80"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1 text-gray-700">描述</label>
            <input
              type="text"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border rounded p-2 text-base bg-white bg-opacity-80"
              placeholder="请输入描述"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2.5 rounded-lg text-base font-medium hover:bg-blue-600 transition-colors"
          >
            提交
          </button>
        </form>
      </div>
    </div>
  );
}
