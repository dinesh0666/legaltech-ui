import api from '../lib/axios';

export interface ChatLog {
    id: string;
    message: string;
    role: 'user' | 'assistant' | 'system';
    createdAt: string;
}

export const sendMessage = async (message: string) => {
    const response = await api.post<ChatLog>('/chat', { message });
    return response.data;
};

export const getHistory = async () => {
    const response = await api.get<ChatLog[]>('/chat/history');
    return response.data;
};
