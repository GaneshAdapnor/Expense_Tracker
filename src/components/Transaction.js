import React from 'react';

const Transaction = ({ transaction, onDelete, formatCurrency, formatDate }) => {
  const isIncome = transaction.type === 'income';
  
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px',
      margin: '10px 0',
      background: isIncome ? '#f8fff9' : '#fff8f8',
      border: `2px solid ${isIncome ? '#28a745' : '#dc3545'}`,
      borderRadius: '10px',
      transition: 'all 0.2s ease'
    }}>
      <div style={{ flex: 1 }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          marginBottom: '5px'
        }}>
          <span style={{ 
            fontSize: '1.2rem', 
            marginRight: '8px',
            color: isIncome ? '#28a745' : '#dc3545'
          }}>
            {isIncome ? '💚' : '❌'}
          </span>
          <h4 style={{ 
            margin: 0, 
            color: '#333',
            fontSize: '1.1rem'
          }}>
            {transaction.text}
          </h4>
        </div>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <small className="text-muted" style={{ fontSize: '0.85rem' }}>
            {formatDate(transaction.date)}
          </small>
          <span style={{
            fontSize: '1.1rem',
            fontWeight: '600',
            color: isIncome ? '#28a745' : '#dc3545'
          }}>
            {isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
          </span>
        </div>
      </div>
      
      <button
        onClick={() => onDelete(transaction.id)}
        className="btn btn-danger"
        style={{
          padding: '8px 16px',
          fontSize: '0.9rem',
          marginLeft: '15px'
        }}
      >
        🗑️
      </button>
    </div>
  );
};

export default Transaction;
