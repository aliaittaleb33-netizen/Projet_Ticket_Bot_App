import React, { useEffect, useRef } from 'react';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import QuickActions from './QuickActions';
import { useChat } from '../contexts/ChatContext';

const ChatInterface: React.FC = () => {
  const { messages, loading } = useChat();
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-800">
      <div className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="max-w-3xl mx-auto">
          {messages.length === 0 && (
            <div className="text-center py-20">
              <h2 className="text-2xl font-medium text-slate-700 dark:text-slate-300 mb-4">
                Welcome to IT Support Assistant
              </h2>
              <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-md mx-auto">
                How can I help you today? You can ask me about password resets, VPN access, 
                software installations, and other IT-related questions.
              </p>
              <QuickActions />
            </div>
          )}
          
          {messages.length > 0 && (
            <>
              <MessageList messages={messages} isLoading={loading} />
              <div ref={endOfMessagesRef} />
            </>
          )}
        </div>
      </div>
      
      <div className="border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <MessageInput />
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;