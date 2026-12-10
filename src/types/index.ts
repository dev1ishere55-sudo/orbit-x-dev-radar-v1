import type { Priority } from '../lib/scoring-rules';
export type LeadStatus = 'new' | 'reviewing' | 'qualified' | 'contacted' | 'replied' | 'not_interested' | 'disqualified';
export type SourceType = 'reddit' | 'x' | 'pumpfun';
export interface Lead {
  id: string; source: SourceType; sourceId: string; sourceUrl: string;
  title: string | null; projectName: string | null; authorHandle: string | null;
  authorUrl: string | null; bodySnippet: string | null; publishedAt: string | null;
  detectedAt: string; lastScannedAt: string | null; score: number; priority: Priority;
  scoringVersion: string | null; status: LeadStatus; chain: string | null;
  launchStatus: string | null; xUrl: string | null; telegramUrl: string | null;
  websiteUrl: string | null; pumpfunUrl: string | null; isDemo: boolean;
  createdAt: string; updatedAt: string;
}
export interface DashboardStats {
  totalLeads: number; newLeads: number; verifiedLeads: number; unverifiedLeads: number;
  bySource: Record<SourceType, number>; byPriority: Record<Priority, number>;
  lastScanBySource: Record<SourceType, string | null>;
  sourceHealth: Record<SourceType, 'ok' | 'degraded' | 'error' | 'unknown'>;
}
