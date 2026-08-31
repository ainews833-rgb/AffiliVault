import React from 'react';
import Header from '@/components/public/Header';
import Footer from '@/components/public/Footer';
import { getCategories, getSettings } from '@/lib/db';
import { FileText } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Terms of Service | AffiliVault',
  description: 'Terms and conditions governing the use of AffiliVault.',
};

export default function TermsPage() {
  const categories = getCategories();
  const settings = getSettings();

  return (
    <div className="min-h-screen flex flex-col bg-slate-100/50 text-slate-900 font-sans">
      <Header categories={categories} settings={settings} />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm flex flex-col gap-6">
          <div className="flex items-center gap-3 pb-6 border-b border-slate-100">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Terms of Service
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Effective Date: January 1, 2026
              </p>
            </div>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <p>
              Welcome to <strong>AffiliVault</strong>. By accessing or browsing our website, you agree to comply with and be bound by the following terms and conditions.
            </p>

            <h2 className="text-base font-bold text-slate-900 pt-2">1. Use of Content</h2>
            <p>
              All editorial reviews, deal ratings, and curated lists provided on this site are for informational purposes only. While we endeavor to keep all information current, product specifications, discount coupons, and inventory availability are controlled exclusively by Amazon and its sellers.
            </p>

            <h2 className="text-base font-bold text-slate-900 pt-2">2. Affiliate Relationships</h2>
            <p>
              AffiliVault participates in affiliate programs, including the Amazon Associates Program. Clicking affiliate links may result in commission earnings at no additional expense to you.
            </p>

            <h2 className="text-base font-bold text-slate-900 pt-2">3. Limitation of Liability</h2>
            <p>
              Under no circumstances shall AffiliVault be liable for any direct, indirect, incidental, or consequential damages resulting from transactions conducted on third-party websites linked through our platform.
            </p>
          </div>
        </div>
      </main>

      <Footer settings={settings} categories={categories} />
    </div>
  );
}
