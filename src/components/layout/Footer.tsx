import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Facebook, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-auto bg-white py-6 shadow-inner dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center md:flex-row md:justify-between">
          <div className="mb-4 flex items-center md:mb-0">
            <img
              src="/src/assets/logo.png"
              alt="SNTL Group Logo"
              className="h-8 w-auto"
            />
            <span className="ml-2 text-lg font-semibold text-primary-950 dark:text-white">
              SNTL Group
            </span>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-600 dark:text-gray-400">
            <Link to="/privacy" className="hover:text-primary-600 dark:hover:text-primary-400">
              Politique de confidentialité
            </Link>
            <Link to="/terms" className="hover:text-primary-600 dark:hover:text-primary-400">
              Conditions d'utilisation
            </Link>
            <Link to="/help" className="hover:text-primary-600 dark:hover:text-primary-400">
              Aide
            </Link>
            <Link to="/contact" className="hover:text-primary-600 dark:hover:text-primary-400">
              Contact
            </Link>
          </div>
          
          <div className="mt-4 flex space-x-4 md:mt-0">
            <a
              href="#"
              aria-label="Twitter"
              className="text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400"
            >
              <Twitter size={20} />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400"
            >
              <Facebook size={20} />
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="#"
              aria-label="GitHub"
              className="text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400"
            >
              <Github size={20} />
            </a>
          </div>
        </div>
        
        <div className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>© {new Date().getFullYear()} SNTL Group. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};