import React from 'react';
import { useField } from 'formik';

const Select = ({
  label,
  placeholder = 'Select an option',
  disabled = false,
  required = false,
  options = [],
  className = '',
  ...props
}) => {
  const [field, meta, helpers] = useField(props);

  const hasError = meta.touched && meta.error;
  const hasSuccess = meta.touched && !meta.error && field.value;

  const getSelectClasses = () => {
    const baseClasses = 'w-full px-4 py-3 text-gray-900 bg-white border rounded-lg transition-all duration-200 ease-in-out focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed appearance-none cursor-pointer';
    
    let stateClasses = '';
    if (hasError) {
      stateClasses = 'input-error';
    } else if (hasSuccess) {
      stateClasses = 'input-success';
    } else {
      stateClasses = 'border-gray-300 input-focus';
    }

    return `${baseClasses} ${stateClasses} ${className}`;
  };

  const getLabelClasses = () => {
    const baseClasses = 'block text-sm font-medium mb-2 transition-colors duration-200';
    const colorClasses = hasError ? 'text-error-600' : 'text-gray-700';
    return `${baseClasses} ${colorClasses}`;
  };

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={field.name} className={getLabelClasses()}>
          {label}
          {required && <span className="text-error-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        <select
          {...field}
          {...props}
          disabled={disabled}
          className={getSelectClasses()}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>

        {hasSuccess && (
          <div className="absolute top-3 right-8 flex items-center pointer-events-none">
            <svg className="w-5 h-5 text-success-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
        )}
      </div>

      {hasError && (
        <div className="mt-2 flex items-center">
          <svg className="w-4 h-4 text-error-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <span className="text-sm text-error-600">{meta.error}</span>
        </div>
      )}

      {hasSuccess && (
        <div className="mt-2 flex items-center">
          <svg className="w-4 h-4 text-success-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          <span className="text-sm text-success-600">Looks good!</span>
        </div>
      )}
    </div>
  );
};

export default Select;
