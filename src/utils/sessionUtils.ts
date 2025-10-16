import { generateUniqueId } from '../helper';
import { MessageData } from '../declarations';

export const generateSessionId = (): string => {
  return `session_${Date.now()}_${Math.random().toString(36).substring(7)}`;
};

export const createInitialMessages = (): MessageData[] => {
  return [
    {
      id: generateUniqueId(),
      type: 'ai',
      text: 'Hello! I\'m your healthcare assistant. How can I help you today?',
      timestamp: new Date(),
    },
  ];
};

export const createWelcomeMessage = (): MessageData => {
  return {
    id: generateUniqueId(),
    type: 'ai',
    text: 'Hello! I\'m your healthcare assistant. How can I help you today?',
    timestamp: new Date(),
  };
};

export const createUserMessage = (text: string): MessageData => {
  return {
    id: generateUniqueId(),
    type: 'user',
    text: text.trim(),
    timestamp: new Date(),
  };
};

export const createAIMessage = (text: string): MessageData => {
  return {
    id: generateUniqueId(),
    type: 'ai',
    text: text,
    timestamp: new Date(),
  };
};
