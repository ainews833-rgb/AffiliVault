import React from 'react';
import Header from '@/components/public/Header';
import Footer from '@/components/public/Footer';
import { getCategories, getSettings } from '@/lib/db';
import { Sparkles, ShieldCheck, Target, Heart, Award, Users, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'About AffiliVault | Smart Curated Affiliate Product Discovery',
  description: 'Learn about our mission to help shoppers find the highest quality products on Amazon with verified reviews and deal tracking.',
};

export default function AboutPage() {
  const categories = getCategories();
  const settings = getSettings();

  return (
    <div className="min-h-screen flex flex-col bg-slate-100/50 text-slate-900 font-sans">
      <Header categories={categories} settings={settings} />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm flex flex-col gap-8">
          {/* Header */}
          <div className="flex items-center gap-4 pb-6 border-b border-slate-100">
            <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <Target className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                About AffiliVault
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Cutting through e-commerce noise with verified, handpicked Amazon discoveries.
              </p>
            </div>
          </div>

          {/* Mission */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900">Our Mission</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              With millions of listings on Amazon, finding genuinely dependable, high-performance electronics, gadgets, and home goods has become exhausting. Fake reviews, drop-shipped clones, and misleading listings make shopping harder than ever.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              <strong>AffiliVault</strong> was built to solve this. Our team rigorously evaluates product teardowns, user review sentiments, price histories, and brand reliability to curate only items we would buy ourselves.
            </p>
          </section>

          {/* Core Values Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm text-slate-900">Tested Quality Only</h3>
                <p className="text-xs text-slate-500 mt-1">
                  We look past flashy marketing to assess real-world durability, ergonomics, and value.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-800 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm text-slate-900">100% Transparency</h3>
                <p className="text-xs text-slate-500 mt-1">
                  We clearly disclose all affiliate relationships and never charge our readers a single extra penny.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="p-6 rounded-2xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold">Ready to discover your next favorite item?</h3>
              <p className="text-xs text-slate-400 mt-0.5">Explore our complete catalog of curated recommendations.</p>
            </div>
            <Link
              href="/products"
              className="bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold text-xs px-5 py-2.5 rounded-xl transition-colors shrink-0"
            >
              Browse Catalog →
            </Link>
          </div>
        </div>
      </main>

      <Footer settings={settings} categories={categories} />
    </div>
  );
}
