import axios from 'axios';

const CHATBOT_API_BASE_URL = 'https://m32-bot-backend-2.onrender.com';
const CHAT_ENDPOINT = '/api/chat';
export const getChatbotResponse = async (
  prompt: string,
  isNewChat: boolean = false
): Promise<any> => {
  try {
    const response = await axios.post(
      `${CHATBOT_API_BASE_URL}${CHAT_ENDPOINT}`,
      {
        prompt,
        isNewChat,
      },
      {
        headers: {
          'Content-Type': 'application/json',
        },
        timeout: 30000,
      }
    );

    return response.data;
  } catch (error: any) {
    console.error('Chatbot API Error:', error);
    
    if (error.response) {
      console.error('API Response Error:', error.response.status, error.response.data);
      throw new Error(`Server error: ${error.response.status}. ${error.response.data?.message || 'Please try again.'}`);
    } else if (error.request) {
      console.error('API No Response:', error.request);
      throw new Error('Cannot reach the chatbot server. Please check your network connection.');
    } else {
      console.error('API Request Error:', error.message);
      throw new Error('Failed to send message. Please try again.');
    }
  }
};

export const testChatbotConnection = async (): Promise<boolean> => {
  try {
    const response = await axios.get(`${CHATBOT_API_BASE_URL}/health`, {
      timeout: 5000,
    });
    return response.status === 200;
  } catch (error) {
    console.error('Chatbot connection test failed:', error);
    return false;
  }
};

