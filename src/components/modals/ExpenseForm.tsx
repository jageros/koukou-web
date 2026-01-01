import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useModal } from '../../contexts/ModalContext';
import { Expense } from '../../types/expense';

interface ExpenseFormProps {
  onSubmit: (data: { amount: number; category: string; description: string; who: string; date: string }) => void;
  initialData?: Omit<Expense, 'id'>;
}

const categories = ['日常', '购物', '出行', '房租', '话费', '健康', '育儿', '娱乐', '礼金', '黄金', '备婚', '父母', '其他'];

export function ExpenseForm({ onSubmit, initialData }: ExpenseFormProps) {
  const { hideModal } = useModal();
  const [amount, setAmount] = useState(initialData ? String(initialData.amount) : '');
  const [category, setCategory] = useState(initialData?.category || categories[0]);
  const [description, setDescription] = useState(initialData?.description || '');
  const [who, setWho] = useState(initialData?.who || '');
  const [date, setDate] = useState(initialData?.date || new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      amount: Number(amount),
      category,
      description,
      who,
      date,
    });
    hideModal();
  };

  return (
    <div className="glass rounded-lg p-6 w-full relative">
      <button
        onClick={hideModal}
        className="absolute right-3 top-3 text-gray-600 hover:text-gray-800 transition-colors"
      >
        <X size={20} />
      </button>
      <h2 className="text-lg font-bold mb-4 text-gray-800">
        {initialData ? '编辑支出' : '添加支出'}
      </h2>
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
        <div className="mb-3">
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
        <div className="mb-3">
          <label className="block text-sm font-medium mb-1 text-gray-700">消费者</label>
          <input
            type="text"
            value={who}
            onChange={(e) => setWho(e.target.value)}
            className="w-full border rounded p-2 text-base bg-white bg-opacity-80"
            placeholder="请输入消费者名字"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1 text-gray-700">日期</label>
          <input
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border rounded p-2 text-base bg-white bg-opacity-80"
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
  );
}