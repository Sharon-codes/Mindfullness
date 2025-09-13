import React from 'react';

const Skeleton = ({ className = '' }) => {
  return (
    <div className={`skeleton rounded-soft ${className}`} />
  );
};

export default Skeleton;


