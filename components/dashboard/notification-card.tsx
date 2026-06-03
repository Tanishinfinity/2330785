'use client';

import { Notification } from '@/lib/notification-service';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NotificationCardProps {
  notification: Notification;
  onRead: (id: string) => void;
  onDelete: (id: string) => void;
}

const typeIcons: Record<string, { icon: string; label: string; bgColor: string }> = {
  announcement: {
    icon: '📢',
    label: 'Announcement',
    bgColor: 'bg-blue-50 dark:bg-blue-950',
  },
  alert: { icon: '🚨', label: 'Alert', bgColor: 'bg-red-50 dark:bg-red-950' },
  assignment: {
    icon: '📝',
    label: 'Assignment',
    bgColor: 'bg-purple-50 dark:bg-purple-950',
  },
  event: { icon: '📅', label: 'Event', bgColor: 'bg-green-50 dark:bg-green-950' },
  message: { icon: '💬', label: 'Message', bgColor: 'bg-amber-50 dark:bg-amber-950' },
};

const priorityColors = {
  low: 'text-muted-foreground',
  medium: 'text-warning',
  high: 'text-error',
};

const priorityBadges = {
  low: 'bg-muted text-muted-foreground',
  medium: 'bg-warning/20 text-warning',
  high: 'bg-error/20 text-error',
};

export function NotificationCard({
  notification,
  onRead,
  onDelete,
}: NotificationCardProps) {
  const typeInfo = typeIcons[notification.type] || typeIcons.message;

  const handleCardClick = () => {
    if (!notification.read) {
      onRead(notification.id);
    }
  };

  const formattedTime = new Date(notification.timestamp).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div
      onClick={handleCardClick}
      className={cn(
        'group relative rounded-lg border border-border p-4 transition-all duration-200',
        notification.read
          ? 'bg-card hover:bg-muted/50'
          : 'bg-primary/5 hover:bg-primary/10 dark:bg-primary/10 dark:hover:bg-primary/15'
      )}
    >
      {/* Unread indicator */}
      {!notification.read && (
        <div className="absolute left-0 top-0 h-full w-1 rounded-l-lg bg-primary" />
      )}

      {/* Top row: Type and Priority */}
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-lg">{typeInfo.icon}</span>
          <span className="text-xs font-semibold text-muted-foreground">
            {typeInfo.label}
          </span>
        </div>
        <span
          className={cn(
            'rounded-full px-2 py-1 text-xs font-medium capitalize',
            priorityBadges[notification.priority as keyof typeof priorityBadges]
          )}
        >
          {notification.priority}
        </span>
      </div>

      {/* Title */}
      <h3
        className={cn(
          'mb-1 text-sm font-semibold',
          notification.read ? 'text-foreground/70' : 'text-foreground'
        )}
      >
        {notification.title}
      </h3>

      {/* Message preview */}
      <p className="mb-3 line-clamp-2 text-sm text-muted-foreground">
        {notification.message}
      </p>

      {/* Bottom row: Time and actions */}
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-muted-foreground">{formattedTime}</span>
        {notification.source && (
          <span className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">
            {notification.source}
          </span>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(notification.id);
          }}
          className="ml-auto opacity-0 transition-opacity group-hover:opacity-100"
          aria-label="Delete notification"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
