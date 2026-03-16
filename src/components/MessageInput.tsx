import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, X } from 'lucide-react';
import { useChat } from '../contexts/ChatContext';

const MessageInput: React.FC = () => {
  const [input, setInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const { sendMessage, loading } = useChat();

  // Auto-focus the input field when component mounts
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Auto-resize textarea as content grows
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
      inputRef.current.style.height = `${Math.min(inputRef.current.scrollHeight, 120)}px`;
    }
  }, [input]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (input.trim() && !loading) {
      sendMessage(input.trim());
      setInput('');
      
      // Reset height
      if (inputRef.current) {
        inputRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const toggleRecording = () => {
    // In a real implementation, this would use the Web Speech API
    setIsRecording(!isRecording);
  };

  return (
    <form onSubmit={handleSubmit} className="relative">
      <div className="flex items-end border rounded-lg focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 bg-white dark:bg-slate-800 dark:border-slate-600">
        <textarea
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your IT support question..."
          className="flex-1 max-h-32 py-3 pl-4 pr-10 bg-transparent border-0 focus:ring-0 resize-none text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
          rows={1}
          disabled={loading}
        />
        <div className="flex items-center pr-3 pb-3">
          {isRecording ? (
            <button
              type="button"
              onClick={toggleRecording}
              className="p-1.5 rounded-full bg-red-500 text-white"
              aria-label="Stop recording"
            >
              <X className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={toggleRecording}
              className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400"
              aria-label="Start voice input"
            >
              <Mic className="h-4 w-4" />
            </button>
          )}
          
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className={`ml-2 p-1.5 rounded-full ${
              input.trim() && !loading
                ? 'bg-blue-500 text-white hover:bg-blue-600 transition-colors'
                : 'bg-slate-200 dark:bg-slate-700 text-slate-400 dark:text-slate-500 cursor-not-allowed'
            }`}
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </form>
  );
};

export default MessageInput;