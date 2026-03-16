export interface Action {
  type: 'button' | 'link';
  label: string;
  value?: string;
  url?: string;
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  status?: 'solved' | 'in-progress' | 'escalated';
  actions?: Action[];
}

export interface ResponseTemplate {
  text: string;
  status?: 'solved' | 'in-progress' | 'escalated';
  actions?: Action[];
}