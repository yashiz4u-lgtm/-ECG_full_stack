import { getCurrentUser } from '@/lib/auth';
import { getAnalysisDetails } from '@/lib/ecg-service';
import { db } from '@/lib/db';

export async function GET(request: Request, { params }: { params: { id: string } }) {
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

    // Get analysis from database
    const analyses = await db.getAnalysesByUserId(user.id);
    const analysis = analyses.find((a) => a.id === params.id);

    if (!analysis) {
      return Response.json({ error: 'Analysis not found' }, { status: 404 });
    }

    // Get detailed information
    const details = await getAnalysisDetails(params.id);

    return Response.json({ analysis, details }, { status: 200 });
  } catch (error: any) {
    console.error('[API] Analysis error:', error);
    return Response.json({ error: error.message || 'Failed to fetch analysis' }, { status: 500 });
  }
}
