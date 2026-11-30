import { NextRequest, NextResponse } from 'next/server';
import { getPresignedUploadUrl } from '@/lib/s3';

export const dynamic = 'force-dynamic';

const ALLOWED_CONTENT_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/png',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { filename, contentType, folder = 'kyc_documents' } = body;

    if (!filename || !contentType) {
      return NextResponse.json(
        { success: false, error: 'Missing mandatory fields: filename, contentType' },
        { status: 400 }
      );
    }

    // Validate Content-Type
    if (!ALLOWED_CONTENT_TYPES.includes(contentType)) {
      return NextResponse.json(
        {
          success: false,
          error: `Unsupported Content-Type: ${contentType}. Permitted: PDF, JPEG, PNG, DOCX.`,
        },
        { status: 415 }
      );
    }

    const presignedData = await getPresignedUploadUrl({
      filename,
      contentType,
      folder,
    });

    return NextResponse.json({
      success: true,
      message: 'Presigned upload URL generated successfully.',
      ...presignedData,
    });
  } catch (error) {
    console.error('Error generating presigned S3 upload URL:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate S3 upload authorization' },
      { status: 500 }
    );
  }
}
