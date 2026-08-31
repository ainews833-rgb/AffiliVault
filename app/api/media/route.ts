import { NextRequest, NextResponse } from 'next/server';
import { getMedia, addMedia, deleteMedia } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';

export async function GET() {
  try {
    const media = getMedia();
    return NextResponse.json({ success: true, data: media });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const contentType = req.headers.get('content-type') || '';

    // If json (e.g., adding via URL)
    if (contentType.includes('application/json')) {
      const body = await req.json();
      if (!body.url) {
        return NextResponse.json({ success: false, error: 'Image URL is required' }, { status: 400 });
      }
      const item = addMedia({
        name: body.name || 'image.jpg',
        url: body.url,
        size: body.size || '180 KB',
        type: body.type || 'image/jpeg',
      });
      return NextResponse.json({ success: true, data: item });
    }

    // If FormData (file upload)
    const formData = await req.formData();
    const file = formData.get('file') as File | null;
    if (!file) {
      return NextResponse.json({ success: false, error: 'No file provided' }, { status: 400 });
    }

    // Convert file to base64 Data URL for instant, zero-dependency persistence
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64 = buffer.toString('base64');
    const dataUrl = `data:${file.type || 'image/jpeg'};base64,${base64}`;

    const sizeKb = Math.round(file.size / 1024);
    const sizeStr = sizeKb > 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`;

    const item = addMedia({
      name: file.name,
      url: dataUrl,
      size: sizeStr,
      type: file.type || 'image/jpeg',
    });

    return NextResponse.json({ success: true, data: item });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ success: false, error: 'Media ID required' }, { status: 400 });
    }

    const deleted = deleteMedia(id);
    if (!deleted) {
      return NextResponse.json({ success: false, error: 'Media item not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Media item deleted' });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
