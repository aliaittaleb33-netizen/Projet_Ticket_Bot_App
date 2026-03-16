import React, { forwardRef } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  id: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, id, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={id}
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
          >
            {label}
          </label>
        )}
        
        <input
          ref={ref}
          id={id}
          className={`
            w-full rounded-md border border-gray-300 px-3 py-2
            text-gray-900 placeholder-gray-500 shadow-sm focus:border-primary-500
            focus:outline-none focus:ring-1 focus:ring-primary-500
            dark:border-gray-600 dark:bg-gray-800 dark:text-white
            dark:placeholder-gray-400 dark:focus:border-primary-400
            ${error ? 'border-error-500 focus:border-error-500 focus:ring-error-500' : ''}
            ${className}
          `}
          {...props}
        />
        
        {error && (
          <p className="mt-1 text-sm text-error-500">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';