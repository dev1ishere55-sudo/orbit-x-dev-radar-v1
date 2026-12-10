import type { DashboardStats } from '@/types';
export function StatsBar({ stats }: { stats: DashboardStats }) {
  const items = [
    { label: 'Total leads', value: stats.totalLeads },
    { label: 'New', value: stats.newLeads },
    { label: 'Verified', value: stats.verifiedLeads },
    { label: 'HOT', value: stats.byPriority.HOT, color: 'text-red-400' },
    { label: 'WARM', value: stats.byPriority.WARM, color: 'text-amber-400' },
    { label: 'WATCH', value: stats.byPriority.WATCH, color: 'text-blue-400' },
  ];
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {items.map((item) => (
        <div key={item.label} className="card px-4 py-3">
          <p className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">{item.label}</p>
          <p className={`mt-1 text-2xl font-semibold tabular-nums ${item.color ?? ''}`}>{item.value}</p>
        </div>
      ))}
    </div>
  );
}
