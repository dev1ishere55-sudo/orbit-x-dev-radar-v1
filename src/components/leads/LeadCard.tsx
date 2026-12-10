import type { Lead } from '@/types';
import Link from 'next/link';
const sourceLabel: Record<string, string> = { reddit: 'Reddit', x: 'X', pumpfun: 'Pump.fun' };
function timeAgo(iso: string | null) {
  if (!iso) return '—';
  const s = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return `${s}s ago`;
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
}
export function LeadCard({ lead }: { lead: Lead }) {
  return (
    <Link href={`/leads/${lead.id}`} className="card block p-4 transition hover:border-blue-500/40">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`badge source-${lead.source}`}>{sourceLabel[lead.source]}</span>
          <span className={`badge border priority-${lead.priority.toLowerCase()}`}>{lead.priority}</span>
          <span className="text-xs tabular-nums text-[var(--text-muted)]">{lead.score}/100</span>
          {lead.isDemo && <span className="badge bg-yellow-500/15 text-yellow-400">DEMO</span>}
        </div>
        <span className="text-[11px] text-[var(--text-muted)]">detected {timeAgo(lead.detectedAt)}</span>
      </div>
      <h3 className="mt-2 text-sm font-medium line-clamp-1">{lead.projectName ?? lead.title ?? 'Unknown project'}</h3>
      {lead.authorHandle && <p className="mt-0.5 text-xs text-[var(--text-muted)]">{lead.authorHandle}</p>}
      <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)] line-clamp-2">{lead.bodySnippet}</p>
    </Link>
  );
}
