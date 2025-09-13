import React from 'react';

const RouteTransition = ({ children }) => {
  return (
    <div className="animate-fade-in">
      {children}
    </div>
  );
};

export default RouteTransition;


