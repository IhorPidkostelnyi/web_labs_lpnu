import React from 'react';

const Select = ({ label, options = [] }) => {
  return (
    <select className="select-filter" aria-label={label}>
      <option value="">{label}</option>
      {options.map((option, index) => (
        <option key={index} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
};

export default Select;