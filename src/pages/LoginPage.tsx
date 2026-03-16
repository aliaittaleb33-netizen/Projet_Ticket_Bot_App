import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { LoginForm } from '../components/auth/LoginForm';
import { RegisterForm } from '../components/auth/RegisterForm';
import { motion, AnimatePresence } from 'framer-motion';

export const LoginPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');

  return (
    <Layout>
      <div className="mx-auto flex max-w-md flex-col items-center py-12">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {activeTab === 'login' ? 'Connexion' : 'Inscription'}
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            {activeTab === 'login'
              ? 'Connectez-vous à votre compte pour accéder au support IT'
              : 'Créez un compte pour accéder au support IT'}
          </p>
        </div>

        <div className="w-full rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="mb-6 flex">
            <button
              onClick={() => setActiveTab('login')}
              className={`flex-1 border-b-2 pb-2 text-center text-sm font-medium transition-colors ${
                activeTab === 'login'
                  ? 'border-primary-600 text-primary-600 dark:border-primary-400 dark:text-primary-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
            >
              Se connecter
            </button>
            <button
              onClick={() => setActiveTab('register')}
              className={`flex-1 border-b-2 pb-2 text-center text-sm font-medium transition-colors ${
                activeTab === 'register'
                  ? 'border-primary-600 text-primary-600 dark:border-primary-400 dark:text-primary-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
            >
              S'inscrire
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'login' ? <LoginForm /> : <RegisterForm />}
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {activeTab === 'login' ? (
                <>
                  Pas encore de compte ?{' '}
                  <button
                    onClick={() => setActiveTab('register')}
                    className="text-primary-600 hover:underline dark:text-primary-400"
                  >
                    S'inscrire
                  </button>
                </>
              ) : (
                <>
                  Déjà un compte ?{' '}
                  <button
                    onClick={() => setActiveTab('login')}
                    className="text-primary-600 hover:underline dark:text-primary-400"
                  >
                    Se connecter
                  </button>
                </>
              )}
            </p>
          </div>
        </div>

        <div className="mt-4 text-center">
          <Link
            to="/forgot-password"
            className="text-sm text-primary-600 hover:underline dark:text-primary-400"
          >
            Mot de passe oublié ?
          </Link>
        </div>
      </div>
    </Layout>
  );
};