import React from 'react';

const FormError = ({ children }) => {
  if (!children) return null;
  
  return (
    <div style={{ color: 'red', fontSize: '14px', marginTop: '5px' }}>
      {children}
    </div>
  );
};

export default FormError;