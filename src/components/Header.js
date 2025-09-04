import React from 'react';

const Header = () => {
  return (
    <div className="card text-center mb-4">
      <h1 className="mb-3" style={{ 
        fontSize: '2.5rem', 
        fontWeight: '700',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text'
      }}>
        💰 Expense Tracker
      </h1>
      <p className="text-muted" style={{ fontSize: '1.1rem' }}>
        Keep track of your income and expenses
      </p>
    </div>
  );
};

export default Header;
