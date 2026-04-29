import { getCurrentUser } from '@/lib/auth';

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

    return Response.json({ user }, { status: 200 });
  } catch (error: any) {
    console.error('[API] Get user error:', error);
    return Response.json({ error: 'Failed to get user' }, { status: 500 });
  }
}
