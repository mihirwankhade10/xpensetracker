import React, { useState } from 'react';
import { SnackbarProvider, useSnackbar } from 'notistack';
import useLocalStorage from './hooks/useLocalStorage';
import WalletBalance from './components/WalletBalance/WalletBalance';
import AddIncomeModal from './components/AddIncomeModal/AddIncomeModal';
import AddExpenseModal from './components/AddExpenseModal/AddExpenseModal';
import ExpenseList from './components/ExpenseList/ExpenseList';
import ExpenseSummaryChart from './components/ExpenseSummaryChart/ExpenseSummaryChart';
import ExpenseTrendsChart from './components/ExpenseTrendsChart/ExpenseTrendsChart';
import './App.css';

const AppContent = () => {
  const [walletBalance, setWalletBalance] = useLocalStorage('walletBalance', 5000);
  const [expenses, setExpenses] = useLocalStorage('expenses', []);

  const [isIncomeModalOpen, setIsIncomeModalOpen] = useState(false);
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [expenseToEdit, setExpenseToEdit] = useState(null);

  const { enqueueSnackbar } = useSnackbar();

  const handleAddBalance = (amount) => {
    setWalletBalance((prev) => prev + amount);
    enqueueSnackbar('Balance added successfully!', { variant: 'success' });
  };

  const handleAddExpense = (newExpense) => {
    setExpenses((prev) => [newExpense, ...prev]);
    setWalletBalance((prev) => prev - newExpense.price);
    enqueueSnackbar('Expense added successfully!', { variant: 'success' });
  };

  const handleEditExpense = (updatedExpense) => {
    const originalExpense = expenses.find((ex) => ex.id === updatedExpense.id);
    if (!originalExpense) return;

    const priceDifference = updatedExpense.price - originalExpense.price;
    setWalletBalance((prev) => prev - priceDifference);

    setExpenses((prev) =>
      prev.map((ex) => (ex.id === updatedExpense.id ? updatedExpense : ex))
    );
    enqueueSnackbar('Expense updated successfully!', { variant: 'success' });
  };

  const handleDeleteExpense = (id, price) => {
    setExpenses((prev) => prev.filter((ex) => ex.id !== id));
    setWalletBalance((prev) => prev + Number(price));
    enqueueSnackbar('Expense deleted successfully!', { variant: 'success' });
  };

  const openAddExpenseModal = () => {
    setExpenseToEdit(null);
    setIsExpenseModalOpen(true);
  };

  const openEditExpenseModal = (expense) => {
    setExpenseToEdit(expense);
    setIsExpenseModalOpen(true);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Expense Tracker</h1>
      </header>
      
      <main className="app-main">
        <section className="top-section">
          <WalletBalance
            balance={walletBalance}
            expenses={expenses}
            onAddIncome={() => setIsIncomeModalOpen(true)}
            onAddExpense={openAddExpenseModal}
          />
        </section>

        <div className="dashboard-grid">
          <section className="chart-section summary-chart-section">
            <h2 className="section-title">Expense Summary</h2>
            <ExpenseSummaryChart expenses={expenses} />
          </section>

          <section className="chart-section trends-chart-section">
            <h2 className="section-title">Expense Trends</h2>
            <ExpenseTrendsChart expenses={expenses} />
          </section>
        </div>

        <section className="list-section">
          <ExpenseList
            expenses={expenses}
            onEditExpense={openEditExpenseModal}
            onDeleteExpense={handleDeleteExpense}
          />
        </section>
      </main>

      <AddIncomeModal
        isOpen={isIncomeModalOpen}
        onRequestClose={() => setIsIncomeModalOpen(false)}
        onAddBalance={handleAddBalance}
      />
      
      <AddExpenseModal
        isOpen={isExpenseModalOpen}
        onRequestClose={() => setIsExpenseModalOpen(false)}
        onAddExpense={handleAddExpense}
        onEditExpense={handleEditExpense}
        expenseToEdit={expenseToEdit}
        walletBalance={walletBalance}
      />
    </div>
  );
};

const App = () => {
  return (
    <SnackbarProvider maxSnack={3} autoHideDuration={3000}>
      <AppContent />
    </SnackbarProvider>
  );
};

export default App;
