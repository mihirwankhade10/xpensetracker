import React, { useState } from 'react';
import Modal from 'react-modal';
import './AddIncomeModal.css';

Modal.setAppElement('#root');

const AddIncomeModal = ({ isOpen, onRequestClose, onAddBalance }) => {
  const [amount, setAmount] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || isNaN(amount) || Number(amount) <= 0) return;
    
    onAddBalance(Number(amount));
    setAmount('');
    onRequestClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      className="custom-modal"
      overlayClassName="custom-overlay"
      contentLabel="Add Income"
    >
      <div className="modal-header">
        <h2>Add Balance</h2>
      </div>
      <form onSubmit={handleSubmit} className="modal-form">
        <input
          type="number"
          placeholder="Income Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="modal-input"
          required
        />
        <div className="modal-actions">
          <button type="submit" className="btn btn-submit">Add Balance</button>
          <button type="button" className="btn btn-cancel" onClick={onRequestClose}>Cancel</button>
        </div>
      </form>
    </Modal>
  );
};

export default AddIncomeModal;
