import React, { useState } from 'react';
import { Layout } from '../components/layout/Layout';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Search, FolderOpen, FileText, Monitor, Wifi, Mail, Shield, Users, HardDrive } from 'lucide-react';

const categories = [
  {
    id: 'hardware',
    name: 'Matériel',
    icon: <HardDrive size={24} className="text-blue-500" />,
    articles: [
      'Guide de dépannage pour les imprimantes',
      'Problèmes courants avec les ordinateurs portables',
      'Comment connecter des périphériques externes',
    ],
  },
  {
    id: 'software',
    name: 'Logiciels',
    icon: <Monitor size={24} className="text-green-500" />,
    articles: [
      'Installation de logiciels approuvés',
      'Résolution des problèmes de Microsoft Office',
      'Mises à jour de Windows',
    ],
  },
  {
    id: 'network',
    name: 'Réseau',
    icon: <Wifi size={24} className="text-purple-500" />,
    articles: [
      'Guide de dépannage réseau',
      'Connexion au Wi-Fi de l\'entreprise',
      'Problèmes de connexion Internet',
    ],
  },
  {
    id: 'email',
    name: 'Email',
    icon: <Mail size={24} className="text-red-500" />,
    articles: [
      'Configuration de la messagerie sur mobile',
      'Résolution des problèmes d\'email courants',
      'Gestion des dossiers et règles',
    ],
  },
  {
    id: 'security',
    name: 'Sécurité',
    icon: <Shield size={24} className="text-orange-500" />,
    articles: [
      'Bonnes pratiques de sécurité',
      'Comment identifier les emails de phishing',
      'Gestion des mots de passe',
    ],
  },
  {
    id: 'accounts',
    name: 'Comptes',
    icon: <Users size={24} className="text-indigo-500" />,
    articles: [
      'Réinitialisation de mot de passe',
      'Accès aux systèmes d\'entreprise',
      'Demande de nouveaux accès',
    ],
  },
];

const featuredArticles = [
  {
    id: 1,
    title: 'Comment réinitialiser votre mot de passe',
    category: 'Comptes',
    views: 1245,
  },
  {
    id: 2,
    title: 'Résoudre les problèmes de connexion VPN',
    category: 'Réseau',
    views: 982,
  },
  {
    id: 3,
    title: 'Guide de dépannage pour les imprimantes',
    category: 'Matériel',
    views: 764,
  },
  {
    id: 4,
    title: 'Comment identifier et éviter les emails de phishing',
    category: 'Sécurité',
    views: 657,
  },
];

export const KnowledgeBasePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Base de connaissances
        </h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Trouvez des solutions à des problèmes courants et des guides d'utilisation
        </p>
      </div>
      
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Rechercher dans la base de connaissances..."
            className="w-full rounded-md border border-gray-300 py-3 pl-10 pr-4 text-gray-900 placeholder-gray-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
      
      <div className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white">
          Articles populaires
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {featuredArticles.map((article) => (
            <Card key={article.id} hoverable>
              <CardHeader className="pb-2">
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  {article.category} • {article.views} vues
                </div>
                <CardTitle className="text-base">
                  <a
                    href={`/knowledge-base/article/${article.id}`}
                    className="hover:text-primary-600 dark:hover:text-primary-400"
                  >
                    {article.title}
                  </a>
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                  <FileText size={14} className="mr-1" />
                  <span>Mis à jour il y a 3 jours</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      
      <div>
        <h2 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white">
          Parcourir par catégorie
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Card key={category.id} hoverable>
              <CardHeader className="pb-3">
                <div className="flex items-center">
                  <div className="mr-3 rounded-full bg-gray-100 p-2 dark:bg-gray-700">
                    {category.icon}
                  </div>
                  <CardTitle>{category.name}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="ml-2 space-y-2">
                  {category.articles.map((article, index) => (
                    <li key={index} className="flex items-start">
                      <FileText size={14} className="mr-2 mt-1 flex-shrink-0 text-gray-500" />
                      <a
                        href={`/knowledge-base/${category.id}/${index + 1}`}
                        className="text-sm text-gray-700 hover:text-primary-600 dark:text-gray-300 dark:hover:text-primary-400"
                      >
                        {article}
                      </a>
                    </li>
                  ))}
                </ul>
                <a
                  href={`/knowledge-base/category/${category.id}`}
                  className="mt-4 inline-flex items-center text-sm font-medium text-primary-600 hover:underline dark:text-primary-400"
                >
                  <FolderOpen size={14} className="mr-1" />
                  Voir tous les articles
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
};