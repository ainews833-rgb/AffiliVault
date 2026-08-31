import { NextRequest, NextResponse } from 'next/server';
import { getProducts, recordSearch, getSearchHistory, clearSearchHistory } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get('q') || '';
    const categorySlug = searchParams.get('category') || undefined;
    const tagSlug = searchParams.get('tag') || undefined;
    const page = Number(searchParams.get('page')) || 1;
    const limit = Number(searchParams.get('limit')) || 24;

    const result = getProducts({
      search: query,
      categorySlug,
      tagSlug,
      status: 'published',
      page,
      limit,
    });

    // Record search in history if query is non-empty
    if (query.trim().length > 1) {
      recordSearch(query, result.total);
    }

    return NextResponse.json({
      success: true,
      query,
      data: result.products,
      pagination: {
        page: result.page,
        limit,
        total: result.total,
        totalPages: result.totalPages,
      },
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE() {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    clearSearchHistory();
    return NextResponse.json({ success: true, message: 'Search history cleared' });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
