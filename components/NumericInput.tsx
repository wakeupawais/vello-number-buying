import React, { ChangeEvent, InputHTMLAttributes } from 'react';
import DebouncedInput from './DebouncedInput';

interface NumericInputProps extends InputHTMLAttributes<HTMLInputElement> {
  maxDigits?: number;
}

function NumericInput({ maxDigits = 3, ...props }: NumericInputProps)  {
  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target.value.replace(/[^0-9]/g, '');
    if (input.length <= maxDigits) {
      event.target.value = input;
      props.onChange && props.onChange(event);
    }
  };

  return (
    // <DebouncedInput
    //   // value={globalFilter ?? ''}
    //   // onChange={value => setGlobalFilter(String(value))}
    //   {...props} 
    //   onChange={handleInputChange}
    //   placeholder="Search all columns..."
    // />
    <input {...props} onChange={handleInputChange} />
  ) 
};

export default NumericInput;