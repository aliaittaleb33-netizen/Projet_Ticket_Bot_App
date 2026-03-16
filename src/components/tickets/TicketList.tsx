import React from 'react';
import { Link } from 'react-router-dom';
import { useTicketStore } from '../../stores/ticketStore';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { ClockIcon, MessageSquare } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';

export const TicketList: React.FC = () => {
  const { tickets, loading, error } = useTicketStore();

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'open':
        return <Badge variant="primary">Ouvert</Badge>;
      case 'in_progress':
        return <Badge variant="warning">En cours</Badge>;
      case 'resolved':
        return <Badge variant="success">Résolu</Badge>;
      case 'closed':
        return <Badge variant="default">Fermé</Badge>;
      default:
        return <Badge variant="default">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'low':
        return <Badge className="bg-blue-100 text-blue-800">Faible</Badge>;
      case 'medium':
        return <Badge className="bg-yellow-100 text-yellow-800">Moyenne</Badge>;
      case 'high':
        return <Badge className="bg-orange-100 text-orange-800">Élevée</Badge>;
      case 'critical':
        return <Badge className="bg-red-100 text-red-800">Critique</Badge>;
      default:
        return <Badge>{priority}</Badge>;
    }
  };

  if (loading) {
    return <div className="text-center py-10">Chargement des tickets...</div>;
  }

  if (error) {
    return (
      <div className="rounded-md bg-error-50 p-4 text-sm text-error-700">
        Une erreur est survenue: {error}
      </div>
    );
  }

  if (tickets.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-gray-600 dark:text-gray-400">
          Vous n'avez pas encore de tickets.
        </p>
        <Link
          to="/tickets/new"
          className="mt-4 inline-block rounded-md bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700"
        >
          Créer un ticket
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {tickets.map((ticket) => (
        <Card
          key={ticket.id}
          hoverable
          className="transition-all hover:border-primary-300"
        >
          <CardHeader>
            <div className="flex justify-between items-center">
              {getStatusBadge(ticket.status)}
              {getPriorityBadge(ticket.priority)}
            </div>
            <CardTitle className="mt-2">
              <Link
                to={`/tickets/${ticket.id}`}
                className="hover:text-primary-600 dark:hover:text-primary-400"
              >
                {ticket.title}
              </Link>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
              {ticket.description}
            </p>
            <div className="mt-4">
              <Badge variant="secondary" className="mr-2">
                {ticket.category}
              </Badge>
            </div>
          </CardContent>
          <CardFooter className="text-xs text-gray-500 dark:text-gray-400 flex justify-between">
            <div className="flex items-center">
              <ClockIcon size={14} className="mr-1" />
              <span>
                {formatDistanceToNow(new Date(ticket.created_at), {
                  addSuffix: true,
                  locale: fr,
                })}
              </span>
            </div>
            <div className="flex items-center">
              <MessageSquare size={14} className="mr-1" />
              <span>3 messages</span>
            </div>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
};