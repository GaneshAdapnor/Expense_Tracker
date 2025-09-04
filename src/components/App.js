import React from 'react';
import Transaction from './Transaction';

const TransactionList = ({ transactions, onDeleteTransaction }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (transactions.length === 0) {
    return (
      <div className="card">
        <h3 className="mb-3">Transaction History</h3>
        <div className="text-center text-muted" style={{ padding: '40px 20px' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📊</div>
          <p>No transactions yet</p>
          <p style={{ fontSize: '0.9rem' }}>Add your first income or expense to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h3 className="mb-3">Transaction History</h3>
      <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
        {transactions.map(transaction => (
          <Transaction
            key={transaction.id}
            transaction={transaction}
            onDelete={onDeleteTransaction}
            formatCurrency={formatCurrency}
            formatDate={formatDate}
          />
        ))}
      </div>
    </div>
  );
};

export default TransactionList;
