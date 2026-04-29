import { registerUser } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, name, password } = body;

    if (!email || !name || !password) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const result = await registerUser(email, name, password);

    return Response.json(result, { status: 201 });
  } catch (error: any) {
    console.error('[API] Register error:', error);
    return Response.json({ error: error.message || 'Registration failed' }, { status: 400 });
  }
}
