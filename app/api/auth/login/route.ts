import { loginUser } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return Response.json({ error: 'Email and password required' }, { status: 400 });
    }

    const result = await loginUser(email, password);

    return Response.json(result, { status: 200 });
  } catch (error: any) {
    console.error('[API] Login error:', error);
    return Response.json({ error: error.message || 'Login failed' }, { status: 401 });
  }
}
