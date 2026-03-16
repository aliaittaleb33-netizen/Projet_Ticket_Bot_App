import { create } from 'zustand';
import { supabase } from '../lib/supabase';
import type { Ticket, TicketMessage } from '../types/supabase.types';

interface TicketState {
  tickets: Ticket[];
  currentTicket: Ticket | null;
  messages: TicketMessage[];
  loading: boolean;
  error: string | null;
  
  fetchTickets: (userId: string) => Promise<void>;
  fetchTicket: (ticketId: string) => Promise<void>;
  fetchMessages: (ticketId: string) => Promise<void>;
  createTicket: (ticket: Partial<Ticket>) => Promise<Ticket | null>;
  updateTicket: (ticketId: string, updates: Partial<Ticket>) => Promise<void>;
  addMessage: (message: Partial<TicketMessage>) => Promise<void>;
}

export const useTicketStore = create<TicketState>((set, get) => ({
  tickets: [],
  currentTicket: null,
  messages: [],
  loading: false,
  error: null,
  
  fetchTickets: async (userId: string) => {
    set({ loading: true, error: null });
    
    try {
      const { data, error } = await supabase
        .from('tickets')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      
      set({ tickets: data as Ticket[], loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },
  
  fetchTicket: async (ticketId: string) => {
    set({ loading: true, error: null });
    
    try {
      const { data, error } = await supabase
        .from('tickets')
        .select('*')
        .eq('id', ticketId)
        .single();
      
      if (error) throw error;
      
      set({ currentTicket: data as Ticket, loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },
  
  fetchMessages: async (ticketId: string) => {
    set({ loading: true, error: null });
    
    try {
      const { data, error } = await supabase
        .from('ticket_messages')
        .select('*')
        .eq('ticket_id', ticketId)
        .order('created_at', { ascending: true });
      
      if (error) throw error;
      
      set({ messages: data as TicketMessage[], loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },
  
  createTicket: async (ticket: Partial<Ticket>) => {
    set({ loading: true, error: null });
    
    try {
      const { data, error } = await supabase
        .from('tickets')
        .insert(ticket)
        .select()
        .single();
      
      if (error) throw error;
      
      const newTicket = data as Ticket;
      set(state => ({ 
        tickets: [newTicket, ...state.tickets],
        loading: false 
      }));
      
      return newTicket;
    } catch (error: any) {
      set({ error: error.message, loading: false });
      return null;
    }
  },
  
  updateTicket: async (ticketId: string, updates: Partial<Ticket>) => {
    set({ loading: true, error: null });
    
    try {
      const { error } = await supabase
        .from('tickets')
        .update(updates)
        .eq('id', ticketId);
      
      if (error) throw error;
      
      set(state => ({
        tickets: state.tickets.map(ticket => 
          ticket.id === ticketId ? { ...ticket, ...updates } : ticket
        ),
        currentTicket: state.currentTicket?.id === ticketId 
          ? { ...state.currentTicket, ...updates }
          : state.currentTicket,
        loading: false
      }));
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },
  
  addMessage: async (message: Partial<TicketMessage>) => {
    set({ loading: true, error: null });
    
    try {
      const { data, error } = await supabase
        .from('ticket_messages')
        .insert(message)
        .select()
        .single();
      
      if (error) throw error;
      
      set(state => ({
        messages: [...state.messages, data as TicketMessage],
        loading: false
      }));
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  }
}));