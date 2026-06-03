'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  selectedType?: string;
  selectedSort?: string;
  onTypeChange: (type: string | undefined) => void;
  onSortChange: (sort: string | undefined) => void;
}

const types = [
  { id: 'all', label: 'All', icon: '📋' },
  { id: 'announcement', label: 'Announcements', icon: '📢' },
  { id: 'alert', label: 'Alerts', icon: '🚨' },
  { id: 'assignment', label: 'Assignments', icon: '📝' },
  { id: 'event', label: 'Events', icon: '📅' },
  { id: 'message', label: 'Messages', icon: '💬' },
];

const sorts = [
  { id: 'newest', label: 'Newest First' },
  { id: 'oldest', label: 'Oldest First' },
  { id: 'priority', label: 'By Priority' },
];

export function Sidebar({
  isOpen,
  onClose,
  selectedType,
  selectedSort = 'newest',
  onTypeChange,
  onSortChange,
}: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 z-40 h-screen w-64 border-r border-border bg-card transition-transform duration-300 ease-in-out md:sticky md:top-14 md:block md:h-[calc(100vh-56px)] md:w-56 md:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex h-full flex-col">
          {/* Close button (mobile only) */}
          <div className="flex items-center justify-between border-b border-border px-4 py-3 md:hidden">
            <h2 className="font-semibold text-foreground">Filters</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Content */}
          <div className="overflow-y-auto flex-1 p-4">
            {/* Type filters */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Category
              </h3>
              <div className="space-y-2">
                {types.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => {
                      onTypeChange(type.id === 'all' ? undefined : type.id);
                      onClose();
                    }}
                    className={cn(
                      'w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors',
                      selectedType === type.id || (type.id === 'all' && !selectedType)
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:bg-muted'
                    )}
                  >
                    <span className="mr-2">{type.icon}</span>
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort options */}
            <div className="mt-8 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Sort By
              </h3>
              <div className="space-y-2">
                {sorts.map((sort) => (
                  <button
                    key={sort.id}
                    onClick={() => {
                      onSortChange(sort.id);
                      onClose();
                    }}
                    className={cn(
                      'w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors',
                      selectedSort === sort.id
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:bg-muted'
                    )}
                  >
                    {sort.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-border bg-muted/50 p-4">
            <p className="text-xs text-muted-foreground">
              Campus Notifications Dashboard
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
