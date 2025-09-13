import React from 'react';

const Card = ({ className = '', children }) => {
  return (
    <div className={`conversation-card ${className}`}>
      {children}
    </div>
  );
};

export default Card;


