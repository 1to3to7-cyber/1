import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase-server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { ip, device, browser, path } = body;

    const supabase = createClient();
    const { error } = await supabase.from('visitors').insert({
      ip: ip || 'unknown',
      device: device || 'unknown',
      browser: browser || 'unknown',
      location: '', // Would need a geo-IP service for production
      path: path || '/',
    });

    if (error) {
      console.error('Track visit error:', error);
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid request' }, { status: 400 });
  }
}
