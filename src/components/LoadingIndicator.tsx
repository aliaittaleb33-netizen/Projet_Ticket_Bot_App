import React from 'react';

const LoadingIndicator: React.FC = () => {
  return (
    <div className="flex items-center space-x-2 p-4 max-w-[70%] bg-white dark:bg-slate-700 rounded-2xl rounded-tl-none shadow-sm border border-slate-200 dark:border-slate-600">
      <div className="flex space-x-1.5">
        <div className="w-2.5 h-2.5 bg-slate-300 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
        <div className="w-2.5 h-2.5 bg-slate-300 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '200ms' }}></div>
        <div className="w-2.5 h-2.5 bg-slate-300 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '400ms' }}></div>
      </div>
    </div>
  );
};

export default LoadingIndicator;