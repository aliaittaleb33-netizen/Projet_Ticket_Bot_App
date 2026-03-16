import React, { useState, useRef, useEffect } from 'react';
import { useChatbotStore } from '../../stores/chatbotStore';
import { Button } from '../ui/Button';
import { Send, Info, Bot, RefreshCw, User as UserIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ChatInterface: React.FC = () => {
  const { messages, isTyping, handleUserMessage, clearMessages } = useChatbotStore();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (input.trim() === '') return;
    
    handleUserMessage(input);
    setInput('');
  };
  
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };
  
  return (
    <div className="flex h-[calc(100vh-12rem)] flex-col rounded-lg border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <div className="border-b border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-900">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900">
              <Bot size={20} className="text-primary-600 dark:text-primary-400" />
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                Assistant Support IT
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                En ligne
              </p>
            </div>
          </div>
          
          <button
            onClick={clearMessages}
            className="flex items-center rounded-md px-2 py-1 text-xs text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400"
          >
            <RefreshCw size={14} className="mr-1" />
            Nouvelle conversation
          </button>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-[80%] rounded-lg px-4 py-2 ${
                  message.role === 'user'
                    ? 'rounded-tr-none bg-primary-600 text-white'
                    : 'rounded-tl-none bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-white'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  {message.role === 'user' ? (
                    <UserIcon size={14} />
                  ) : (
                    <Bot size={14} />
                  )}
                  <span className="text-xs font-medium">
                    {message.role === 'user' ? 'Vous' : 'Assistant IT'}
                  </span>
                </div>
                <p className="text-sm">{message.content}</p>
              </div>
            </div>
          ))}
          
          <AnimatePresence>
            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex justify-start"
              >
                <div className="max-w-[80%] rounded-lg rounded-tl-none bg-gray-100 px-4 py-3 text-gray-900 dark:bg-gray-700 dark:text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <Bot size={14} />
                    <span className="text-xs font-medium">Assistant IT</span>
                  </div>
                  <div className="flex space-x-1">
                    <div className="h-2 w-2 animate-bounce rounded-full bg-gray-400 dark:bg-gray-500" />
                    <div className="h-2 w-2 animate-bounce rounded-full bg-gray-400 dark:bg-gray-500 [animation-delay:150ms]" />
                    <div className="h-2 w-2 animate-bounce rounded-full bg-gray-400 dark:bg-gray-500 [animation-delay:300ms]" />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
          <div ref={messagesEndRef} />
        </div>
      </div>
      
      <div className="border-t border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
        <div className="mb-2 flex items-center rounded-md bg-blue-50 p-2 text-xs text-blue-800 dark:bg-blue-900 dark:text-blue-100">
          <Info size={14} className="mr-1" />
          <span>
            Pour les questions complexes ou urgentes, veuillez créer un ticket de support.
          </span>
        </div>
        
        <form onSubmit={handleSubmit} className="flex items-center">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Écrivez votre message ici..."
            className="w-full resize-none rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 disabled:opacity-50 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-primary-400"
            rows={1}
            disabled={isTyping}
          />
          
          <Button
            type="submit"
            className="ml-2"
            disabled={isTyping || input.trim() === ''}
            rightIcon={<Send size={16} />}
          >
            Envoyer
          </Button>
        </form>
      </div>
    </div>
  );
};