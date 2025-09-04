import React from 'react';

const IncomeExpenses = ({ income, expenses }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <div className="grid mb-4">
      <div className="card text-center" style={{ 
        borderTop: '4px solid #28a745',
        background: 'linear-gradient(135deg, #f8fff9 0%, #ffffff 100%)'
      }}>
        <h3 className="mb-3" style={{ color: '#28a745', fontSize: '1.3rem' }}>
          💚 Income
        </h3>
        <p className="text-success" style={{ 
          fontSize: '2rem', 
          fontWeight: '700',
          margin: '0'
        }}>
          {formatCurrency(income)}
        </p>
      </div>
      
      <div className="card text-center" style={{ 
        borderTop: '4px solid #dc3545',
        background: 'linear-gradient(135deg, #fff8f8 0%, #ffffff 100%)'
      }}>
        <h3 className="mb-3" style={{ color: '#dc3545', fontSize: '1.3rem' }}>
          ❌ Expenses
        </h3>
        <p className="text-danger" style={{ 
          fontSize: '2rem', 
          fontWeight: '700',
          margin: '0'
        }}>
          {formatCurrency(expenses)}
        </p>
      </div>
    </div>
  );
};

export default IncomeExpenses;
