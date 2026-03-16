import { ResponseTemplate } from '../types/chat';

// Common IT support issues and responses
const responses: Record<string, ResponseTemplate> = {
  vpn: {
    text: "I understand you're having issues with VPN access. Let me help you troubleshoot this. First, let's check a few things:",
    status: 'in-progress',
    actions: [
      { 
        type: 'button', 
        label: 'My VPN client is not connecting', 
        value: 'My VPN client is not connecting' 
      },
      { 
        type: 'button', 
        label: 'I need to request VPN access', 
        value: 'I need to request VPN access' 
      },
      { 
        type: 'link', 
        label: 'View VPN setup guide', 
        url: 'https://example.com/vpn-guide' 
      }
    ]
  },
  
  password: {
    text: "I can help you reset your password. For security reasons, I'll need to verify your identity first. Would you like to proceed with one of these options?",
    status: 'in-progress',
    actions: [
      { 
        type: 'button', 
        label: 'Reset network password', 
        value: 'I need to reset my network password' 
      },
      { 
        type: 'button', 
        label: 'Reset email password', 
        value: 'I need to reset my email password' 
      },
      { 
        type: 'link', 
        label: 'Self-service password reset', 
        url: 'https://example.com/password-reset' 
      }
    ]
  },
  
  software: {
    text: "I see you're having an issue with software. Can you provide more details about which application is not working correctly?",
    status: 'in-progress',
    actions: [
      { 
        type: 'button', 
        label: 'Microsoft Office issue', 
        value: 'I have an issue with Microsoft Office' 
      },
      { 
        type: 'button', 
        label: 'Browser issue', 
        value: 'My browser is not working correctly' 
      },
      { 
        type: 'button', 
        label: 'Custom software issue', 
        value: 'I have an issue with our custom software' 
      }
    ]
  },
  
  hardware: {
    text: "I understand you're having hardware issues. Let's try to identify the problem:",
    status: 'in-progress',
    actions: [
      { 
        type: 'button', 
        label: 'Computer won\'t turn on', 
        value: 'My computer won\'t turn on' 
      },
      { 
        type: 'button', 
        label: 'Screen display issues', 
        value: 'I\'m having issues with my display' 
      },
      { 
        type: 'button', 
        label: 'Connect with technician', 
        value: 'I need to speak with a hardware technician' 
      }
    ]
  },
  
  printer: {
    text: "I understand you need help with printer setup. I can guide you through the process:",
    status: 'solved',
    actions: [
      { 
        type: 'link', 
        label: 'Printer installation guide', 
        url: 'https://example.com/printer-setup' 
      },
      { 
        type: 'button', 
        label: 'Network printer issue', 
        value: 'I can\'t connect to a network printer' 
      },
      { 
        type: 'button', 
        label: 'Request on-site support', 
        value: 'I need on-site support for printer setup' 
      }
    ]
  },
  
  default: {
    text: "Thank you for contacting IT Support. I'll do my best to help you with your issue. Could you provide more details about what you're experiencing?",
    status: 'in-progress',
    actions: [
      { 
        type: 'button', 
        label: 'Submit detailed ticket', 
        value: 'I want to submit a detailed support ticket' 
      },
      { 
        type: 'button', 
        label: 'Talk to a specialist', 
        value: 'I need to speak with an IT specialist' 
      }
    ]
  },
  
  installation: {
    text: "I can help you with software installation requests. Please let me know which software you need to install, and I'll guide you through the process or create a request for you.",
    status: 'in-progress',
    actions: [
      { 
        type: 'button', 
        label: 'Standard software', 
        value: 'I need to install standard approved software' 
      },
      { 
        type: 'button', 
        label: 'New software request', 
        value: 'I need to request new software that\'s not in the catalog' 
      },
      { 
        type: 'link', 
        label: 'Software catalog', 
        url: 'https://example.com/software-catalog' 
      }
    ]
  },
  
  network: {
    text: "I understand you're experiencing network connectivity issues. Let's troubleshoot this together:",
    status: 'in-progress',
    actions: [
      { 
        type: 'button', 
        label: 'WiFi connectivity', 
        value: 'I can\'t connect to the WiFi' 
      },
      { 
        type: 'button', 
        label: 'Ethernet connection', 
        value: 'My wired connection is not working' 
      },
      { 
        type: 'button', 
        label: 'Check network status', 
        value: 'Is there a network outage?' 
      }
    ]
  }
};

const keywords: Record<string, string[]> = {
  vpn: ['vpn', 'virtual private network', 'remote access', 'connect remotely'],
  password: ['password', 'reset password', 'forgot password', 'change password', 'locked out'],
  software: ['software', 'application', 'program', 'app', 'not working', 'error', 'crash'],
  hardware: ['hardware', 'computer', 'laptop', 'desktop', 'monitor', 'keyboard', 'mouse', 'slow'],
  printer: ['print', 'printer', 'scanner', 'scanning', 'copy', 'copier'],
  installation: ['install', 'download', 'setup', 'license', 'activate'],
  network: ['network', 'internet', 'wifi', 'connection', 'ethernet', 'lan', 'offline']
};

export const generateResponse = (message: string): ResponseTemplate => {
  const lowerMessage = message.toLowerCase();
  
  // Check for keyword matches
  for (const [category, keywordList] of Object.entries(keywords)) {
    if (keywordList.some(keyword => lowerMessage.includes(keyword))) {
      return responses[category];
    }
  }
  
  // Handle follow-up specific responses
  if (lowerMessage.includes('network password')) {
    return {
      text: "To reset your network password, I've sent a verification code to your registered mobile number. Once verified, you'll be able to set a new password. The verification code is valid for 10 minutes.",
      status: 'solved',
      actions: [
        { 
          type: 'link', 
          label: 'Go to password reset portal', 
          url: 'https://example.com/reset' 
        }
      ]
    };
  }
  
  if (lowerMessage.includes('vpn client')) {
    return {
      text: "If your VPN client is not connecting, let's try these troubleshooting steps: 1) Check your internet connection, 2) Restart the VPN client, 3) Ensure your credentials are correct. If the issue persists, I can escalate this to our network team.",
      status: 'in-progress',
      actions: [
        { 
          type: 'button', 
          label: 'I tried these steps', 
          value: 'I tried the troubleshooting steps but still can\'t connect to VPN' 
        },
        { 
          type: 'button', 
          label: 'Escalate to network team', 
          value: 'Please escalate my VPN issue to the network team' 
        }
      ]
    };
  }
  
  if (lowerMessage.includes('request vpn access') || lowerMessage.includes('need vpn access')) {
    return {
      text: "I've initiated a VPN access request for you. Your manager will receive an approval notification, and once approved, you'll receive credentials within 24 hours. Your request tracking number is IT-23405.",
      status: 'escalated',
      actions: [
        { 
          type: 'link', 
          label: 'Check request status', 
          url: 'https://example.com/ticket-status' 
        }
      ]
    };
  }
  
  // Default response
  return responses.default;
};