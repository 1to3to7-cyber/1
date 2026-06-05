import { NextRequest, NextResponse } from 'next/server';
import { getServiceClient } from '@/lib/supabase-server';
import { verifyAdmin } from '@/lib/api-auth';

export async function GET(request: NextRequest) {
  if (!verifyAdmin(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const supabase = getServiceClient();
  const { data } = await supabase.from('messages').select('*').order('created_at', { ascending: false });
  return NextResponse.json(data || []);
}
