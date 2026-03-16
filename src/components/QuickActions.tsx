import React from 'react';
import { useChat } from '../contexts/ChatContext';
import { Wifi, Key, Monitor, DownloadCloud, HardDrive, Printer } from 'lucide-react';

const QuickActions: React.FC = () => {
  const { sendMessage } = useChat();

  const actions = [
    { 
      icon: <Wifi className="h-5 w-5" />, 
      label: 'VPN Access', 
      query: "I can't access the VPN" 
    },
    { 
      icon: <Key className="h-5 w-5" />, 
      label: 'Password Reset', 
      query: "I need to reset my password" 
    },
    { 
      icon: <Monitor className="h-5 w-5" />, 
      label: 'Software Issues', 
      query: "My application is not working" 
    },
    { 
      icon: <DownloadCloud className="h-5 w-5" />, 
      label: 'Software Request', 
      query: "I need to install new software" 
    },
    { 
      icon: <HardDrive className="h-5 w-5" />, 
      label: 'Hardware Issues', 
      query: "My computer is running slow" 
    },
    { 
      icon: <Printer className="h-5 w-5" />, 
      label: 'Printer Setup', 
      query: "I need help setting up a printer" 
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      {actions.map((action, index) => (
        <button
          key={index}
          onClick={() => sendMessage(action.query)}
          className="flex items-center p-3 bg-white dark:bg-slate-700 rounded-lg border border-slate-200 dark:border-slate-600 shadow-sm hover:shadow transition-shadow text-left"
        >
          <div className="mr-3 text-blue-500 dark:text-blue-400">
            {action.icon}
          </div>
          <div>
            <span className="text-sm font-medium text-slate-700 dark:text-white">
              {action.label}
            </span>
          </div>
        </button>
      ))}
    </div>
  );
};

export default QuickActions;