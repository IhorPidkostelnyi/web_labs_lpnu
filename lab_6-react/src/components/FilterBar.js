import React from 'react';
import Select from './Select';
import PrimaryButton from './PrimaryButton';

const FilterBar = () => {
  const options = ['Option 1', 'Option 2', 'Option 3'];

  return (
    <div className="filter-bar">
      <Select label="Filter 1" options={options} />
      <Select label="Filter 2" options={options} />
      <Select label="Filter 3" options={options} />
      <PrimaryButton>Apply</PrimaryButton>
    </div>
  );
};

export default FilterBar;