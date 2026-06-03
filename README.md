# Campus Notifications Dashboard

A modern, production-ready notification management system built with Next.js 16, React 19, and TypeScript. The application provides a clean, minimal interface for managing campus announcements, alerts, assignments, events, and messages.

## Features

### Core Functionality
- **Notification Management**: View, filter, search, and manage notifications
- **Real-time Statistics**: Dashboard displays total, unread, high-priority, and event counts
- **Smart Filtering**: Filter by notification type (announcements, alerts, assignments, events, messages)
- **Advanced Sorting**: Sort by newest, oldest, or priority level
- **Full-text Search**: Quickly find notifications by title or content
- **Pagination**: Load more notifications with pagination support
- **Read/Unread Status**: Mark individual notifications as read
- **Notification Deletion**: Remove notifications from the feed

### User Experience
- **Sticky Navigation Bar**: Search bar and notification bell always accessible
- **Responsive Sidebar**: Collapsible on mobile, persistent on desktop
- **Mobile-First Design**: Full responsiveness for all screen sizes
- **Dark Mode**: Professional dark theme for reduced eye strain
- **Loading States**: Skeleton screens and loading indicators
- **Error Handling**: User-friendly error messages with retry functionality
- **Empty States**: Clear messaging when no notifications exist

### Design System
- **Custom Color Palette**: Professional, accessible color scheme
  - Primary: Blue (#3B82F6)
  - Secondary: Teal/Green (#10B981)
  - Accent: Amber/Gold (#F59E0B)
  - Status: Red (#EF4444)
- **Consistent Typography**: Clean font hierarchy
- **Accessibility**: ARIA labels, semantic HTML, keyboard navigation
- **Zero Branding**: No tool/framework attribution - pure product focus

## Technology Stack

- **Framework**: Next.js 16 (App Router, Server Components)
- **UI Library**: React 19 with TypeScript
- **Styling**: Tailwind CSS 4 with custom design tokens
- **Components**: shadcn/ui components (Button, Card, Input, Skeleton, etc.)
- **Icons**: Lucide Icons (20 icon system)
- **HTTP Client**: Axios
- **Font**: Geist (sans and mono)
- **Animations**: Tailwind CSS animations and transitions

## Project Structure

```
/vercel/share/v0-project/
├── app/
│   ├── api/
│   │   └── notifications/
│   │       ├── route.ts              # GET /api/notifications
│   │       └── stats/
│   │           └── route.ts          # GET /api/notifications/stats
│   ├── layout.tsx                    # Root layout with metadata
│   ├── page.tsx                      # Main dashboard page
│   └── globals.css                   # Design tokens and base styles
├── components/
│   ├── dashboard/
│   │   ├── navbar.tsx                # Sticky navigation bar
│   │   ├── sidebar.tsx               # Filter and sort sidebar
│   │   ├── notification-card.tsx     # Individual notification card
│   │   ├── notification-feed.tsx     # Notification list with states
│   │   └── stats-panel.tsx           # Statistics display
│   └── ui/                           # shadcn/ui components
├── hooks/
│   └── use-notifications.ts          # Custom hook for notification state
├── lib/
│   ├── notification-service.ts       # Axios API client
│   ├── mock-data.ts                  # Mock notifications for demo
│   └── utils.ts                      # Utility functions (cn, etc.)
├── public/                           # Static assets
├── tailwind.config.ts                # Tailwind configuration
├── tsconfig.json                     # TypeScript configuration
└── package.json                      # Dependencies
```

## Getting Started

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Open http://localhost:3000
```

### Build for Production

```bash
pnpm build
pnpm start
```

## API Integration

The dashboard uses a flexible API service that can be configured to work with any backend:

### Environment Variables

```bash
# .env.local
NEXT_PUBLIC_API_URL=http://your-api-endpoint.com
```

Default: `/api` (uses local mock API routes)

### API Endpoints

#### Get Notifications
```
GET /api/notifications?type=announcement&search=finals&sort=newest&page=1&limit=10
```

Response:
```json
{
  "notifications": [
    {
      "id": "1",
      "title": "String",
      "message": "String",
      "type": "announcement|alert|assignment|event|message",
      "priority": "low|medium|high",
      "timestamp": "ISO 8601 date",
      "read": false,
      "source": "Department name"
    }
  ],
  "total": 42,
  "page": 1,
  "limit": 10,
  "hasMore": true
}
```

#### Get Statistics
```
GET /api/notifications/stats
```

Response:
```json
{
  "total": 42,
  "unread": 5,
  "byType": {
    "announcement": 10,
    "alert": 5,
    "assignment": 8,
    "event": 12,
    "message": 7
  },
  "byPriority": {
    "low": 15,
    "medium": 18,
    "high": 9
  }
}
```

## Component Hierarchy

```
DashboardPage
├── Navbar
│   ├── Search Input
│   └── Notification Bell
├── Sidebar
│   ├── Category Filters (All, Announcements, Alerts, etc.)
│   └── Sort Options (Newest, Oldest, Priority)
└── Main Content
    ├── StatsPanel
    │   ├── Total Card
    │   ├── Unread Card
    │   ├── High Priority Card
    │   └── Events Card
    └── NotificationFeed
        ├── NotificationCard (repeated)
        ├── Empty State
        ├── Error State
        └── Load More Button
```

## Customization

### Changing Colors

Edit the design tokens in `app/globals.css`:

```css
@theme {
  --color-primary: hsl(217 93% 54%);     /* Blue */
  --color-secondary: hsl(160 84% 39%);   /* Green */
  --color-accent: hsl(45 93% 47%);       /* Amber */
  --color-error: hsl(0 84% 60%);         /* Red */
  /* ... etc */
}
```

### Adding Notification Types

1. Update the type in `lib/notification-service.ts`
2. Add icon mapping in `components/dashboard/notification-card.tsx`
3. Add filter button in `components/dashboard/sidebar.tsx`

### Modifying Layouts

- Navbar: `components/dashboard/navbar.tsx`
- Sidebar: `components/dashboard/sidebar.tsx` (sticky on md:, mobile overlay)
- Feed: `components/dashboard/notification-feed.tsx`

## Performance Optimizations

- **Client-Side Filtering**: Quick filter/search without API calls
- **Pagination**: Load 10 notifications per page
- **Skeleton Loading**: Provides perceived performance
- **Debounced Search**: Prevents excessive API calls
- **30-Second Stat Refresh**: Keeps data fresh without constant updates
- **Responsive Images**: Future support for notification thumbnails

## Accessibility

- ✅ ARIA labels on interactive elements
- ✅ Semantic HTML structure
- ✅ Keyboard navigation support
- ✅ Color contrast compliance (WCAG AA)
- ✅ Screen reader optimized
- ✅ Proper heading hierarchy

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Code Quality

- TypeScript for type safety
- ESLint configuration included
- Tailwind CSS for consistent styling
- Component composition for reusability
- Custom hooks for state management

## Future Enhancements

- User authentication and per-user notifications
- Real-time notifications with WebSockets
- Notification preferences/settings
- Export notifications to PDF
- Rich text/HTML content support
- Attachments and media in notifications
- Notification templates
- Admin dashboard for sending notifications
- Integration with email/SMS delivery

## License

This project is ready for production use. Modify and deploy as needed.

## Support

For issues or questions, refer to the code comments and component documentation. Each component includes JSDoc comments explaining its props and behavior.
