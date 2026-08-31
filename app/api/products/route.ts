import { NextRequest, NextResponse } from 'next/server';
import { getProducts, createProduct, getCategories, getTags } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const categorySlug = searchParams.get('category') || undefined;
    const tagSlug = searchParams.get('tag') || undefined;
    const search = searchParams.get('q') || searchParams.get('search') || undefined;
    const status = (searchParams.get('status') as 'published' | 'draft' | 'all') || 'published';
    const isFeatured = searchParams.has('featured') ? searchParams.get('featured') === 'true' : undefined;
    const isTrending = searchParams.has('trending') ? searchParams.get('trending') === 'true' : undefined;
    const minPrice = searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined;
    const maxPrice = searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined;
    const badge = searchParams.get('badge') || undefined;
    const sortBy = (searchParams.get('sort') as any) || 'newest';
    const page = Number(searchParams.get('page')) || 1;
    const limit = Number(searchParams.get('limit')) || 24;

    const result = getProducts({
      categorySlug,
      tagSlug,
      search,
      status,
      isFeatured,
      isTrending,
      minPrice,
      maxPrice,
      badge,
      sortBy,
      page,
      limit,
    });

    const categories = getCategories();
    const tags = getTags();

    return NextResponse.json({
      success: true,
      data: result.products,
      categories,
      tags,
      pagination: {
        page: result.page,
        limit,
        total: result.total,
        totalPages: result.totalPages,
      },
    });
  } catch (error: any) {
    console.error('Error fetching products:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    if (!body.title || !body.affiliate_url) {
      return NextResponse.json({ success: false, error: 'Title and Affiliate URL are required' }, { status: 400 });
    }

    const product = createProduct(body);
    return NextResponse.json({ success: true, data: product, message: 'Product created successfully' }, { status: 201 });
  } catch (error: any) {
    console.error('Error creating product:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
