import React, { useState, useEffect } from 'react';
import Modal from 'react-modal';
import { useSnackbar } from 'notistack';

// Using the same CSS file for modals, we can import it or rely on App.css or index.css for shared modal styles.
// We'll import the same styles we created for AddIncomeModal to reuse .custom-modal etc.
import '../AddIncomeModal/AddIncomeModal.css';

const AddExpenseModal = ({
  isOpen,
  onRequestClose,
  onAddExpense,
  onEditExpense,
  expenseToEdit,
  walletBalance
}) => {
  const { enqueueSnackbar } = useSnackbar();

  const [formData, setFormData] = useState({
    title: '',
    price: '',
    category: '',
    date: ''
  });

  // Effect to pre-fill form when editing
  useEffect(() => {
    if (expenseToEdit) {
      setFormData({
        title: expenseToEdit.title,
        price: expenseToEdit.price,
        category: expenseToEdit.category,
        date: expenseToEdit.date
      });
    } else {
      setFormData({
        title: '',
        price: '',
        category: '',
        date: ''
      });
    }
  }, [expenseToEdit, isOpen]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { title, price, category, date } = formData;

    if (!title || !price || !category || !date) {
      enqueueSnackbar('All fields are required!', { variant: 'error' });
      return;
    }

    const priceNum = Number(price);
    
    // Balance guard check
    if (expenseToEdit) {
      const priceDifference = priceNum - Number(expenseToEdit.price);
      if (priceDifference > walletBalance) {
        enqueueSnackbar('Insufficient wallet balance to update this expense!', { variant: 'error' });
        return;
      }
      onEditExpense({ ...expenseToEdit, ...formData, price: priceNum });
    } else {
      if (priceNum > walletBalance) {
        enqueueSnackbar('Insufficient wallet balance to add this expense!', { variant: 'error' });
        return;
      }
      // Add new expense
      const newExpense = {
        id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
        title,
        price: priceNum,
        category,
        date
      };
      onAddExpense(newExpense);
    }

    // Clear form and close modal
    setFormData({ title: '', price: '', category: '', date: '' });
    onRequestClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      className="custom-modal"
      overlayClassName="custom-overlay"
      contentLabel={expenseToEdit ? 'Edit Expense' : 'Add Expense'}
    >
      <div className="modal-header">
        <h2>{expenseToEdit ? 'Edit Expense' : 'Add Expense'}</h2>
      </div>
      <form onSubmit={handleSubmit} className="modal-form">
        <input
          name="title"
          type="text"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          className="modal-input"
        />
        <input
          name="price"
          type="number"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          className="modal-input"
        />
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="modal-select"
        >
          <option value="" disabled>Select Category</option>
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Utilities">Utilities</option>
          <option value="Health">Health</option>
          <option value="Other">Other</option>
        </select>
        <input
          name="date"
          type="date"
          value={formData.date}
          onChange={handleChange}
          className="modal-input"
        />
        <div className="modal-actions">
          <button type="submit" className="btn btn-submit">
            {expenseToEdit ? 'Edit Expense' : 'Add Expense'}
          </button>
          <button type="button" className="btn btn-cancel" onClick={onRequestClose}>
            Cancel
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AddExpenseModal;
