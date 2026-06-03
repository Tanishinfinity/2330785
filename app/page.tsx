'use client';

import { useState, useEffect } from 'react';
import { Navbar } from '@/components/dashboard/navbar';
import { Sidebar } from '@/components/dashboard/sidebar';
import { StatsPanel } from '@/components/dashboard/stats-panel';
import { NotificationFeed } from '@/components/dashboard/notification-feed';
import { useNotifications } from '@/hooks/use-notifications';
import { notificationService, NotificationStats } from '@/lib/notification-service';

export default function DashboardPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedType, setSelectedType] = useState<string | undefined>();
  const [selectedSort, setSelectedSort] = useState<string>('newest');
  const [searchQuery, setSearchQuery] = useState('');
  const [stats, setStats] = useState<NotificationStats | null>(null);
  const [isLoadingStats, setIsLoadingStats] = useState(true);

  const {
    notifications,
    isLoading,
    isError,
    unreadCount,
    hasMore,
    markAsRead,
    deleteNotification,
    loadMore,
    updateFilters,
    retry,
  } = useNotifications({
    type: selectedType,
    search: searchQuery,
    sort: selectedSort as 'newest' | 'oldest' | 'priority',
  });

  // Fetch statistics
  useEffect(() => {
    const fetchStats = async () => {
      try {
        setIsLoadingStats(true);
        const data = await notificationService.getStatistics();
        setStats(data);
      } catch (error) {
        console.error('Failed to fetch statistics:', error);
        // Don't set error state for stats, just log it
      } finally {
        setIsLoadingStats(false);
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, 30000); // Refresh every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    updateFilters({ search: query });
  };

  const handleTypeChange = (type: string | undefined) => {
    setSelectedType(type);
    updateFilters({ type });
  };

  const handleSortChange = (sort: string | undefined) => {
    setSelectedSort(sort || 'newest');
    updateFilters({ sort: (sort || 'newest') as 'newest' | 'oldest' | 'priority' });
  };

  const handleNotificationClick = () => {
    // This could open a notification panel in the future
    // For now, just close the sidebar
    setIsSidebarOpen(false);
  };

  return (
    <div className="flex h-screen flex-col bg-background">
      {/* Navbar */}
      <Navbar
        unreadCount={unreadCount}
        onSearch={handleSearch}
        onNotificationClick={handleNotificationClick}
        onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      {/* Main content area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          selectedType={selectedType}
          selectedSort={selectedSort}
          onTypeChange={handleTypeChange}
          onSortChange={handleSortChange}
        />

        {/* Main content */}
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-4xl p-4 sm:p-6">
            {/* Header section */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-foreground">Dashboard</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {notifications.length > 0
                  ? `You have ${unreadCount} unread notification${unreadCount !== 1 ? 's' : ''}`
                  : 'All caught up!'}
              </p>
            </div>

            {/* Statistics section */}
            <div className="mb-8">
              <StatsPanel stats={stats} isLoading={isLoadingStats} />
            </div>

            {/* Notifications feed */}
            <NotificationFeed
              notifications={notifications}
              isLoading={isLoading}
              isError={isError}
              onRead={markAsRead}
              onDelete={deleteNotification}
              onRetry={retry}
              hasMore={hasMore}
              onLoadMore={loadMore}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
