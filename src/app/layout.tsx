import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ORBIT X DEV RADAR',
  description: 'Solana / Pump.fun lead discovery dashboard',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="radar-bg antialiased min-h-screen">{children}</body>
    </html>
  );
}
