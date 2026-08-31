import React from 'react';
import './WalletBalance.css';

const WalletBalance = ({ balance, expenses = [], onAddIncome, onAddExpense }) => {
  const totalExpenses = expenses.reduce((acc, curr) => acc + Number(curr.price), 0);

  return (
    <div className="top-cards-container">
      <div className="wallet-card">
        <h2 className="wallet-balance-text">
          Wallet Balance: ${Number(balance).toFixed(2)}
        </h2>
        <div className="wallet-actions">
          <button type="button" className="btn btn-income" onClick={onAddIncome}>
            + Add Income
          </button>
        </div>
      </div>
      
      <div className="wallet-card expenses-card">
        <h2 className="wallet-balance-text expenses-text">
          Expenses: ${totalExpenses.toFixed(2)}
        </h2>
        <div className="wallet-actions">
          <button type="button" className="btn btn-expense" onClick={onAddExpense}>
            + Add Expense
          </button>
        </div>
      </div>
    </div>
  );
};

export default WalletBalance;
