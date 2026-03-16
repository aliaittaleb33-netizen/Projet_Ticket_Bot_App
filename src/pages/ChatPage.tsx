import React from 'react';
import { Layout } from '../components/layout/Layout';
import { ChatInterface } from '../components/chat/ChatInterface';

export const ChatPage: React.FC = () => {
  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Assistant support IT
        </h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Discutez avec notre assistant virtuel pour obtenir de l'aide rapidement sur les problèmes courants.
        </p>
      </div>
      
      <ChatInterface />
    </Layout>
  );
};