import { NextRequest, NextResponse } from 'next/server';
import { exportFullBackup, restoreFullBackup, resetToDemoData } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const download = searchParams.get('download') === 'true';
    const backup = exportFullBackup();

    if (download) {
      const jsonStr = JSON.stringify(backup, null, 2);
      const filename = `affilivault-backup-${new Date().toISOString().split('T')[0]}.json`;
      return new NextResponse(jsonStr, {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Content-Disposition': `attachment; filename="${filename}"`,
        },
      });
    }

    return NextResponse.json({ success: true, data: backup });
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

    const { searchParams } = new URL(req.url);
    const action = searchParams.get('action');

    if (action === 'reset-demo') {
      const resetData = resetToDemoData();
      return NextResponse.json({ success: true, message: 'Database reset to demo data successfully', data: resetData });
    }

    const body = await req.json();
    const success = restoreFullBackup(body);
    if (!success) {
      return NextResponse.json({ success: false, error: 'Invalid backup file format' }, { status: 400 });
    }

    return NextResponse.json({ success: true, message: 'Backup restored successfully' });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
