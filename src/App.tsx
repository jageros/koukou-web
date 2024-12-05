import React from 'react';
import {TodayExpenses} from './components/TodayExpenses';
import {MonthlyExpenses} from './components/MonthlyExpenses';
import {YearlyExpenses} from './components/YearlyExpenses';
import { PullToRefresh } from './components/PullToRefresh';

function App() {
    return (
        <PullToRefresh>
            <div className="min-h-screen py-6">
                <div className="max-w-lg mx-auto px-4 space-y-4">
                    <h1 className="text-2xl font-bold text-white text-center drop-shadow-lg">个人理财记账</h1>
                    <TodayExpenses/>
                    <MonthlyExpenses/>
                    <YearlyExpenses/>
                </div>
            </div>
        </PullToRefresh>
    );
}

export default App;