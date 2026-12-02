import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from '@/lib/session-server';
import { getPresignedDownloadUrl, isAwsConfigured } from '@/lib/s3';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const session = await getServerSession(request);
  if (!session) {
    return NextResponse.json({ success: false, error: 'Authentication required.' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const rawKey = searchParams.get('key') || '';

  // Prevent path traversal and enforce allowed folder prefixes
  const cleanKey = rawKey.replace(/^\/+/, '');
  if (
    !cleanKey ||
    cleanKey.includes('..') ||
    !/^(sds|coa|kyc_documents|po_invoices)\/[a-zA-Z0-9._-]+$/.test(cleanKey)
  ) {
    return NextResponse.json(
      { success: false, error: 'Invalid or unauthorized S3 document key.' },
      { status: 400 }
    );
  }

  try {
    const downloadUrl = await getPresignedDownloadUrl(cleanKey);
    return NextResponse.json({
      success: true,
      fileKey: cleanKey,
      downloadUrl,
      isSimulated: !isAwsConfigured,
      expiresInSeconds: 3600,
    });
  } catch (error) {
    console.error('Error generating presigned download URL:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to authorize document download.' },
      { status: 500 }
    );
  }
}
