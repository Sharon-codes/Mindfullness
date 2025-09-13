import React from 'react';

const Page = ({ className = '', children }) => {
  return (
    <div className={`min-h-screen bg-background ${className}`}>
      {children}
    </div>
  );
};

export default Page;


