'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
const nav = [
  { href: '/', label: 'Radar' },
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/settings', label: 'Settings' },
];
export function Header() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600/20 text-blue-400 font-bold text-sm">OX</div>
          <div>
            <h1 className="text-sm font-semibold tracking-wide">ORBIT X DEV RADAR</h1>
            <p className="text-[10px] text-[var(--text-muted)]">v1.1.0 · Solana lead discovery</p>
          </div>
        </div>
        <nav className="flex items-center gap-1">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                pathname === item.href ? 'bg-blue-600/20 text-blue-300' : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}>{item.label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
