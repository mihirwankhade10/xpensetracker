import React from 'react';
import { FaEdit, FaTrashAlt, FaUtensils, FaCar, FaFilm, FaBolt, FaHeartbeat, FaBox } from 'react-icons/fa';
import './ExpenseList.css';

const getCategoryIcon = (category) => {
  switch (category) {
    case 'Food': return <FaUtensils />;
    case 'Transport': return <FaCar />;
    case 'Entertainment': return <FaFilm />;
    case 'Utilities': return <FaBolt />;
    case 'Health': return <FaHeartbeat />;
    default: return <FaBox />;
  }
};

const ExpenseItem = ({ expense, onEdit, onDelete }) => {
  const { id, title, price, category, date } = expense;

  return (
    <div className="expense-item">
      <div className="expense-item-icon">
        {getCategoryIcon(category)}
      </div>
      <div className="expense-item-details">
        <h3 className="expense-item-title">{title}</h3>
        <span className="expense-item-date">{new Date(date).toLocaleDateString()}</span>
      </div>
      <div className="expense-item-price">
        ${Number(price).toFixed(2)}
      </div>
      <div className="expense-item-actions">
        <button className="action-btn edit-btn" onClick={() => onEdit(expense)} aria-label="Edit">
          <FaEdit />
        </button>
        <button className="action-btn delete-btn" onClick={() => onDelete(id, price)} aria-label="Delete">
          <FaTrashAlt />
        </button>
      </div>
    </div>
  );
};

export default ExpenseItem;
