import { NextRequest, NextResponse } from 'next/server';
import { getServiceClient } from '@/lib/supabase-server';
import { verifyAdmin } from '@/lib/api-auth';

export async function GET(request: NextRequest) {
  if (!verifyAdmin(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const supabase = getServiceClient();
  const { searchParams } = new URL(request.url);
  const limit = parseInt(searchParams.get('limit') || '500');
  const { data } = await supabase.from('visitors').select('*').order('timestamp', { ascending: false }).limit(limit);
  return NextResponse.json(data || []);
}
