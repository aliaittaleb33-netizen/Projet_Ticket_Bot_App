import React from 'react';
import { useChat } from '../contexts/ChatContext';
import { Action } from '../types/chat';

interface ActionButtonProps {
  action: Action;
}

const ActionButton: React.FC<ActionButtonProps> = ({ action }) => {
  const { sendMessage } = useChat();

  const handleClick = () => {
    if (action.type === 'link') {
      window.open(action.url, '_blank');
    } else if (action.type === 'button') {
      sendMessage(action.value);
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`px-3 py-1.5 text-sm rounded-full transition-colors ${
        action.type === 'link' 
          ? 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-600 dark:text-slate-200 dark:hover:bg-slate-500'
          : 'bg-blue-100 text-blue-700 hover:bg-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:hover:bg-blue-800/40'
      }`}
    >
      {action.label}
    </button>
  );
};

export default ActionButton;