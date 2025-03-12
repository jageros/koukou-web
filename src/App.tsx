import React from 'react';
import { TodayExpenses } from './components/TodayExpenses';
import { MonthlyExpenses } from './components/MonthlyExpenses';
import { YearlyExpenses } from './components/YearlyExpenses';
import { HeaderControls } from './components/Header/HeaderControls';
import { ModalProvider } from './contexts/ModalContext';
import { getCurrentDate } from './utils/dateUtils';

function App() {
  const [currentDate] = React.useState(getCurrentDate());



  return (
    <ModalProvider>
      <div className="py-6">
        <div className="max-w-lg mx-auto px-4 space-y-4">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col items-center gap-2">
              <h1 className="text-2xl font-bold text-white text-center drop-shadow-lg">个人支出记账</h1>
            </div>
            <HeaderControls />
          </div>
          <TodayExpenses date={currentDate} />
          <MonthlyExpenses date={currentDate} />
          <YearlyExpenses date={currentDate} />
        </div>
      </div>
    </ModalProvider>
  );
}

export default App;