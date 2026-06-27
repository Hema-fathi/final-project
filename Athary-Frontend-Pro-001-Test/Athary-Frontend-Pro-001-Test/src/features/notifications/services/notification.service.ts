import api from '@/lib/api';
import type { ApiResponse, PagedList } from '@/types/api/envelope';
import type {
  NotificationDto,
  NotificationPreferencesDto,
  UpdateNotificationPreferencesRequest,
} from '@/types/api/notification';

export const notificationService = {
  getMyNotifications: () =>
    api
      .get<any>('/notification')
      .then((r) => ({ success: true, data: r.data?.notifications || [] })),

  getNotifications: (params?: Record<string, unknown>) =>
    api
      .get<any>('/notification', { params })
      .then((r) => ({ success: true, data: r.data })),

  getUnreadCount: () =>
    api
      .get<any>('/notification/unread-count')
      .then((r) => ({ success: true, data: r.data?.count || 0 })),

  markAsRead: (id: string) =>
    api.patch<ApiResponse>(`/notification/${id}/read`).then((r) => r.data),

  markAllAsRead: () =>
    api.post<ApiResponse>('/notification/mark-all-read').then((r) => r.data),

  deleteNotification: (id: string) =>
    api.delete<ApiResponse>(`/notification/${id}`).then((r) => r.data),

  getPreferences: () => Promise.resolve({ success: true, data: {} } as any),
  updatePreferences: (data: any) => Promise.resolve({ success: true, data } as any),
  checkCompletion: (id: string) => Promise.resolve({ success: true } as any),
};
