import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const AWS_REGION = process.env.AWS_REGION || 'ap-south-1';
const AWS_BUCKET_NAME = process.env.AWS_S3_BUCKET_NAME || 'chemnex-regulatory-vault-mumbai';
const AWS_ACCESS_KEY_ID = process.env.AWS_ACCESS_KEY_ID;
const AWS_SECRET_ACCESS_KEY = process.env.AWS_SECRET_ACCESS_KEY;

// Check if live AWS credentials are present
export const isAwsConfigured = Boolean(
  AWS_ACCESS_KEY_ID &&
  AWS_SECRET_ACCESS_KEY &&
  !AWS_ACCESS_KEY_ID.includes('EXAMPLE')
);

// Initialize AWS S3 Client
export const s3Client = new S3Client({
  region: AWS_REGION,
  credentials: isAwsConfigured
    ? {
        accessKeyId: AWS_ACCESS_KEY_ID!,
        secretAccessKey: AWS_SECRET_ACCESS_KEY!,
      }
    : undefined,
});

export interface PresignedUploadResult {
  uploadUrl: string;
  fileKey: string;
  publicUrl: string;
  isSimulated: boolean;
  expiresInSeconds: number;
}

/**
 * Generates an Amazon S3 presigned URL for direct, secure browser uploads
 * Enforces folder separation (sds/, coa/, kyc_documents/) and Content-Type restrictions
 */
export async function getPresignedUploadUrl(params: {
  filename: string;
  contentType: string;
  folder?: 'sds' | 'coa' | 'kyc_documents' | 'po_invoices';
}): Promise<PresignedUploadResult> {
  const { filename, contentType, folder = 'sds' } = params;

  // Sanitize filename
  const cleanFilename = filename.replace(/[^a-zA-Z0-9._-]/g, '_');
  const fileKey = `${folder}/${Date.now()}-${cleanFilename}`;
  const expiresInSeconds = 900; // 15 minutes validity

  if (!isAwsConfigured) {
    // Return structured simulated URL when AWS keys are omitted in development
    return {
      uploadUrl: `https://${AWS_BUCKET_NAME}.s3.${AWS_REGION}.amazonaws.com/${fileKey}?simulated=true`,
      fileKey,
      publicUrl: `https://${AWS_BUCKET_NAME}.s3.${AWS_REGION}.amazonaws.com/${fileKey}`,
      isSimulated: true,
      expiresInSeconds,
    };
  }

  const command = new PutObjectCommand({
    Bucket: AWS_BUCKET_NAME,
    Key: fileKey,
    ContentType: contentType,
    ServerSideEncryption: 'AES256', // SSE-S3 statutory encryption
  });

  const uploadUrl = await getSignedUrl(s3Client, command, {
    expiresIn: expiresInSeconds,
  });

  const publicUrl = `https://${AWS_BUCKET_NAME}.s3.${AWS_REGION}.amazonaws.com/${fileKey}`;

  return {
    uploadUrl,
    fileKey,
    publicUrl,
    isSimulated: false,
    expiresInSeconds,
  };
}

/**
 * Generates a presigned GET download URL for restricted, confidential documents
 */
export async function getPresignedDownloadUrl(fileKey: string): Promise<string> {
  if (!isAwsConfigured) {
    return `https://${AWS_BUCKET_NAME}.s3.${AWS_REGION}.amazonaws.com/${fileKey}`;
  }

  const command = new GetObjectCommand({
    Bucket: AWS_BUCKET_NAME,
    Key: fileKey,
  });

  return await getSignedUrl(s3Client, command, {
    expiresIn: 3600, // 1 hour validity
  });
}
