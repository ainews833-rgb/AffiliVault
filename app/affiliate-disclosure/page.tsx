import React from 'react';
import Header from '@/components/public/Header';
import Footer from '@/components/public/Footer';
import { getCategories, getSettings } from '@/lib/db';
import { ShieldCheck, Info, CheckCircle2, ExternalLink, HelpCircle } from 'lucide-react';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Amazon Affiliate Disclosure & FTC Compliance | AffiliVault',
  description: 'Full disclosure regarding our participation in the Amazon Services LLC Associates Program.',
};

export default function AffiliateDisclosurePage() {
  const categories = getCategories();
  const settings = getSettings();

  return (
    <div className="min-h-screen flex flex-col bg-slate-100/50 text-slate-900 font-sans">
      <Header categories={categories} settings={settings} />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm flex flex-col gap-6">
          <div className="flex items-center gap-3 pb-6 border-b border-slate-100">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Amazon Affiliate Disclosure &amp; FTC Compliance
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Last updated: January 2026 • In compliance with Federal Trade Commission (FTC) guidelines
              </p>
            </div>
          </div>

          {/* Core Official Statement */}
          <div className="p-5 rounded-2xl bg-amber-50/80 border border-amber-200 text-amber-950 text-sm font-medium leading-relaxed">
            <p className="font-extrabold text-base text-amber-900 mb-1">
              Official Amazon Associates Program Statement:
            </p>
            <p>
              &quot;<strong>AffiliVault</strong> is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for website owners to earn advertising fees by advertising and linking to Amazon.com, Amazon.in, Amazon.co.uk, and any other website that may be affiliated with Amazon Service LLC Associates Program.&quot;
            </p>
          </div>

          {/* Section 1: What Does This Mean for You? */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              1. Zero Additional Cost to You
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              When you click on an Amazon affiliate link on our site and make a qualifying purchase, Amazon pays us a small referral commission. This commission comes directly from Amazon&apos;s marketing budget and <strong>never increases the price you pay</strong>. You receive the exact same price, discounts, prime shipping benefits, and return policies as any direct Amazon shopper.
            </p>
          </section>

          {/* Section 2: Editorial Independence & Curation Ethics */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-indigo-600" />
              2. Editorial Independence &amp; Quality First
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Our product recommendations are strictly editorial. We prioritize items with high customer satisfaction scores (4.0+ stars), solid build quality, reputable warranty terms, and genuine value. We do not accept paid placements to artificially boost inferior products. If a product fails to meet quality standards, we do not feature it.
            </p>
          </section>

          {/* Section 3: Prices & Stock Availability */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-blue-600" />
              3. Pricing and Product Availability Disclaimer
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Product prices, lightning deals, discount coupons, and inventory availability are accurate as of the date/time indicated and are subject to dynamic change by Amazon or merchant sellers. Any price and availability information displayed on Amazon at the time of purchase will apply to the purchase of this product.
            </p>
          </section>

          {/* Section 4: Trademarks */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-purple-600" />
              4. Trademark Notices
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Amazon, the Amazon logo, AmazonSupply, and the AmazonSupply logo are trademarks of Amazon.com, Inc. or its affiliates. All other trademarks and logos featured on AffiliVault are the property of their respective owners.
            </p>
          </section>

          {/* Contact questions */}
          <div className="pt-6 border-t border-slate-100 flex items-center justify-between flex-wrap gap-4 text-xs text-slate-500">
            <p>Have questions regarding our affiliate relationships?</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-lg"
            >
              Contact Our Editorial Team →
            </Link>
          </div>
        </div>
      </main>

      <Footer settings={settings} categories={categories} />
    </div>
  );
}
