import { Header } from '@/components/layout/Header';
import { StatsBar } from '@/components/dashboard/StatsBar';
import { LeadCard } from '@/components/leads/LeadCard';
import { DEMO_LEADS, getDemoStats } from '@/lib/demo-data';

export default function RadarPage() {
  const stats = getDemoStats();
  const leads = DEMO_LEADS;
  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-6 space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold">Live Radar</h2>
            <p className="text-xs text-[var(--text-muted)]">
              Developers and projects that may need launch, website, community, or growth support. Demo data until Supabase is connected.
            </p>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-[var(--text-muted)]">
            <span className="inline-block h-2 w-2 rounded-full bg-amber-400" />
            Demo mode
          </div>
        </div>
        <StatsBar stats={stats} />
        <section>
          <h3 className="mb-3 text-sm font-medium text-[var(--text-muted)]">Feed · {leads.length} leads</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {leads.map((lead) => <LeadCard key={lead.id} lead={lead} />)}
          </div>
        </section>
        <footer className="pt-8 pb-4 text-center text-[11px] text-[var(--text-muted)]">
          ORBIT X DEV RADAR · Scoring v1.1.0 · No auto-DM · Human outreach only
        </footer>
      </main>
    </>
  );
}
