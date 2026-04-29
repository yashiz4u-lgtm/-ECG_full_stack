import { getCurrentUser } from '@/lib/auth';
import { getECGHistory } from '@/lib/ecg-service';

export async function GET(request: Request) {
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

    const history = await getECGHistory(user.id);

    return Response.json({ history }, { status: 200 });
  } catch (error: any) {
    console.error('[API] History error:', error);
    return Response.json({ error: error.message || 'Failed to fetch history' }, { status: 500 });
  }
}
