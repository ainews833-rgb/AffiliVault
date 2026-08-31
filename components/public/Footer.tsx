'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, Mail, ArrowRight, ExternalLink, Heart, CheckCircle2 } from 'lucide-react';
import { SiteSettings, Category } from '@/lib/types';
import { useToast } from '@/components/ui/ToastContext';

interface FooterProps {
  settings?: SiteSettings;
  categories?: Category[];
}

export default function Footer({ settings, categories = [] }: FooterProps) {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email address', 'error');
      return;
    }
    setSubscribed(true);
    showToast('Subscribed to daily Amazon price drop alerts!', 'success');
    setEmail('');
  };

  const siteName = settings?.site_name || 'AffiliVault';
  const siteTagline = settings?.site_tagline || 'Curated Amazon Finds, Verified Deals & Smart Tech Recommendations';
  const copyright = settings?.footer_copyright || '© 2026 AffiliVault. All rights reserved.';
  const disclosure = settings?.affiliate_disclosure || 'AffiliVault is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com and Amazon.in. As an Amazon Associate, we earn from qualifying purchases at zero additional cost to you.';

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-16 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Newsletter & Value Strip */}
        <div className="bg-slate-800/80 rounded-3xl p-6 sm:p-8 border border-slate-700/80 mb-12 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="max-w-xl text-center lg:text-left">
            <h3 className="text-lg sm:text-xl font-black text-white flex items-center justify-center lg:justify-start gap-2">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
              Never Miss a Rare Amazon Price Drop
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Join 15,000+ smart shoppers receiving our weekly hand-curated digest of verified discounts, lightning deals, and trending tech.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 w-full lg:w-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your work or personal email..."
              className="bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-amber-400 min-w-[280px]"
            />
            <button
              type="submit"
              className="bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold text-xs px-5 py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-colors shrink-0 shadow-sm"
            >
              {subscribed ? (
                <>
                  <CheckCircle2 className="w-4 h-4" /> Subscribed!
                </>
              ) : (
                <>
                  <span>Get Deal Alerts</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* 4-Column Directory Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-slate-800 text-xs">
          {/* Brand Col */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-700 text-white flex items-center justify-center font-black text-lg shadow-md">
                <span className="text-amber-400">A</span>
                <span>V</span>
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white">
                {siteName}
              </span>
            </Link>
            <p className="text-slate-400 leading-relaxed max-w-sm">
              {siteTagline}
            </p>
            <div className="pt-2 flex items-center gap-3 text-slate-400">
              <a href={settings?.social_links?.twitter || 'https://twitter.com'} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Twitter / X</a>
              <span>•</span>
              <a href={settings?.social_links?.facebook || 'https://facebook.com'} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Facebook</a>
              <span>•</span>
              <a href={settings?.social_links?.instagram || 'https://instagram.com'} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
              <span>•</span>
              <a href={settings?.social_links?.youtube || 'https://youtube.com'} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">YouTube</a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-2.5">
            <span className="font-bold text-white uppercase tracking-wider text-[11px]">
              Explore
            </span>
            <Link href="/products" className="text-slate-400 hover:text-white transition-colors">All Products</Link>
            <Link href="/products?trending=true" className="text-slate-400 hover:text-white transition-colors">Trending Deals</Link>
            <Link href="/products?featured=true" className="text-slate-400 hover:text-white transition-colors">Editor&apos;s Picks</Link>
            <Link href="/products?badge=Best+Seller" className="text-slate-400 hover:text-white transition-colors">Best Sellers</Link>
            <Link href="/admin" className="text-amber-400 hover:text-amber-300 font-bold transition-colors">Admin Dashboard CMS</Link>
          </div>

          {/* Top Departments */}
          <div className="flex flex-col gap-2.5">
            <span className="font-bold text-white uppercase tracking-wider text-[11px]">
              Categories
            </span>
            {categories.slice(0, 5).map((cat) => (
              <Link key={cat.id} href={`/category/${cat.slug}`} className="text-slate-400 hover:text-white transition-colors">
                {cat.name}
              </Link>
            ))}
          </div>

          {/* Legal & Info */}
          <div className="flex flex-col gap-2.5">
            <span className="font-bold text-white uppercase tracking-wider text-[11px]">
              Trust &amp; Legal
            </span>
            <Link href="/about" className="text-slate-400 hover:text-white transition-colors">About Us</Link>
            <Link href="/affiliate-disclosure" className="text-slate-400 hover:text-white transition-colors font-medium text-amber-300">
              Affiliate Disclosure
            </Link>
            <Link href="/privacy-policy" className="text-slate-400 hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-slate-400 hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/contact" className="text-slate-400 hover:text-white transition-colors">Contact Support</Link>
          </div>
        </div>

        {/* FTC Amazon Affiliate Compliance Box */}
        <div className="my-8 p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-[11px] text-slate-400 leading-relaxed">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-200">Amazon Associates Program Disclosure: </span>
              {disclosure}
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>{copyright}</p>
          <p className="flex items-center gap-1">
            Built for smart affiliate product discovery with WordPress-style CMS.
          </p>
        </div>
      </div>
    </footer>
  );
}
