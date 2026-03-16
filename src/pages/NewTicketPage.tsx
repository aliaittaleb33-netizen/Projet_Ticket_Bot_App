import React from 'react';
import { Layout } from '../components/layout/Layout';
import { NewTicketForm } from '../components/tickets/NewTicketForm';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const NewTicketPage: React.FC = () => {
  return (
    <Layout>
      <div className="mb-6">
        <Link
          to="/tickets"
          className="inline-flex items-center text-sm text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400"
        >
          <ArrowLeft size={16} className="mr-1" />
          Retour aux tickets
        </Link>
        
        <h1 className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">
          Créer un nouveau ticket
        </h1>
        
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Décrivez votre problème en détail pour que notre équipe de support puisse vous aider efficacement.
        </p>
      </div>
      
      <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <NewTicketForm />
      </div>
    </Layout>
  );
};