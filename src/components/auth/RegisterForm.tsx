import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { UserPlus } from 'lucide-react';

const departments = [
  { value: 'it', label: 'IT' },
  { value: 'hr', label: 'Ressources Humaines' },
  { value: 'finance', label: 'Finance' },
  { value: 'marketing', label: 'Marketing' },
  { value: 'operations', label: 'Opérations' },
  { value: 'sales', label: 'Commercial' },
  { value: 'support', label: 'Support' },
  { value: 'other', label: 'Autre' },
];

const COOLDOWN_PERIOD = 15; // 15 seconds cooldown

export const RegisterForm: React.FC = () => {
  const { signUp } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [department, setDepartment] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    let timer: number;
    if (cooldown > 0) {
      timer = window.setInterval(() => {
        setCooldown((prev) => prev - 1);
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [cooldown]);

  const startCooldown = () => {
    setCooldown(COOLDOWN_PERIOD);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères.');
      setLoading(false);
      return;
    }

    try {
      const result = await signUp(email, password, {
        full_name: fullName,
        department,
        role: 'user', // Default role for new users
      });

      if (result?.error) {
        if (result.error.status === 429) {
          setError('Veuillez patienter quelques secondes avant de réessayer.');
          startCooldown();
        } else {
          setError("Une erreur est survenue lors de l'inscription. Veuillez réessayer.");
        }
      }
    } catch (err) {
      setError("Une erreur est survenue lors de l'inscription. Veuillez réessayer.");
      startCooldown();
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Input
          id="full-name"
          type="text"
          label="Nom complet"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Jean Dupont"
          required
        />
      </div>

      <div className="space-y-2">
        <Input
          id="email"
          type="email"
          label="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="votre.email@sntl-group.com"
          required
        />
      </div>

      <div className="space-y-2">
        <Select
          id="department"
          label="Département"
          value={department}
          onChange={setDepartment}
          options={departments}
          required
        />
      </div>

      <div className="space-y-2">
        <Input
          id="password"
          type="password"
          label="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      {error && (
        <div className="rounded-md bg-error-50 p-3 text-sm text-error-700">
          {error}
        </div>
      )}

      {cooldown > 0 && (
        <div className="text-sm text-gray-600 text-center">
          Vous pourrez réessayer dans {cooldown} secondes
        </div>
      )}

      <Button
        type="submit"
        className="w-full"
        isLoading={loading}
        leftIcon={<UserPlus size={16} />}
        disabled={loading || cooldown > 0}
      >
        {cooldown > 0 ? `Réessayer dans ${cooldown}s` : "S'inscrire"}
      </Button>
    </form>
  );
};