import axios from 'axios';

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'announcement' | 'alert' | 'assignment' | 'event' | 'message';
  priority: 'low' | 'medium' | 'high';
  timestamp: string;
  read: boolean;
  source?: string;
}

export interface NotificationFilters {
  type?: string;
  search?: string;
  sort?: 'newest' | 'oldest' | 'priority';
  page?: number;
  limit?: number;
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || '/api';

const apiClient = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
});

export const notificationService = {
  // Get all notifications with optional filters
  async getNotifications(filters?: NotificationFilters) {
    try {
      const params = {
        type: filters?.type,
        search: filters?.search,
        sort: filters?.sort || 'newest',
        page: filters?.page || 1,
        limit: filters?.limit || 10,
      };

      // Remove undefined values
      Object.keys(params).forEach(
        (key) => params[key as keyof typeof params] === undefined && delete params[key as keyof typeof params]
      );

      const response = await apiClient.get('/notifications', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching notifications:', error);
      throw error;
    }
  },

  // Get a single notification by ID
  async getNotification(id: string) {
    try {
      const response = await apiClient.get(`/notifications/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching notification:', error);
      throw error;
    }
  },

  // Mark notification as read
  async markAsRead(id: string) {
    try {
      const response = await apiClient.patch(`/notifications/${id}`, {
        read: true,
      });
      return response.data;
    } catch (error) {
      console.error('Error marking notification as read:', error);
      throw error;
    }
  },

  // Mark all notifications as read
  async markAllAsRead() {
    try {
      const response = await apiClient.patch('/notifications/read-all', {});
      return response.data;
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
      throw error;
    }
  },

  // Delete a notification
  async deleteNotification(id: string) {
    try {
      await apiClient.delete(`/notifications/${id}`);
    } catch (error) {
      console.error('Error deleting notification:', error);
      throw error;
    }
  },

  // Get notification statistics
  async getStatistics() {
    try {
      const response = await apiClient.get('/notifications/stats');
      return response.data;
    } catch (error) {
      console.error('Error fetching statistics:', error);
      throw error;
    }
  },
};
