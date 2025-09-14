import React from 'react';

function TransactionCards({ income, balance, expense }) {
  return (
    <div className="flex flex-col sm:flex-row sm:gap-4">
      {/* Current Balance Card */}
      <div className="w-full  mt-7 text-center p-6 bg-white shadow-lg rounded-lg border">
        <p className="text-xl mt-3 mb-3 text-slate-400">Current Balance</p>
        <h1 className="text-3xl font-extrabold mb-4">
          NGN{balance.toLocaleString()}
        </h1>
      </div>

      {/* Income Card */}
      <div className="w-full  text-center p-6 bg-white shadow-lg rounded-lg border mt-8">
        <p className="text-xl mb-3 text-slate-400">Total Income</p>
        <h3 className="income text-3xl font-bold">
          NGN{income.toLocaleString()}
        </h3>
      </div>

      {/* Expense Card */}
      <div className="w-full  text-center p-6 bg-white shadow-lg rounded-lg border !mt-10">
        <p className="text-xl mb-3 text-slate-400">Total Expense</p>
        <h3 className="expense text-3xl font-bold">
          NGN{expense.toLocaleString()}
        </h3>
      </div>
    </div>
  );
}

export default TransactionCards;
