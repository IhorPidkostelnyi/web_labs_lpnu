import React from 'react';

const PrimaryButton = ({ children, onClick }) => {
  return (
    <button className="btn btn-primary" onClick={onClick}>
      {children}
    </button>
  );
};

export default PrimaryButton;