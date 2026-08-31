import React from 'react';
import './WalletBalance.css';

const WalletBalance = ({ balance, onAddIncome, onAddExpense }) => {
  return (
    <div className="wallet-card">
      <h2 className="wallet-balance-text">
        Wallet Balance: ${Number(balance).toFixed(2)}
      </h2>
      <div className="wallet-actions">
        <button type="button" className="btn btn-income" onClick={onAddIncome}>
          + Add Income
        </button>
        <button type="button" className="btn btn-expense" onClick={onAddExpense}>
          + Add Expense
        </button>
      </div>
    </div>
  );
};

export default WalletBalance;
