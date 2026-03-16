import React from 'react';
import { Message } from '../types/chat';
import { formatTime } from '../utils/dateUtils';
import { CheckCircle, AlertCircle, Clock } from 'lucide-react';
import ActionButton from './ActionButton';

interface MessageItemProps {
  message: Message;
}

const MessageItem: React.FC<MessageItemProps> = ({ message }) => {
  const isUserMessage = message.sender === 'user';
  
  const getStatusIcon = () => {
    if (!message.status || isUserMessage) return null;
    
    switch (message.status) {
      case 'solved':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'escalated':
        return <AlertCircle className="h-4 w-4 text-amber-500" />;
      case 'in-progress':
        return <Clock className="h-4 w-4 text-blue-500" />;
      default:
        return null;
    }
  };

  return (
    <div className={`flex ${isUserMessage ? 'justify-end' : 'justify-start'}`}>
      <div 
        className={`max-w-[80%] md:max-w-[70%] rounded-2xl px-4 py-3 ${
          isUserMessage 
            ? 'bg-blue-500 text-white rounded-tr-none' 
            : 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm border border-slate-200 dark:border-slate-600 rounded-tl-none'
        }`}
      >
        <div className="flex items-start gap-2">
          <div className="flex-1">
            <p className={`text-sm md:text-base ${isUserMessage ? 'text-white' : 'text-slate-800 dark:text-white'}`}>
              {message.text}
            </p>
            
            {message.actions && message.actions.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {message.actions.map((action, index) => (
                  <ActionButton key={index} action={action} />
                ))}
              </div>
            )}
          </div>
          {getStatusIcon() && (
            <div className="mt-1 ml-2">
              {getStatusIcon()}
            </div>
          )}
        </div>
        
        <div className={`mt-1 text-xs ${isUserMessage ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'} flex justify-between items-center`}>
          <span>{formatTime(message.timestamp)}</span>
        </div>
      </div>
    </div>
  );
};

export default MessageItem;