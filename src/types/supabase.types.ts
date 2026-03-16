export type UserRole = 'user' | 'support' | 'admin';

export type User = {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  department: string;
  role: UserRole;
};

export type Ticket = {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'critical';
  category: string;
  created_at: string;
  updated_at: string;
  user_id: string;
  assigned_to?: string | null;
};

export type TicketMessage = {
  id: string;
  ticket_id: string;
  user_id: string;
  message: string;
  created_at: string;
  is_system: boolean;
};

export type KnowledgeBaseArticle = {
  id: string;
  title: string;
  content: string;
  category: string;
  created_at: string;
  updated_at: string;
};