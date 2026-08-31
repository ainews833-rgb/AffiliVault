import { NextRequest, NextResponse } from 'next/server';
import { recordAffiliateClick, getProductById, getProductBySlug } from '@/lib/db';

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const referrer = req.headers.get('referer') || '';
    const userAgent = req.headers.get('user-agent') || '';

    let product = getProductById(id);
    if (!product) {
      product = getProductBySlug(id);
    }

    if (!product) {
      return NextResponse.redirect(new URL('/', req.url));
    }

    recordAffiliateClick(product.id, referrer, userAgent);

    return NextResponse.redirect(product.affiliate_url, { status: 307 });
  } catch (error: any) {
    console.error('Error tracking click:', error);
    return NextResponse.redirect(new URL('/', req.url));
  }
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json().catch(() => ({}));
    const referrer = body.referrer || req.headers.get('referer') || '';
    const userAgent = req.headers.get('user-agent') || '';

    let product = getProductById(id);
    if (!product) {
      product = getProductBySlug(id);
    }

    if (!product) {
      return NextResponse.json({ success: false, error: 'Product not found' }, { status: 404 });
    }

    recordAffiliateClick(product.id, referrer, userAgent);

    return NextResponse.json({
      success: true,
      affiliate_url: product.affiliate_url,
      click_count: product.click_count,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
