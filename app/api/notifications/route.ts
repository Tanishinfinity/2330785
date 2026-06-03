import { NextRequest, NextResponse } from 'next/server';
import { getMockNotifications, mockStats } from '@/lib/mock-data';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const type = searchParams.get('type') || undefined;
    const search = searchParams.get('search') || undefined;
    const sort = (searchParams.get('sort') || 'newest') as 'newest' | 'oldest' | 'priority';
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '10', 10);

    const data = getMockNotifications({
      type: type || undefined,
      search: search || undefined,
      sort,
      page,
      limit,
    });

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching notifications:', error);
    return NextResponse.json(
      { error: 'Failed to fetch notifications' },
      { status: 500 }
    );
  }
}
