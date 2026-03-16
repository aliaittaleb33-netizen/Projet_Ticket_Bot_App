import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { PlusCircle, Inbox, MessageSquare, FileQuestion, CheckCircle } from 'lucide-react';

export const HomePage: React.FC = () => {
  const { user } = useAuth();
  
  if (!user) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            Support IT SNTL Group
          </h1>
          <p className="mt-4 max-w-xl text-xl text-gray-600 dark:text-gray-400">
            Bienvenue sur la plateforme de support informatique interne de SNTL Group.
          </p>
          <p className="mt-2 max-w-xl text-gray-600 dark:text-gray-400">
            Connectez-vous pour accéder à nos services de support.
          </p>
          <div className="mt-8">
            <Link
              to="/login"
              className="rounded-md bg-primary-600 px-4 py-2 text-white hover:bg-primary-700"
            >
              Se connecter
            </Link>
          </div>
        </div>
      </Layout>
    );
  }
  
  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Bonjour, {user.full_name} 👋
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Bienvenue sur votre portail de support IT. Comment pouvons-nous vous aider aujourd'hui ?
        </p>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card hoverable className="border-l-4 border-l-primary-500">
          <CardHeader>
            <CardTitle className="flex items-center">
              <PlusCircle className="mr-2 text-primary-500" size={20} />
              Nouveau ticket
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Créez un nouveau ticket pour obtenir de l'aide de notre équipe de support.
            </p>
            <Link to="/tickets/new">
              <Button className="mt-4">Créer un ticket</Button>
            </Link>
          </CardContent>
        </Card>
        
        <Card hoverable className="border-l-4 border-l-blue-500">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Inbox className="mr-2 text-blue-500" size={20} />
              Mes tickets
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Consultez et gérez vos tickets de support existants.
            </p>
            <Link to="/tickets">
              <Button variant="outline" className="mt-4">Voir mes tickets</Button>
            </Link>
          </CardContent>
        </Card>
        
        <Card hoverable className="border-l-4 border-l-secondary-500">
          <CardHeader>
            <CardTitle className="flex items-center">
              <MessageSquare className="mr-2 text-secondary-500" size={20} />
              Chat avec l'assistant
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Posez vos questions à notre assistant virtuel pour une aide immédiate.
            </p>
            <Link to="/chat">
              <Button variant="outline" className="mt-4">Démarrer le chat</Button>
            </Link>
          </CardContent>
        </Card>
        
        <Card hoverable className="border-l-4 border-l-green-500">
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileQuestion className="mr-2 text-green-500" size={20} />
              Base de connaissances
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Consultez nos articles et guides pour résoudre les problèmes courants.
            </p>
            <Link to="/knowledge-base">
              <Button variant="outline" className="mt-4">Consulter les articles</Button>
            </Link>
          </CardContent>
        </Card>
        
        <Card hoverable className="border-l-4 border-l-purple-500 md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center">
              <CheckCircle className="mr-2 text-purple-500" size={20} />
              Résolutions rapides
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Essayez ces solutions rapides pour les problèmes courants:
              </p>
              <ul className="ml-6 list-disc space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>
                  <span className="font-medium">Problèmes de mot de passe:</span>{' '}
                  <Link to="/password-reset" className="text-primary-600 hover:underline dark:text-primary-400">
                    Réinitialiser votre mot de passe
                  </Link>
                </li>
                <li>
                  <span className="font-medium">Problèmes de VPN:</span>{' '}
                  <Link to="/knowledge-base/vpn-troubleshooting" className="text-primary-600 hover:underline dark:text-primary-400">
                    Guide de dépannage VPN
                  </Link>
                </li>
                <li>
                  <span className="font-medium">Problèmes d'email:</span>{' '}
                  <Link to="/knowledge-base/email-issues" className="text-primary-600 hover:underline dark:text-primary-400">
                    Résoudre les problèmes d'email courants
                  </Link>
                </li>
                <li>
                  <span className="font-medium">Problèmes de connexion:</span>{' '}
                  <Link to="/knowledge-base/network-connectivity" className="text-primary-600 hover:underline dark:text-primary-400">
                    Guide de dépannage réseau
                  </Link>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};