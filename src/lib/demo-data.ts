import type { DashboardStats, Lead } from '../types';

export const DEMO_LEADS: Lead[] = [
  {
    id: 'a1000000-0000-4000-8000-000000000001',
    source: 'reddit', sourceId: 't3_demo1',
    sourceUrl: 'https://www.reddit.com/r/solana/comments/demo1',
    title: 'Looking for a developer to help launch on pump.fun',
    projectName: 'Demo Token A', authorHandle: 'u/demo_founder', authorUrl: null,
    bodySnippet: 'We are launching a community token on pump.fun this week and need a developer for the website and Telegram bot.',
    publishedAt: new Date(Date.now() - 2 * 3600_000).toISOString(),
    detectedAt: new Date(Date.now() - 3600_000).toISOString(),
    lastScannedAt: new Date(Date.now() - 900_000).toISOString(),
    score: 85, priority: 'HOT', scoringVersion: '1.1.0', status: 'new',
    chain: 'solana', launchStatus: 'pre-launch',
    xUrl: 'https://x.com/demo_founder', telegramUrl: 'https://t.me/demotoken',
    websiteUrl: null, pumpfunUrl: null, isDemo: true,
    createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
  },
  {
    id: 'a1000000-0000-4000-8000-000000000002',
    source: 'x', sourceId: 'tweet_demo2',
    sourceUrl: 'https://x.com/demo_dev/status/123',
    title: null, projectName: null, authorHandle: '@demo_dev',
    authorUrl: 'https://x.com/demo_dev',
    bodySnippet: 'Anyone know a good community manager for a new Solana project? We just launched and need help growing the TG.',
    publishedAt: new Date(Date.now() - 5 * 3600_000).toISOString(),
    detectedAt: new Date(Date.now() - 4 * 3600_000).toISOString(),
    lastScannedAt: new Date(Date.now() - 600_000).toISOString(),
    score: 62, priority: 'WARM', scoringVersion: '1.1.0', status: 'new',
    chain: 'solana', launchStatus: 'launched',
    xUrl: 'https://x.com/demo_dev', telegramUrl: null, websiteUrl: null, pumpfunUrl: null,
    isDemo: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
  },
  {
    id: 'a1000000-0000-4000-8000-000000000003',
    source: 'pumpfun', sourceId: 'pump_demo3',
    sourceUrl: 'https://pump.fun/coin/demo3',
    title: 'Fresh launch — looking for site + marketing',
    projectName: 'Demo Coin C', authorHandle: null, authorUrl: null,
    bodySnippet: 'New pump.fun token. Team posted on X asking for website help.',
    publishedAt: new Date(Date.now() - 30 * 60_000).toISOString(),
    detectedAt: new Date(Date.now() - 20 * 60_000).toISOString(),
    lastScannedAt: new Date(Date.now() - 300_000).toISOString(),
    score: 45, priority: 'WATCH', scoringVersion: '1.1.0', status: 'new',
    chain: 'solana', launchStatus: 'launched',
    xUrl: 'https://x.com/democoin_c', telegramUrl: null, websiteUrl: null,
    pumpfunUrl: 'https://pump.fun/coin/demo3', isDemo: true,
    createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
  },
];

export function getDemoStats(): DashboardStats {
  return {
    totalLeads: DEMO_LEADS.length,
    newLeads: DEMO_LEADS.filter((l) => l.status === 'new').length,
    verifiedLeads: 1, unverifiedLeads: 2,
    bySource: {
      reddit: DEMO_LEADS.filter((l) => l.source === 'reddit').length,
      x: DEMO_LEADS.filter((l) => l.source === 'x').length,
      pumpfun: DEMO_LEADS.filter((l) => l.source === 'pumpfun').length,
    },
    byPriority: {
      HOT: DEMO_LEADS.filter((l) => l.priority === 'HOT').length,
      WARM: DEMO_LEADS.filter((l) => l.priority === 'WARM').length,
      WATCH: DEMO_LEADS.filter((l) => l.priority === 'WATCH').length,
      LOW: DEMO_LEADS.filter((l) => l.priority === 'LOW').length,
    },
    lastScanBySource: {
      reddit: new Date(Date.now() - 15 * 60_000).toISOString(),
      x: new Date(Date.now() - 10 * 60_000).toISOString(),
      pumpfun: new Date(Date.now() - 5 * 60_000).toISOString(),
    },
    sourceHealth: { reddit: 'unknown', x: 'unknown', pumpfun: 'unknown' },
  };
}
