import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';
import { Message, Action } from '../types/chat';
import { generateResponse } from '../utils/chatUtils';
import { useAuth } from './AuthContext';

interface ChatContextType {
  messages: Message[];
  loading: boolean;
  sendMessage: (text: string) => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const useChat = (): ChatContextType => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};

interface ChatProviderProps {
  children: ReactNode;
}

export const ChatProvider: React.FC<ChatProviderProps> = ({ children }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const { supabase, user } = useAuth();

  // Fetch existing messages on mount
  useEffect(() => {
    const fetchMessages = async () => {
      if (!user) return;

      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .order('created_at', { ascending: true });

      if (error) {
        console.error('Error fetching messages:', error);
        return;
      }

      setMessages(data.map(msg => ({
        ...msg,
        timestamp: new Date(msg.created_at),
      })));
    };

    fetchMessages();
  }, [user, supabase]);

  const sendMessage = useCallback(async (text: string) => {
    if (!user) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: new Date(),
    };

    // Insert user message to Supabase
    const { error: userMsgError } = await supabase
      .from('messages')
      .insert({
        text: userMessage.text,
        sender: userMessage.sender,
        user_id: user.id,
      });

    if (userMsgError) {
      console.error('Error saving user message:', userMsgError);
      return;
    }

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    // Generate bot response
    const botResponse = generateResponse(text);
    
    // Insert bot response to Supabase
    const { error: botMsgError } = await supabase
      .from('messages')
      .insert({
        text: botResponse.text,
        sender: 'bot',
        status: botResponse.status,
        actions: botResponse.actions,
        user_id: user.id,
      });

    if (botMsgError) {
      console.error('Error saving bot message:', botMsgError);
      return;
    }

    setMessages((prev) => [...prev, {
      id: (Date.now() + 1).toString(),
      text: botResponse.text,
      sender: 'bot',
      timestamp: new Date(),
      status: botResponse.status,
      actions: botResponse.actions,
    }]);
    
    setLoading(false);
  }, [user, supabase]);

  const value = {
    messages,
    loading,
    sendMessage,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};