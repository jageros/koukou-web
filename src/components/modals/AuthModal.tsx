import React, { useState } from 'react';
import { X } from 'lucide-react';
import { storage } from '../../utils/storage';
import { useModal } from '../../contexts/ModalContext';


export function AuthModal() {
  const { hideModal } = useModal();
  const [token, setToken] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    storage.setToken(token);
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
      <h2 className="text-lg font-bold mb-4 text-gray-800">设置密钥</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <input
            type="password"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            className="w-full border rounded p-2 text-base bg-white bg-opacity-80"
            placeholder="请输入密钥"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2.5 rounded-lg text-base font-medium hover:bg-blue-600 transition-colors"
        >
          确认
        </button>
      </form>
    </div>
  );
}