import { Notification, NotificationStats } from './notification-service';

export const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'Spring Semester Finals Schedule',
    message: 'Finals for Spring 2026 semester have been scheduled. Check your course page for specific dates and times.',
    type: 'announcement',
    priority: 'high',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    read: false,
    source: 'Registrar',
  },
  {
    id: '2',
    title: 'CS 301 Assignment Due Tonight',
    message: 'Assignment 5 for Advanced Algorithms is due at 11:59 PM today. Submit via the course portal.',
    type: 'assignment',
    priority: 'high',
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    read: false,
    source: 'Computer Science',
  },
  {
    id: '3',
    title: 'Campus Closure Notice',
    message: 'All campus facilities will be closed on June 10 for maintenance and deep cleaning.',
    type: 'alert',
    priority: 'medium',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    read: false,
    source: 'Facilities',
  },
  {
    id: '4',
    title: 'New Event: Career Fair 2026',
    message: 'Join us for the annual Career Fair on June 15 at the Student Center. 50+ companies will be attending.',
    type: 'event',
    priority: 'low',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    read: true,
    source: 'Student Life',
  },
  {
    id: '5',
    title: 'Professor Smith - Office Hours Changed',
    message: 'Prof. Smith has moved office hours from Tuesday 2-4pm to Wednesday 3-5pm starting next week.',
    type: 'message',
    priority: 'medium',
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    read: true,
    source: 'Mathematics',
  },
  {
    id: '6',
    title: 'Library Extended Hours',
    message: 'The main library will extend hours during finals week. Open until 2 AM from June 1-15.',
    type: 'announcement',
    priority: 'low',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    read: true,
    source: 'Library Services',
  },
  {
    id: '7',
    title: 'MATH 201 Midterm Results Available',
    message: 'Your midterm exam has been graded. Results are now available on the course portal.',
    type: 'message',
    priority: 'medium',
    timestamp: new Date(Date.now() - 30 * 60 * 60 * 1000).toISOString(),
    read: true,
    source: 'Mathematics',
  },
  {
    id: '8',
    title: 'System Maintenance Alert',
    message: 'The student portal will undergo maintenance on June 5 from 2-4 AM. During this time, services will be unavailable.',
    type: 'alert',
    priority: 'medium',
    timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
    read: true,
    source: 'IT Services',
  },
];

export const mockStats: NotificationStats = {
  total: 8,
  unread: 3,
  byType: {
    announcement: 2,
    alert: 2,
    assignment: 1,
    event: 1,
    message: 2,
  },
  byPriority: {
    low: 2,
    medium: 4,
    high: 2,
  },
};

export function getMockNotifications(
  filters?: {
    type?: string;
    search?: string;
    sort?: 'newest' | 'oldest' | 'priority';
    page?: number;
    limit?: number;
  }
) {
  let results = [...mockNotifications];

  // Filter by type
  if (filters?.type) {
    results = results.filter((n) => n.type === filters.type);
  }

  // Filter by search
  if (filters?.search) {
    const query = filters.search.toLowerCase();
    results = results.filter(
      (n) =>
        n.title.toLowerCase().includes(query) ||
        n.message.toLowerCase().includes(query)
    );
  }

  // Sort
  if (filters?.sort === 'oldest') {
    results.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
  } else if (filters?.sort === 'priority') {
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    results.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
  } else {
    // Default: newest first
    results.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  // Paginate
  const page = filters?.page || 1;
  const limit = filters?.limit || 10;
  const start = (page - 1) * limit;
  const paginatedResults = results.slice(start, start + limit);

  return {
    notifications: paginatedResults,
    total: results.length,
    page,
    limit,
    hasMore: start + limit < results.length,
  };
}
