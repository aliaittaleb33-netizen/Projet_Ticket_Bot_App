import React, { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTicketStore } from '../stores/ticketStore';
import { Layout } from '../components/layout/Layout';
import { TicketList } from '../components/tickets/TicketList';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { PlusCircle, Filter, ArrowDownUp } from 'lucide-react';

export const TicketsPage: React.FC = () => {
  const { user } = useAuth();
  const { fetchTickets } = useTicketStore();
  
  useEffect(() => {
    if (user) {
      fetchTickets(user.id);
    }
  }, [user, fetchTickets]);
  
  return (
    <Layout>
      <div className="mb-6 flex flex-col justify-between sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Mes tickets de support
          </h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Consultez et gérez vos demandes de support
          </p>
        </div>
        
        <div className="mt-4 sm:mt-0">
          <Link to="/tickets/new">
            <Button leftIcon={<PlusCircle size={16} />}>
              Nouveau ticket
            </Button>
          </Link>
        </div>
      </div>
      
      <div className="mb-6 flex flex-col justify-between rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800 sm:flex-row sm:items-center">
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" leftIcon={<Filter size={14} />}>
            Filtrer
          </Button>
          <Button variant="outline" size="sm" leftIcon={<ArrowDownUp size={14} />}>
            Trier
          </Button>
        </div>
        
        <div className="mt-4 sm:mt-0">
          <div className="relative">
            <input
              type="text"
              placeholder="Rechercher un ticket..."
              className="w-full rounded-md border border-gray-300 pl-3 pr-10 py-1.5 text-sm text-gray-900 placeholder-gray-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 sm:w-64"
            />
            <span className="absolute inset-y-0 right-0 flex items-center pr-2">
              <svg
                className="h-4 w-4 text-gray-400"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </span>
          </div>
        </div>
      </div>
      
      <TicketList />
    </Layout>
  );
};