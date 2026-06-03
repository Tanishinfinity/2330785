import { useState, useCallback, useEffect } from 'react';
import { notificationService, Notification, NotificationFilters } from '@/lib/notification-service';

export interface UseNotificationsState {
  notifications: Notification[];
  isLoading: boolean;
  isError: boolean;
  unreadCount: number;
  hasMore: boolean;
}

export function useNotifications(initialFilters?: NotificationFilters) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [filters, setFilters] = useState<NotificationFilters>({
    ...initialFilters,
    page: 1,
    limit: 10,
  });

  const unreadCount = notifications.filter((n) => !n.read).length;

  // Fetch notifications
  const fetchNotifications = useCallback(async (reset = true) => {
    try {
      setIsLoading(true);
      setIsError(false);

      const data = await notificationService.getNotifications(filters);

      if (reset) {
        setNotifications(data.notifications || []);
      } else {
        setNotifications((prev) => [...prev, ...(data.notifications || [])]);
      }

      setHasMore(data.hasMore ?? (data.notifications?.length ?? 0) >= (filters.limit ?? 10));
    } catch (error) {
      setIsError(true);
      console.error('Failed to fetch notifications:', error);
    } finally {
      setIsLoading(false);
    }
  }, [filters]);

  // Fetch on filter changes
  useEffect(() => {
    setFilters((prev) => ({ ...prev, page: 1 }));
  }, [initialFilters?.type, initialFilters?.search, initialFilters?.sort]);

  // Fetch when filters change
  useEffect(() => {
    fetchNotifications(true);
  }, [filters.type, filters.search, filters.sort]);

  // Mark notification as read
  const markAsRead = useCallback(
    async (id: string) => {
      try {
        await notificationService.markAsRead(id);
        setNotifications((prev) =>
          prev.map((n) => (n.id === id ? { ...n, read: true } : n))
        );
      } catch (error) {
        console.error('Failed to mark notification as read:', error);
      }
    },
    []
  );

  // Mark all as read
  const markAllAsRead = useCallback(async () => {
    try {
      await notificationService.markAllAsRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    } catch (error) {
      console.error('Failed to mark all as read:', error);
    }
  }, []);

  // Delete notification
  const deleteNotification = useCallback(
    async (id: string) => {
      try {
        await notificationService.deleteNotification(id);
        setNotifications((prev) => prev.filter((n) => n.id !== id));
      } catch (error) {
        console.error('Failed to delete notification:', error);
      }
    },
    []
  );

  // Load more notifications
  const loadMore = useCallback(() => {
    if (!hasMore || isLoading) return;

    setFilters((prev) => ({
      ...prev,
      page: (prev.page ?? 1) + 1,
    }));

    fetchNotifications(false);
  }, [hasMore, isLoading, fetchNotifications]);

  // Update filters
  const updateFilters = useCallback((newFilters: Partial<NotificationFilters>) => {
    setFilters((prev) => ({
      ...prev,
      ...newFilters,
      page: 1,
    }));
  }, []);

  // Retry fetching
  const retry = useCallback(() => {
    fetchNotifications(true);
  }, [fetchNotifications]);

  return {
    notifications,
    isLoading,
    isError,
    unreadCount,
    hasMore,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    loadMore,
    updateFilters,
    retry,
  };
}
