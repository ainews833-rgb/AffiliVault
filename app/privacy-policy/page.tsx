import React from 'react';
import Header from '@/components/public/Header';
import Footer from '@/components/public/Footer';
import { getCategories, getSettings } from '@/lib/db';
import { Shield } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Privacy Policy | AffiliVault',
  description: 'Learn how AffiliVault collects, uses, and protects your personal data.',
};

export default function PrivacyPolicyPage() {
  const categories = getCategories();
  const settings = getSettings();

  return (
    <div className="min-h-screen flex flex-col bg-slate-100/50 text-slate-900 font-sans">
      <Header categories={categories} settings={settings} />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm flex flex-col gap-6">
          <div className="flex items-center gap-3 pb-6 border-b border-slate-100">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Privacy Policy
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Effective Date: January 1, 2026
              </p>
            </div>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <p>
              At <strong>AffiliVault</strong>, we take your privacy seriously. This Privacy Policy outlines what information we collect when you browse our curated affiliate deals and how that information is utilized.
            </p>

            <h2 className="text-base font-bold text-slate-900 pt-2">1. Information We Collect</h2>
            <p>
              We collect minimal data necessary to deliver search results and track aggregate outbound affiliate link clicks. We do not sell or rent your personal browsing history to third-party data brokers.
            </p>

            <h2 className="text-base font-bold text-slate-900 pt-2">2. Cookies and Tracking Technologies</h2>
            <p>
              When you click an outbound link to Amazon, Amazon may place an affiliate cookie on your browser to attribute qualifying purchases in accordance with their standard Associates Operating Agreement. We also use essential session cookies for admin CMS authentication.
            </p>

            <h2 className="text-base font-bold text-slate-900 pt-2">3. Third-Party Links</h2>
            <p>
              Our website contains links to external websites, primarily Amazon.com and affiliated platforms. We have no control over the privacy practices of external third-party retailers.
            </p>

            <h2 className="text-base font-bold text-slate-900 pt-2">4. Data Security</h2>
            <p>
              We implement industry-standard encryption protocols and administrative access controls to safeguard our system data and visitor communication logs.
            </p>
          </div>
        </div>
      </main>

      <Footer settings={settings} categories={categories} />
    </div>
  );
}
