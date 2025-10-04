import React, { useState } from 'react';
import { useField } from 'formik';

const Input = ({
  label,
  type = 'text',
  placeholder,
  disabled = false,
  required = false,
  showPasswordToggle = false,
  leftIcon,
  rightIcon,
  className = '',
  ...props
}) => {
  const [field, meta, helpers] = useField(props);
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const hasError = meta.touched && meta.error;
  const hasSuccess = meta.touched && !meta.error && field.value;

  const inputType = type === 'password' && showPassword ? 'text' : type;

  const getInputClasses = () => {
    const baseClasses = 'w-full px-4 py-3 text-gray-900 placeholder-gray-500 bg-white border rounded-lg transition-all duration-200 ease-in-out focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed';
    
    let stateClasses = '';
    if (hasError) {
      stateClasses = 'input-error';
    } else if (hasSuccess) {
      stateClasses = 'input-success';
    } else {
      stateClasses = 'border-gray-300 input-focus';
    }

    const paddingClasses = leftIcon ? 'pl-12' : 'pl-4';
    const rightPaddingClasses = (rightIcon || (type === 'password' && showPasswordToggle)) ? 'pr-12' : 'pr-4';

    return `${baseClasses} ${stateClasses} ${paddingClasses} ${rightPaddingClasses} ${className}`;
  };

  const getLabelClasses = () => {
    const baseClasses = 'block text-sm font-medium mb-2 transition-colors duration-200';
    const colorClasses = hasError ? 'text-error-600' : 'text-gray-700';
    return `${baseClasses} ${colorClasses}`;
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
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
        {leftIcon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <div className="text-gray-400">
              {leftIcon}
            </div>
          </div>
        )}

        <input
          {...field}
          {...props}
          type={inputType}
          placeholder={placeholder}
          disabled={disabled}
          className={getInputClasses()}
          onFocus={() => setIsFocused(true)}
          onBlur={(e) => {
            setIsFocused(false);
            field.onBlur(e);
          }}
        />

        {rightIcon && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <div className="text-gray-400">
              {rightIcon}
            </div>
          </div>
        )}

        {type === 'password' && showPasswordToggle && (
          <button
            type="button"
            className="absolute inset-y-0 right-0 pr-3 flex items-center"
            onClick={togglePasswordVisibility}
          >
            <div className="text-gray-400 hover:text-gray-600 transition-colors duration-200">
              {showPassword ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              )}
            </div>
          </button>
        )}

        {hasSuccess && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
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

export default Input;
