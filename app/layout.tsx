import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DuckDuckCoin — The 2012 Chain That Never Quacked',
  description:
    'DuckDuckCoin is the 2012 Scrypt PoW chain revived from genesis in 2026. Run a node, verify the chain, and join the revival.',
  icons: {
    icon: '/duckduckcoin-logo.jpg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
