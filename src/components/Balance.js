import React from 'react';

const Balance = ({ balance }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <div className="card text-center mb-4">
      <h2 className="mb-3" style={{ fontSize: '1.5rem', color: '#555' }}>
        Your Balance
      </h2>
      <h1 className="mb-3" style={{ 
        fontSize: '3rem', 
        fontWeight: '700',
        color: balance >= 0 ? '#28a745' : '#dc3545'
      }}>
        {formatCurrency(balance)}
      </h1>
      <div style={{ 
        width: '60px', 
        height: '4px', 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        margin: '0 auto',
        borderRadius: '2px'
      }}></div>
    </div>
  );
};

export default Balance;
