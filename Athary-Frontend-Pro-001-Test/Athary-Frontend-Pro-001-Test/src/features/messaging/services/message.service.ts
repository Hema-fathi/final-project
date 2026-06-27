import api from '@/lib/api';
import type { ApiResponse } from '@/types/api/envelope';
import type {
  MessageResponse,
  ConversationResponse,
  SendMessageRequest,
} from '@/types/api/message';

export const messageService = {
  getConversations: () =>
    api
      .get<ApiResponse<any>>('/messages/conversations')
      .then((r) => ({ ...r.data, data: r.data.data?.items || [] })),

  getConversationWithUser: (userId: string) =>
    api
      .get<ApiResponse<any>>(`/messages/conversations/${userId}`)
      .then((r) => ({ ...r.data, data: r.data.data?.items || [] })),

  getMessages: (userId: string) =>
    api
      .get<ApiResponse<any>>(`/messages/conversations/${userId}`)
      .then((r) => ({ ...r.data, data: r.data.data?.items || [] })),

  getRecentMessages: () =>
    Promise.resolve({ success: true, data: [] } as any),

  send: (data: SendMessageRequest) =>
    api
      .post<ApiResponse<MessageResponse>>('/messages', data)
      .then((r) => r.data),

  markAsRead: (userId: string) =>
    Promise.resolve({ success: true } as any),

  deleteMessage: (id: string) =>
    api.delete<ApiResponse>(`/messages/${id}`).then((r) => r.data),
};
