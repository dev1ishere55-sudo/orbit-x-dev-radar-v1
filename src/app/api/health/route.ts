import { NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';
export async function GET() {
  return NextResponse.json({
    ok: true,
    version: '1.1.0',
    scoringVersion: '1.1.0',
    database: process.env.SUPABASE_SERVICE_ROLE_KEY ? 'configured' : 'not_configured',
    adapters: {
      reddit: process.env.REDDIT_CLIENT_ID ? 'configured' : 'unconfigured',
      x: process.env.X_BEARER_TOKEN ? 'configured' : 'unconfigured',
      pumpfun: 'stub',
    },
    timestamp: new Date().toISOString(),
  });
}
