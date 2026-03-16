import { create } from 'zustand';

type Message = {
  id: string;
  content: string;
  role: 'user' | 'assistant' | 'system';
  timestamp: Date;
};

type ChatbotState = {
  messages: Message[];
  isTyping: boolean;
  addMessage: (content: string, role: Message['role']) => void;
  clearMessages: () => void;
  setIsTyping: (value: boolean) => void;
  handleUserMessage: (content: string) => Promise<void>;
};

// This is a simplified mock implementation - in a real application, you'd integrate with an actual AI service
const processAIResponse = async (userMessage: string): Promise<string> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const lowercaseMessage = userMessage.toLowerCase();
  
  // Simple pattern matching for common IT issues
  if (lowercaseMessage.includes('mot de passe') || lowercaseMessage.includes('password')) {
    return "Pour réinitialiser votre mot de passe, veuillez vous rendre sur le portail utilisateur ou contacter le service informatique au poste 1234.";
  } else if (lowercaseMessage.includes('vpn') || lowercaseMessage.includes('accès à distance')) {
    return "Si vous avez des problèmes d'accès VPN, veuillez vérifier votre connexion internet et vous assurer que vous utilisez les identifiants corrects. Pour plus d'aide, créez un ticket de support.";
  } else if (lowercaseMessage.includes('email') || lowercaseMessage.includes('courriel') || lowercaseMessage.includes('outlook')) {
    return "Pour les problèmes de messagerie, essayez de redémarrer votre application de messagerie. Si le problème persiste, assurez-vous que votre mot de passe n'a pas expiré.";
  } else if (lowercaseMessage.includes('imprimante') || lowercaseMessage.includes('printer')) {
    return "Pour les problèmes d'impression, vérifiez que l'imprimante est allumée et connectée au réseau. Vous pouvez également essayer de redémarrer le spouleur d'impression en créant un ticket.";
  } else if (lowercaseMessage.includes('wifi') || lowercaseMessage.includes('internet') || lowercaseMessage.includes('réseau')) {
    return "Si vous rencontrez des problèmes de connexion wifi, veuillez vous assurer que vous êtes connecté au réseau d'entreprise 'SNTL-Secure'. Le mot de passe est mis à jour mensuellement, vérifiez vos emails pour le dernier mot de passe.";
  } else {
    return "Je n'ai pas complètement compris votre demande. Pourriez-vous fournir plus de détails ou créer un ticket pour qu'un membre de notre équipe puisse vous aider directement?";
  }
};

export const useChatbotStore = create<ChatbotState>((set, get) => ({
  messages: [
    {
      id: '1',
      content: "Bonjour, je suis l'assistant virtuel du support IT de SNTL Group. Comment puis-je vous aider aujourd'hui?",
      role: 'assistant',
      timestamp: new Date(),
    },
  ],
  isTyping: false,
  
  addMessage: (content, role) => set(state => ({
    messages: [
      ...state.messages,
      {
        id: Date.now().toString(),
        content,
        role,
        timestamp: new Date(),
      },
    ],
  })),
  
  clearMessages: () => set({
    messages: [
      {
        id: '1',
        content: "Bonjour, je suis l'assistant virtuel du support IT de SNTL Group. Comment puis-je vous aider aujourd'hui?",
        role: 'assistant',
        timestamp: new Date(),
      },
    ],
  }),
  
  setIsTyping: (value) => set({ isTyping: value }),
  
  handleUserMessage: async (content) => {
    // Add user message to the chat
    get().addMessage(content, 'user');
    
    // Show bot is typing
    get().setIsTyping(true);
    
    try {
      // Process the message and get AI response
      const response = await processAIResponse(content);
      
      // Add the AI response to the chat
      get().addMessage(response, 'assistant');
    } catch (error) {
      console.error('Error processing message:', error);
      get().addMessage(
        "Désolé, j'ai rencontré un problème. Veuillez réessayer ou contacter le support directement.",
        'assistant'
      );
    } finally {
      get().setIsTyping(false);
    }
  },
}));