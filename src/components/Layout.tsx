import React from 'react';
import ChatInterface from './ChatInterface';
import Header from './Header';
import { ThemeProvider } from '../contexts/ThemeContext';

const Layout: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="flex flex-col h-screen overflow-hidden">
        <Header />
        <main className="flex-1 overflow-hidden">
          <ChatInterface />
        </main>
      </div>
    </ThemeProvider>
  );
};

export default Layout;