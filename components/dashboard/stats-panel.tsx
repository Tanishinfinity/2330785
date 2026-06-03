'use client';

import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export interface NotificationStats {
  total: number;
  unread: number;
  byType: Record<string, number>;
  byPriority: Record<string, number>;
}

interface StatsPanelProps {
  stats: NotificationStats | null;
  isLoading?: boolean;
}

const StatCard = ({ label, value, color }: { label: string; value: number; color: string }) => (
  <Card className="rounded-lg bg-card p-3 sm:p-4">
    <p className="text-xs sm:text-sm font-medium text-muted-foreground">{label}</p>
    <p className={`mt-1 text-lg sm:text-2xl font-bold ${color}`}>{value}</p>
  </Card>
);

const StatCardSkeleton = () => (
  <Card className="rounded-lg bg-card p-3 sm:p-4">
    <Skeleton className="h-4 w-16" />
    <Skeleton className="mt-2 h-7 w-10" />
  </Card>
);

export function StatsPanel({ stats, isLoading }: StatsPanelProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4">
        <StatCardSkeleton />
        <StatCardSkeleton />
        <StatCardSkeleton />
        <StatCardSkeleton />
      </div>
    );
  }

  if (!stats) {
    return null;
  }

  return (
    <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4">
      <StatCard
        label="Total"
        value={stats.total}
        color="text-primary"
      />
      <StatCard
        label="Unread"
        value={stats.unread}
        color="text-error"
      />
      <StatCard
        label="High Priority"
        value={stats.byPriority?.high || 0}
        color="text-warning"
      />
      <StatCard
        label="Events"
        value={stats.byType?.event || 0}
        color="text-success"
      />
    </div>
  );
}
