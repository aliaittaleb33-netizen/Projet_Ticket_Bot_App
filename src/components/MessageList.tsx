import React from 'react';
import { Message } from '../types/chat';
import MessageItem from './MessageItem';
import LoadingIndicator from './LoadingIndicator';

interface MessageListProps {
  messages: Message[];
  isLoading: boolean;
}

const MessageList: React.FC<MessageListProps> = ({ messages, isLoading }) => {
  return (
    <div className="space-y-4">
      {messages.map((message) => (
        <MessageItem key={message.id} message={message} />
      ))}
      
      {isLoading && (
        <div className="py-2">
          <LoadingIndicator />
        </div>
      )}
    </div>
  );
};

export default MessageList;