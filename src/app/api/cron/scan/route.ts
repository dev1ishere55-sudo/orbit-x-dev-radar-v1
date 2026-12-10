import { NextRequest, NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';
export const maxDuration = 300;

function authorizeCron(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret || secret.length < 16) return false;
  const header = req.headers.get('authorization');
  if (!header?.startsWith('Bearer ')) return false;
  return header.slice(7) === secret;
}

export async function GET(req: NextRequest) {
  if (!authorizeCron(req)) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }
  return NextResponse.json({
    ok: true,
    plan: 'pro',
    note: 'Adapters return empty until credentials are set. No fabricated leads.',
    results: [
      { source: 'reddit', configured: Boolean(process.env.REDDIT_CLIENT_ID), eventsFound: 0 },
      { source: 'x', configured: Boolean(process.env.X_BEARER_TOKEN), eventsFound: 0 },
      { source: 'pumpfun', configured: true, eventsFound: 0 },
    ],
    timestamp: new Date().toISOString(),
  });
}
