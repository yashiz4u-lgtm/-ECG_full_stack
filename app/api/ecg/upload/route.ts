import { getCurrentUser } from '@/lib/auth';
import { processECGUpload } from '@/lib/ecg-service';

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get('Authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return Response.json({ error: 'Missing authorization token' }, { status: 401 });
    }

    const token = authHeader.slice(7);
    const user = await getCurrentUser(token);

    if (!user) {
      return Response.json({ error: 'Invalid token' }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return Response.json({ error: 'No file provided' }, { status: 400 });
    }

    // Read file as base64
    const buffer = await file.arrayBuffer();
    const fileData = Buffer.from(buffer).toString('base64');

    // Process ECG
    const result = await processECGUpload(user.id, file.name, fileData);

    return Response.json(result, { status: 201 });
  } catch (error: any) {
    console.error('[API] Upload error:', error);
    return Response.json({ error: error.message || 'Upload failed' }, { status: 500 });
  }
}
