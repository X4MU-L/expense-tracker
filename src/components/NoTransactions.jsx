import React from 'react';
import { FaFileInvoiceDollar } from 'react-icons/fa';
import '../styles/NoTransactions.css';

function NoTransactions() {
  return (
    <div className="no-transactions">
      <FaFileInvoiceDollar className="no-transactions-icon" />
      <h3 className="text-slate-600 mt-10">No Transactions Found</h3>
      <p className="text-slate-500">
        Add some transactions to see reports and analysis.
      </p>
    </div>
  );
}

export default NoTransactions;
