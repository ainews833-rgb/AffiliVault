import { NextRequest, NextResponse } from 'next/server';
import { addContactMessage } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json({ success: false, error: 'Name, email, and message are required' }, { status: 400 });
    }

    const newMsg = addContactMessage({ name, email, subject, message });
    return NextResponse.json({ success: true, message: 'Message sent successfully! We will get back to you shortly.', data: newMsg });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
