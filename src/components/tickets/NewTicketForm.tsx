import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTicketStore } from '../../stores/ticketStore';
import { Input } from '../ui/Input';
import { TextArea } from '../ui/TextArea';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { Ticket, FilePlus } from 'lucide-react';

const priorityOptions = [
  { value: 'low', label: 'Faible' },
  { value: 'medium', label: 'Moyenne' },
  { value: 'high', label: 'Élevée' },
  { value: 'critical', label: 'Critique' },
];

const categoryOptions = [
  { value: 'hardware', label: 'Matériel' },
  { value: 'software', label: 'Logiciel' },
  { value: 'network', label: 'Réseau' },
  { value: 'email', label: 'Email' },
  { value: 'account', label: 'Compte utilisateur' },
  { value: 'vpn', label: 'VPN/Accès à distance' },
  { value: 'security', label: 'Sécurité' },
  { value: 'other', label: 'Autre' },
];

export const NewTicketForm: React.FC = () => {
  const { user } = useAuth();
  const { createTicket } = useTicketStore();
  const navigate = useNavigate();
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      setError('Vous devez être connecté pour créer un ticket.');
      return;
    }
    
    if (!title || !description || !category) {
      setError('Veuillez remplir tous les champs obligatoires.');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      const newTicket = await createTicket({
        title,
        description,
        priority,
        category,
        user_id: user.id,
        status: 'open',
      });
      
      if (newTicket) {
        navigate(`/tickets/${newTicket.id}`);
      } else {
        setError('Une erreur est survenue lors de la création du ticket.');
      }
    } catch (err) {
      setError('Une erreur est survenue lors de la création du ticket.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Input
          id="ticket-title"
          label="Titre du ticket"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ex: Problème de connexion VPN"
          required
        />
      </div>
      
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Select
          id="ticket-category"
          label="Catégorie"
          value={category}
          onChange={setCategory}
          options={categoryOptions}
          required
        />
        
        <Select
          id="ticket-priority"
          label="Priorité"
          value={priority}
          onChange={setPriority}
          options={priorityOptions}
          required
        />
      </div>
      
      <div>
        <TextArea
          id="ticket-description"
          label="Description du problème"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Veuillez décrire votre problème en détail..."
          required
        />
      </div>
      
      {error && (
        <div className="rounded-md bg-error-50 p-3 text-sm text-error-700">
          {error}
        </div>
      )}
      
      <div className="flex justify-end space-x-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => navigate('/tickets')}
        >
          Annuler
        </Button>
        
        <Button
          type="submit"
          isLoading={loading}
          leftIcon={<FilePlus size={16} />}
        >
          Créer un ticket
        </Button>
      </div>
    </form>
  );
};