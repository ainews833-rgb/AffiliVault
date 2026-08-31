import type { Metadata } from 'next';
import './globals.css';
import { ToastProvider } from '@/components/ui/ToastContext';

export const metadata: Metadata = {
  title: 'AffiliVault - Amazon Affiliate Product Discovery & Reviews',
  description: 'Discover curated Amazon deals, expert tech reviews, best sellers, and verified affiliate recommendations with real-time price tracking.',
  openGraph: {
    title: 'AffiliVault - Amazon Affiliate Product Discovery & Reviews',
    description: 'Discover curated Amazon deals, expert tech reviews, best sellers, and verified affiliate recommendations with real-time price tracking.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AffiliVault - Amazon Affiliate Product Discovery & Reviews',
    description: 'Discover curated Amazon deals, expert tech reviews, best sellers, and verified affiliate recommendations with real-time price tracking.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-slate-900 text-slate-100 antialiased font-sans" suppressHydrationWarning>
        <ToastProvider>
          {children}
        </ToastProvider>
      </body>
    </html>
  );
}
