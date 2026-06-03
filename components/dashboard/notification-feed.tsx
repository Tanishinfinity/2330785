'use client';

import { Notification } from '@/lib/notification-service';
import { NotificationCard } from './notification-card';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface NotificationFeedProps {
  notifications: Notification[];
  isLoading?: boolean;
  isError?: boolean;
  onRead: (id: string) => void;
  onDelete: (id: string) => void;
  onRetry?: () => void;
  hasMore?: boolean;
  onLoadMore?: () => void;
}

const NotificationSkeleton = () => (
  <div className="space-y-2 rounded-lg border border-border bg-card p-4">
    <div className="flex items-center justify-between">
      <Skeleton className="h-4 w-20" />
      <Skeleton className="h-5 w-16" />
    </div>
    <Skeleton className="h-5 w-32" />
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-2/3" />
    <div className="flex items-center justify-between pt-2">
      <Skeleton className="h-3 w-24" />
      <Skeleton className="h-6 w-6" />
    </div>
  </div>
);

export function NotificationFeed({
  notifications,
  isLoading,
  isError,
  onRead,
  onDelete,
  onRetry,
  hasMore,
  onLoadMore,
}: NotificationFeedProps) {
  if (isLoading && notifications.length === 0) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <NotificationSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-border bg-muted/30 py-12 px-4 text-center">
        <AlertCircle className="mb-3 h-10 w-10 text-error" />
        <h3 className="mb-1 font-semibold text-foreground">Failed to load notifications</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          An error occurred while fetching your notifications. Please try again.
        </p>
        {onRetry && (
          <Button onClick={onRetry} variant="outline" size="sm">
            <RefreshCw className="mr-2 h-4 w-4" />
            Retry
          </Button>
        )}
      </div>
    );
  }

  if (notifications.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-border bg-muted/30 py-12 px-4 text-center">
        <div className="mb-3 text-4xl">📭</div>
        <h3 className="mb-1 font-semibold text-foreground">No notifications</h3>
        <p className="text-sm text-muted-foreground">
          You&apos;re all caught up! Check back later for updates.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {notifications.map((notification) => (
        <NotificationCard
          key={notification.id}
          notification={notification}
          onRead={onRead}
          onDelete={onDelete}
        />
      ))}

      {/* Load more button */}
      {hasMore && onLoadMore && (
        <div className="flex justify-center pt-4">
          <Button
            onClick={onLoadMore}
            variant="outline"
            disabled={isLoading}
          >
            {isLoading ? 'Loading...' : 'Load More'}
          </Button>
        </div>
      )}

      {/* Loading indicator for pagination */}
      {isLoading && notifications.length > 0 && (
        <div className="flex justify-center py-4">
          <div className="flex gap-1">
            <div className="h-2 w-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="h-2 w-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="h-2 w-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        </div>
      )}
    </div>
  );
}
