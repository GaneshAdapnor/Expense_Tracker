import React from 'react';
import Transaction from './Transaction';

const TransactionList = ({ transactions, onDeleteTransaction }) => {
  // Format currency function
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  // Format date function
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="transaction-list">
      <h3>Transaction History</h3>
      {transactions.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '20px',
          color: '#666',
          fontStyle: 'italic'
        }}>
          No transactions yet. Add your first transaction!
        </div>
      ) : (
        <div>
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
      )}
    </div>
  );
};

export default TransactionList;

