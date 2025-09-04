import React, { useState } from 'react';

const AddTransaction = ({ onAddTransaction }) => {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!text.trim() || !amount.trim()) {
      alert('Please add a text and amount');
      return;
    }

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    onAddTransaction({
      text: text.trim(),
      amount: numAmount,
      type
    });

    // Reset form
    setText('');
    setAmount('');
    setType('expense');
  };

  return (
    <div className="card">
      <h3 className="mb-3">Add New Transaction</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="text">Description</label>
          <input
            type="text"
            id="text"
            className="form-control"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter description..."
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="amount">Amount</label>
          <input
            type="number"
            id="amount"
            className="form-control"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount..."
            step="0.01"
            min="0.01"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="type">Transaction Type</label>
          <select
            id="type"
            className="form-control"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>
        
        <button type="submit" className="btn" style={{ width: '100%' }}>
          {type === 'income' ? '➕ Add Income' : '➖ Add Expense'}
        </button>
      </form>
      
      <div className="text-center mt-3">
        <small className="text-muted">
          💡 Tip: All transactions are automatically saved to your browser
        </small>
      </div>
    </div>
  );
};

export default AddTransaction;
